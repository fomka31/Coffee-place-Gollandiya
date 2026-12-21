import {
  ALL_PRODUCTS_BY_ID,
  MENU_BY_ID,
  MILK_OPTIONS_BY_ID,
  OWN_CUP_DISCOUNT,
  PROMO_CODES
} from '../data/menu';

export function buildCartKey(itemId, milkId, sizeId, tempId) {
  return `${itemId}::${milkId || 'none'}::${sizeId || 'none'}::${tempId || 'none'}`;
}

export function getNormalizedOptions(product, rawOpts = {}, preferredMilkId = 'regular') {
  if (!product) return { milkId: null, sizeId: null, tempId: null };

  const milkId = product.hasMilkOption
    ? MILK_OPTIONS_BY_ID[rawOpts.milkId]
      ? rawOpts.milkId
      : MILK_OPTIONS_BY_ID[preferredMilkId]
        ? preferredMilkId
        : 'regular'
    : null;

  const sizeId =
    Array.isArray(product.sizeOptions) && product.sizeOptions.length > 0
      ? product.sizeOptions.some((s) => s.id === rawOpts.sizeId)
        ? rawOpts.sizeId
        : product.sizeOptions[0].id
      : null;

  const tempId =
    Array.isArray(product.tempOptions) && product.tempOptions.length > 0
      ? product.tempOptions.some((t) => t.id === rawOpts.tempId)
        ? rawOpts.tempId
        : product.tempOptions[0].id
      : null;

  return { milkId, sizeId, tempId };
}

export function computeLineUnitPrice(product, opts = {}) {
  if (!product) return 0;
  let price = product.price;
  if (product.hasMilkOption && opts.milkId) {
    const milk = MILK_OPTIONS_BY_ID[opts.milkId] || MILK_OPTIONS_BY_ID.regular;
    if (milk) price += milk.extraPrice;
  }
  if (Array.isArray(product.sizeOptions) && opts.sizeId) {
    const size = product.sizeOptions.find((s) => s.id === opts.sizeId);
    if (size) price += size.extraPrice;
  }
  return price;
}

export function enrichCartLines(cart) {
  return cart
    .map((entry) => {
      const product = ALL_PRODUCTS_BY_ID[entry.itemId];
      if (!product) return null;
      const opts = getNormalizedOptions(product, entry);
      const milkOption = opts.milkId ? MILK_OPTIONS_BY_ID[opts.milkId] : null;
      const sizeOption =
        Array.isArray(product.sizeOptions) && opts.sizeId
          ? product.sizeOptions.find((s) => s.id === opts.sizeId) || null
          : null;
      const tempOption =
        Array.isArray(product.tempOptions) && opts.tempId
          ? product.tempOptions.find((t) => t.id === opts.tempId) || null
          : null;
      const unitPrice = computeLineUnitPrice(product, opts);
      const qty = Math.min(20, Math.max(1, Math.floor(Number(entry.qty) || 1)));
      return {
        ...entry,
        ...opts,
        qty,
        product,
        milkOption,
        sizeOption,
        tempOption,
        unitPrice,
        lineSum: unitPrice * qty
      };
    })
    .filter(Boolean);
}

export function validatePromoCode(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return { valid: false, promo: null, error: 'Введите промокод.' };
  const promo = PROMO_CODES[code];
  if (!promo) {
    return {
      valid: false,
      promo: null,
      error: 'Промокод не найден. Попробуйте GOLLANDIYA10 или UTRO.'
    };
  }
  if (subtotal < promo.minSubtotal) {
    return {
      valid: false,
      promo: null,
      error: `Промокод ${promo.code} действует от ${promo.minSubtotal} ₽.`
    };
  }
  return { valid: true, promo, error: null };
}

export function calculateCartTotals(
  enrichedLines,
  { ownCup = false, promoCode = null, useBonuses = false, availableBonuses = 0 } = {}
) {
  const subtotal = enrichedLines.reduce((sum, line) => sum + line.lineSum, 0);
  const totalCount = enrichedLines.reduce((sum, line) => sum + line.qty, 0);
  const drinkCount = enrichedLines.reduce(
    (sum, line) => sum + (line.product.isDrink ? line.qty : 0),
    0
  );

  const ownCupDiscount = ownCup && drinkCount > 0 ? drinkCount * OWN_CUP_DISCOUNT : 0;
  const afterEco = Math.max(0, subtotal - ownCupDiscount);

  let appliedPromo = null;
  let promoDiscount = 0;
  if (promoCode) {
    const check = validatePromoCode(promoCode, afterEco);
    if (check.valid && check.promo) {
      appliedPromo = check.promo;
      promoDiscount =
        appliedPromo.type === 'percent'
          ? Math.round((afterEco * appliedPromo.value) / 100)
          : Math.min(afterEco, appliedPromo.value);
    }
  }

  const afterPromo = Math.max(0, afterEco - promoDiscount);
  const maxBonusSpend = Math.min(
    Math.max(0, Math.floor(availableBonuses)),
    Math.floor(afterPromo * 0.5)
  );
  const bonusSpent = useBonuses ? maxBonusSpend : 0;
  const total = Math.max(0, afterPromo - bonusSpent);
  const bonusEarned = Math.floor(total * 0.05);

  return {
    subtotal,
    totalCount,
    drinkCount,
    ownCupDiscount,
    appliedPromo,
    promoDiscount,
    maxBonusSpend,
    bonusSpent,
    total,
    bonusEarned
  };
}

export function getAvailableBonuses(orders, baseBonuses = 120) {
  const earned = orders.reduce(
    (sum, order) =>
      sum +
      (Number.isFinite(order.bonusEarned)
        ? order.bonusEarned
        : Math.floor((order.total || 0) * 0.05)),
    0
  );
  const spent = orders.reduce(
    (sum, order) => sum + (Number.isFinite(order.bonusSpent) ? order.bonusSpent : 0),
    0
  );
  return Math.max(0, baseBonuses + earned - spent);
}

export function getCalmUpsellSuggestion(enrichedLines) {
  if (enrichedLines.length === 0) return null;
  const inCartIds = new Set(enrichedLines.map((line) => line.itemId));
  const hasFilter = inCartIds.has('filter-coffee');
  const hasDrink = enrichedLines.some((line) => line.product.isDrink);
  const hasDessert = enrichedLines.some((line) => line.product.category === 'desserts');
  const hasSeasonalDrink = enrichedLines.some(
    (line) => line.product.isDrink && line.product.seasonal
  );

  if (hasFilter && !inCartIds.has('salted-brownie')) {
    return {
      lead: 'К фильтру часто берут',
      item: MENU_BY_ID['salted-brownie']
    };
  }
  if (hasSeasonalDrink && !inCartIds.has('apple-cinnamon-pie')) {
    return {
      lead: 'К сезонному напитку подойдёт',
      item: MENU_BY_ID['apple-cinnamon-pie']
    };
  }
  if (hasDrink && !hasDessert && !inCartIds.has('cardamom-bun')) {
    return {
      lead: 'Добавить к напитку',
      item: MENU_BY_ID['cardamom-bun']
    };
  }
  if (!hasDrink && hasDessert && !inCartIds.has('cappuccino')) {
    return {
      lead: 'Хорошая пара к выпечке —',
      item: MENU_BY_ID['cappuccino']
    };
  }
  return null;
}
