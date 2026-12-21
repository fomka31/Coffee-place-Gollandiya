import test from 'node:test';
import assert from 'node:assert/strict';
import { getEffectiveOrderStatus, getNextDemoStage } from '../src/hooks/useOrderSimulator.js';

test('getEffectiveOrderStatus progresses accepted -> preparing -> ready by time', () => {
  const base = 1_000_000;
  const order = { createdAt: base, statusOffsetMs: 0, manualStage: null };
  assert.equal(getEffectiveOrderStatus(order, base + 1000), 'accepted');
  assert.equal(getEffectiveOrderStatus(order, base + 7000), 'preparing');
  assert.equal(getEffectiveOrderStatus(order, base + 19000), 'ready');
});

test('getEffectiveOrderStatus honors manual ready stage immediately', () => {
  const base = 1_000_000;
  const order = { createdAt: base, statusOffsetMs: 0, manualStage: 'ready' };
  assert.equal(getEffectiveOrderStatus(order, base), 'ready');
});

test('getNextDemoStage returns correct transitions', () => {
  assert.equal(getNextDemoStage('accepted').stage, 'preparing');
  assert.equal(getNextDemoStage('preparing').stage, 'ready');
  assert.equal(getNextDemoStage('ready'), null);
});
