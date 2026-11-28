'use strict';

const MIN_WITHDRAWAL = 100_000;
const ACCOUNT_CHANGE_COOLDOWN_MS = 24 * 60 * 60 * 1000;
const COMMISSION_STATES = ['PENDING', 'REVIEWING', 'APPROVED', 'PAID', 'REJECTED'];

class DomainError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

class WalletService {
  constructor({ now = () => new Date() } = {}) {
    this.now = now;
    this.wallets = new Map();
    this.requests = new Map();
  }

  register(userId, { balance, bankAccount, ownerId = userId }) {
    this.wallets.set(userId, { balance, bankAccount, bankAccountChangedAt: null, ownerId });
  }

  changeBankAccount(actorId, userId, bankAccount, otpVerified) {
    const wallet = this.#ownedWallet(actorId, userId);
    if (!otpVerified) throw new DomainError('OTP_REQUIRED', 'Phai xac thuc OTP truoc khi doi tai khoan.');
    wallet.bankAccount = bankAccount;
    wallet.bankAccountChangedAt = this.now();
  }

  withdraw(actorId, { amount, idempotencyKey }) {
    const wallet = this.#ownedWallet(actorId, actorId);
    if (!idempotencyKey) throw new DomainError('IDEMPOTENCY_KEY_REQUIRED', 'Thieu khoa chong gui trung lap.');
    if (this.requests.has(idempotencyKey)) return this.requests.get(idempotencyKey);
    if (!Number.isInteger(amount) || amount < MIN_WITHDRAWAL) {
      throw new DomainError('MINIMUM_AMOUNT', `So tien toi thieu la ${MIN_WITHDRAWAL}.`);
    }
    if (wallet.bankAccountChangedAt && this.now() - wallet.bankAccountChangedAt < ACCOUNT_CHANGE_COOLDOWN_MS) {
      throw new DomainError('ACCOUNT_CHANGE_COOLDOWN', 'Tai khoan vua doi; vui long cho du 24 gio.');
    }
    if (wallet.balance < amount) throw new DomainError('INSUFFICIENT_BALANCE', 'So du khong du.');
    wallet.balance -= amount;
    const receipt = Object.freeze({ id: `wd_${this.requests.size + 1}`, userId: actorId, amount, status: 'QUEUED' });
    this.requests.set(idempotencyKey, receipt);
    return receipt;
  }

  #ownedWallet(actorId, userId) {
    const wallet = this.wallets.get(userId);
    if (!wallet) throw new DomainError('NOT_FOUND', 'Khong tim thay vi.');
    if (wallet.ownerId !== actorId) throw new DomainError('FORBIDDEN', 'Khong co quyen thao tac vi nay.');
    return wallet;
  }
}

class CommissionService {
  constructor() { this.commissions = new Map(); }

  create(id, amount) {
    if (this.commissions.has(id)) throw new DomainError('DUPLICATE', 'Hoa hong da ton tai.');
    this.commissions.set(id, { id, amount, state: 'PENDING', taxWithheld: 0, audit: ['PENDING'] });
  }

  transition(id, nextState) {
    const commission = this.#get(id);
    if (!COMMISSION_STATES.includes(nextState)) throw new DomainError('INVALID_STATE', 'Trang thai khong hop le.');
    const legal = { PENDING: ['REVIEWING', 'REJECTED'], REVIEWING: ['APPROVED', 'REJECTED'], APPROVED: ['PAID', 'REJECTED'], PAID: [], REJECTED: [] };
    if (!legal[commission.state].includes(nextState)) throw new DomainError('INVALID_TRANSITION', `${commission.state} khong the chuyen sang ${nextState}.`);
    commission.state = nextState;
    if (nextState === 'PAID') commission.taxWithheld = Math.round(commission.amount * 0.10);
    commission.audit.push(nextState);
    return { ...commission, audit: [...commission.audit] };
  }

  hold(id, days, extensionUsed = false) {
    this.#get(id);
    const limit = extensionUsed ? 60 : 30;
    if (!Number.isInteger(days) || days < 1 || days > limit) throw new DomainError('HOLD_LIMIT', `Tam giu toi da ${limit} ngay.`);
    return { id, days, explanationDueBusinessDays: 5, extensionUsed };
  }

  recover(id, amount) {
    const commission = this.#get(id);
    if (!Number.isInteger(amount) || amount <= 0 || amount > commission.amount) throw new DomainError('INVALID_RECOVERY', 'So tien thu hoi khong hop le.');
    commission.amount -= amount;
    commission.audit.push(`RECOVERED:${amount}`);
    return { balanceAfterRecovery: commission.amount };
  }

  #get(id) { const value = this.commissions.get(id); if (!value) throw new DomainError('NOT_FOUND', 'Khong tim thay hoa hong.'); return value; }
}

class ViolationService {
  constructor() { this.records = new Map(); }
  record(id, level) {
    if (!Number.isInteger(level) || level < 1 || level > 4) throw new DomainError('INVALID_LEVEL', 'Muc vi pham phai tu 1 den 4.');
    this.records.set(id, { id, level, status: level === 4 ? 'LOCKED' : 'NOTICE_SENT', appealUsed: false });
  }
  appeal(id) {
    const record = this.records.get(id);
    if (!record) throw new DomainError('NOT_FOUND', 'Khong tim thay bien ban.');
    if (record.appealUsed) throw new DomainError('APPEAL_LIMIT', 'Chi duoc khieu nai mot lan.');
    record.appealUsed = true;
    return { ...record, status: 'APPEAL_REVIEW' };
  }
}

module.exports = { WalletService, CommissionService, ViolationService, DomainError, MIN_WITHDRAWAL, ACCOUNT_CHANGE_COOLDOWN_MS };
