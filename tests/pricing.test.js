import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_BY_ID } from '../src/data/menu.js';
import {
  buildCartKey,
  calculateCartTotals,
  computeLineUnitPrice,
  enrichCartLines,
  getAvailableBonuses,
  getCalmUpsellSuggestion,
  getNormalizedOptions,
  validatePromoCode
} from '../src/utils/pricing.js';

test('getNormalizedOptions uses preferredMilk for milk drinks only', () => {
  const capOpts = getNormalizedOptions(MENU_BY_ID.cappuccino, {}, 'oat');
  assert.equal(capOpts.milkId, 'oat');
  assert.equal(capOpts.sizeId, 'm');
  assert.equal(capOpts.tempId, 'hot');

  const espOpts = getNormalizedOptions(MENU_BY_ID.espresso, {}, 'oat');
  assert.equal(espOpts.milkId, null);
  assert.equal(espOpts.sizeId, null);
  assert.equal(espOpts.tempId, null);
});

test('computeLineUnitPrice adds milk and size surcharges accurately', () => {
  const price = computeLineUnitPrice(MENU_BY_ID.cappuccino, {
    milkId: 'almond',
    sizeId: 'l'
  });
  assert.equal(price, 290 + 60 + 50);
});

test('earns 5% bonuses when no bonuses are spent', () => {
  const key = buildCartKey('cappuccino', 'regular', 'm', 'hot');
  const lines = enrichCartLines([{ key, itemId: 'cappuccino', milkId: 'regular', sizeId: 'm', tempId: 'hot', qty: 1 }]);
  const totals = calculateCartTotals(lines, {
    ownCup: false,
    promoCode: null,
    useBonuses: false,
    availableBonuses: 150
  });

  assert.equal(totals.total, 290);
  assert.equal(totals.bonusSpent, 0);
  assert.equal(totals.bonusEarned, 14);
});

test('earns ZERO bonuses when bonuses are spent on the order', () => {
  const key = buildCartKey('cappuccino', 'regular', 'm', 'hot');
  const lines = enrichCartLines([{ key, itemId: 'cappuccino', milkId: 'regular', sizeId: 'm', tempId: 'hot', qty: 1 }]);
  const totals = calculateCartTotals(lines, {
    ownCup: true,
    promoCode: 'GOLLANDIYA10',
    useBonuses: true,
    availableBonuses: 150
  });

  assert.equal(totals.ownCupDiscount, 15);
  assert.equal(totals.promoDiscount, 28);
  assert.equal(totals.bonusSpent, 123);
  assert.equal(totals.total, 124);
  assert.equal(totals.bonusEarned, 0);
});

test('earns bonuses normally if useBonuses is true but availableBonuses is 0', () => {
  const key = buildCartKey('filter-coffee', null, 'm', 'hot');
  const lines = enrichCartLines([{ key, itemId: 'filter-coffee', milkId: null, sizeId: 'm', tempId: 'hot', qty: 1 }]);
  const totals = calculateCartTotals(lines, {
    useBonuses: true,
    availableBonuses: 0
  });

  assert.equal(totals.bonusSpent, 0);
  assert.equal(totals.bonusEarned, 12);
});

test('UTRO promo becomes inactive when own-cup discount drops subtotal below 400', () => {
  const key = buildCartKey('spiced-pear-raf', null, 'l', 'hot');
  const lines = enrichCartLines([{ key, itemId: 'spiced-pear-raf', milkId: null, sizeId: 'l', tempId: 'hot', qty: 1 }]);
  const totals = calculateCartTotals(lines, { ownCup: true, promoCode: 'UTRO' });

  assert.equal(totals.subtotal, 410);
  assert.equal(totals.ownCupDiscount, 15);
  assert.equal(totals.appliedPromo, null);
  assert.equal(totals.promoDiscount, 0);
  assert.equal(totals.total, 395);
});

test('validatePromoCode checks existence and minimum subtotal', () => {
  assert.equal(validatePromoCode('UNKNOWN', 1000).valid, false);
  assert.equal(validatePromoCode('UTRO', 300).valid, false);
  assert.equal(validatePromoCode('utro', 450).valid, true);
  assert.equal(validatePromoCode('GOLLANDIYA10', 100).valid, true);
});

test('getAvailableBonuses tracks earned and spent bonuses across orders', () => {
  const orders = [
    { total: 600, bonusEarned: 30, bonusSpent: 0 },
    { total: 200, bonusEarned: 0, bonusSpent: 100 }
  ];
  assert.equal(getAvailableBonuses(orders, 120), 50);
});

test('getCalmUpsellSuggestion suggests brownie with filter coffee', () => {
  const key = buildCartKey('filter-coffee', null, 'm', 'hot');
  const lines = enrichCartLines([{ key, itemId: 'filter-coffee', milkId: null, sizeId: 'm', tempId: 'hot', qty: 1 }]);
  const suggestion = getCalmUpsellSuggestion(lines);
  assert.equal(suggestion.item.id, 'salted-brownie');
});
