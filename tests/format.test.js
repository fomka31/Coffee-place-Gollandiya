import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPhoneInput,
  generateOrderId,
  getResolvedTheme,
  getShopOpenStatus,
  isValidRuPhone
} from '../src/utils/format.js';

test('generateOrderId increments from highest existing GL number', () => {
  assert.equal(generateOrderId([]), 'GL-1002');
  assert.equal(generateOrderId([{ id: 'GL-1001' }, { id: 'GL-1005' }]), 'GL-1006');
});

test('formatPhoneInput formats Russian phone numbers', () => {
  assert.equal(formatPhoneInput('89991234567'), '+7 (999) 123-45-67');
  assert.equal(formatPhoneInput('9991234567'), '+7 (999) 123-45-67');
  assert.equal(formatPhoneInput(''), '');
});

test('isValidRuPhone validates 11-digit Russian numbers', () => {
  assert.equal(isValidRuPhone('+7 (999) 123-45-67'), true);
  assert.equal(isValidRuPhone('+7 (999) 123'), false);
  assert.equal(isValidRuPhone(''), false);
});

test('getShopOpenStatus respects 08:00-21:00 working hours', () => {
  const morning = new Date(2026, 11, 21, 9, 30);
  const night = new Date(2026, 11, 21, 22, 0);
  assert.equal(getShopOpenStatus(morning).isOpen, true);
  assert.equal(getShopOpenStatus(night).isOpen, false);
});

test('getResolvedTheme switches automatically between day and evening', () => {
  assert.equal(getResolvedTheme('day', new Date(2026, 11, 21, 22, 0)), 'day');
  assert.equal(getResolvedTheme('evening', new Date(2026, 11, 21, 10, 0)), 'evening');
  assert.equal(getResolvedTheme('auto', new Date(2026, 11, 21, 12, 0)), 'day');
  assert.equal(getResolvedTheme('auto', new Date(2026, 11, 21, 20, 0)), 'evening');
});
