'use strict';
const { WalletService, CommissionService } = require('./domain');

const wallet = new WalletService();
wallet.register('ctv-01', { balance: 350_000, bankAccount: '9704-xxxx' });
const withdrawal = wallet.withdraw('ctv-01', { amount: 100_000, idempotencyKey: 'demo-withdrawal-001' });

const commission = new CommissionService();
commission.create('hh-01', 500_000);
commission.transition('hh-01', 'REVIEWING');
commission.transition('hh-01', 'APPROVED');
const paid = commission.transition('hh-01', 'PAID');

console.log(JSON.stringify({ label: 'INTERVIEW DEMO ONLY', withdrawal, paid }, null, 2));
