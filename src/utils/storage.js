import { ALL_PRODUCTS_BY_ID, MILK_OPTIONS_BY_ID } from '../data/menu';
import { createSeedOrders, DEFAULT_PROFILE } from '../data/account';
import { buildCartKey, getNormalizedOptions } from './pricing';

export const STORAGE_KEYS = {
  cart: 'gollandiya_cart_v2',
  orders: 'gollandiya_orders_v2',
  profile: 'gollandiya_profile_v2',
  favorites: 'gollandiya_favorites_v2',
  theme: 'gollandiya_theme_v2'
};

function safeReadJson(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function safeWriteJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or privacy-mode storage errors cleanly
  }
}

export function loadCart() {
  const parsed = safeReadJson(STORAGE_KEYS.cart);
  if (!Array.isArray(parsed)) return [];
  const clean = [];
  for (const entry of parsed) {
    if (!entry || typeof entry !== 'object') continue;
    const product = ALL_PRODUCTS_BY_ID[entry.itemId];
    if (!product) continue;
    const opts = getNormalizedOptions(product, entry);
    const qty = Math.min(20, Math.max(1, Math.floor(Number(entry.qty) || 0)));
    const key = buildCartKey(product.id, opts.milkId, opts.sizeId, opts.tempId);
    if (!clean.some((c) => c.key === key)) {
      clean.push({ key, itemId: product.id, ...opts, qty });
    }
  }
  return clean;
}

export function loadOrders() {
  const parsed = safeReadJson(STORAGE_KEYS.orders);
  if (!Array.isArray(parsed)) return createSeedOrders();
  const validStages = new Set(['accepted', 'preparing', 'ready', null, undefined]);
  return parsed
    .filter((o) => o && typeof o === 'object' && typeof o.id === 'string' && Array.isArray(o.items))
    .map((o) => ({
      ...o,
      createdAt: Number.isFinite(o.createdAt) ? o.createdAt : Date.now(),
      statusOffsetMs: Number.isFinite(o.statusOffsetMs) ? Math.max(0, o.statusOffsetMs) : 0,
      manualStage: validStages.has(o.manualStage) ? o.manualStage : null,
      total: Number.isFinite(o.total) ? Math.max(0, o.total) : 0,
      bonusSpent: Number.isFinite(o.bonusSpent) ? Math.max(0, o.bonusSpent) : 0,
      bonusEarned: Number.isFinite(o.bonusEarned)
        ? Math.max(0, o.bonusEarned)
        : Math.floor((Number.isFinite(o.total) ? Math.max(0, o.total) : 0) * 0.05)
    }));
}

export function loadProfile() {
  const parsed = safeReadJson(STORAGE_KEYS.profile);
  if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_PROFILE };
  return {
    fullName:
      typeof parsed.fullName === 'string' && parsed.fullName.trim().length >= 2
        ? parsed.fullName.trim().slice(0, 60)
        : DEFAULT_PROFILE.fullName,
    phone:
      typeof parsed.phone === 'string' && parsed.phone.trim().length >= 6
        ? parsed.phone.trim()
        : DEFAULT_PROFILE.phone,
    preferredMilk: MILK_OPTIONS_BY_ID[parsed.preferredMilk]
      ? parsed.preferredMilk
      : DEFAULT_PROFILE.preferredMilk,
    tier: DEFAULT_PROFILE.tier,
    baseBonuses: DEFAULT_PROFILE.baseBonuses,
    soundEnabled:
      typeof parsed.soundEnabled === 'boolean'
        ? parsed.soundEnabled
        : DEFAULT_PROFILE.soundEnabled
  };
}

export function loadFavorites() {
  const parsed = safeReadJson(STORAGE_KEYS.favorites);
  if (!Array.isArray(parsed)) return [];
  return [...new Set(parsed.filter((id) => typeof id === 'string' && Boolean(ALL_PRODUCTS_BY_ID[id])))];
}

export function loadThemeMode() {
  const parsed = safeReadJson(STORAGE_KEYS.theme);
  return parsed === 'day' || parsed === 'evening' || parsed === 'auto' ? parsed : 'auto';
}
