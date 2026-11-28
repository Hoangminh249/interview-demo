'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { WalletService, CommissionService, ViolationService, DomainError, ACCOUNT_CHANGE_COOLDOWN_MS } = require('../src/domain');

const throwsCode = (fn, code) => assert.throws(fn, error => error instanceof DomainError && error.code === code);

test('rut dung muc toi thieu 100.000d va chong gui trung lap', () => {
  const service = new WalletService();
  service.register('u1', { balance: 200_000, bankAccount: 'a' });
  const first = service.withdraw('u1', { amount: 100_000, idempotencyKey: 'key-1' });
  const retry = service.withdraw('u1', { amount: 100_000, idempotencyKey: 'key-1' });
  assert.equal(first, retry);
  throwsCode(() => service.withdraw('u1', { amount: 99_999, idempotencyKey: 'key-2' }), 'MINIMUM_AMOUNT');
});

test('doi tai khoan can OTP va khoa rut 24 gio', () => {
  let current = new Date('2026-12-01T00:00:00Z');
  const service = new WalletService({ now: () => current });
  service.register('u1', { balance: 200_000, bankAccount: 'a' });
  throwsCode(() => service.changeBankAccount('u1', 'u1', 'b', false), 'OTP_REQUIRED');
  service.changeBankAccount('u1', 'u1', 'b', true);
  throwsCode(() => service.withdraw('u1', { amount: 100_000, idempotencyKey: 'key-1' }), 'ACCOUNT_CHANGE_COOLDOWN');
  current = new Date(current.getTime() + ACCOUNT_CHANGE_COOLDOWN_MS);
  assert.equal(service.withdraw('u1', { amount: 100_000, idempotencyKey: 'key-2' }).status, 'QUEUED');
});

test('phan quyen vi va so du am bi tu choi', () => {
  const service = new WalletService();
  service.register('u1', { balance: 100_000, bankAccount: 'a' });
  throwsCode(() => service.withdraw('other', { amount: 100_000, idempotencyKey: 'key' }), 'NOT_FOUND');
  throwsCode(() => service.withdraw('u1', { amount: 100_001, idempotencyKey: 'key' }), 'INSUFFICIENT_BALANCE');
});

test('vong doi hoa hong chi cho phep transition hop le va tru 10% khi da chi tra', () => {
  const service = new CommissionService();
  service.create('c1', 101_000);
  throwsCode(() => service.transition('c1', 'PAID'), 'INVALID_TRANSITION');
  service.transition('c1', 'REVIEWING');
  service.transition('c1', 'APPROVED');
  const result = service.transition('c1', 'PAID');
  assert.equal(result.taxWithheld, 10_100);
  assert.deepEqual(result.audit, ['PENDING', 'REVIEWING', 'APPROVED', 'PAID']);
});

test('tam giu va thu hoi co gioi han; khieu nai chi mot lan', () => {
  const commission = new CommissionService();
  commission.create('c1', 500_000);
  assert.equal(commission.hold('c1', 30).explanationDueBusinessDays, 5);
  throwsCode(() => commission.hold('c1', 31), 'HOLD_LIMIT');
  assert.equal(commission.recover('c1', 200_000).balanceAfterRecovery, 300_000);
  const violation = new ViolationService();
  violation.record('v1', 4);
  assert.equal(violation.appeal('v1').status, 'APPEAL_REVIEW');
  throwsCode(() => violation.appeal('v1'), 'APPEAL_LIMIT');
});
