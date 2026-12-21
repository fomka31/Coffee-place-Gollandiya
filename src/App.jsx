import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PRODUCTS_BY_ID, MILK_OPTIONS_BY_ID } from './data/menu';
import { createSeedOrders, DEFAULT_PROFILE } from './data/account';
import {
  generateOrderId,
  getResolvedTheme,
  getShopOpenStatus
} from './utils/format';
import {
  buildCartKey,
  calculateCartTotals,
  enrichCartLines,
  getAvailableBonuses,
  getNormalizedOptions
} from './utils/pricing';
import {
  loadCart,
  loadFavorites,
  loadOrders,
  loadProfile,
  loadThemeMode,
  safeWriteJson,
  STORAGE_KEYS
} from './utils/storage';
import { playOrderReadyChime } from './utils/sound';
import {
  getEffectiveOrderStatus,
  getNextDemoStage,
  useOrderClock
} from './hooks/useOrderSimulator';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import MenuPage from './components/MenuPage';
import AboutPage from './components/AboutPage';
import AccountPage from './components/AccountPage';
import CartDrawer from './components/CartDrawer';
import OrderReadyBanner from './components/OrderReadyBanner';
import Toast from './components/Toast';

const VALID_PAGES = new Set(['home', 'menu', 'about', 'account']);
const THEME_CYCLE = ['auto', 'day', 'evening'];

function readPageFromHash() {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(readPageFromHash);
  const [cart, setCart] = useState(loadCart);
  const [orders, setOrders] = useState(loadOrders);
  const [profile, setProfile] = useState(loadProfile);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [themeMode, setThemeMode] = useState(loadThemeMode);
  const [cartOpen, setCartOpen] = useState(false);
  const [readyBannerOrderId, setReadyBannerOrderId] = useState(null);
  const [toast, setToast] = useState({ message: '', visible: false });
  const [clockTick, setClockTick] = useState(() => new Date());

  const toastTimerRef = useRef(null);
  const prevStatusesRef = useRef(null);

  const nowMs = useOrderClock(orders);
  const shopStatus = useMemo(() => getShopOpenStatus(clockTick), [clockTick]);
  const resolvedTheme = useMemo(
    () => getResolvedTheme(themeMode, clockTick),
    [themeMode, clockTick]
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockTick(new Date());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolvedTheme === 'evening' ? '#221C18' : '#F6F2EC');
    }
  }, [resolvedTheme]);

  useEffect(() => {
    safeWriteJson(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    safeWriteJson(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    safeWriteJson(STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    safeWriteJson(STORAGE_KEYS.favorites, favorites);
  }, [favorites]);

  useEffect(() => {
    safeWriteJson(STORAGE_KEYS.theme, themeMode);
  }, [themeMode]);

  useEffect(() => {
    const currentMap = {};
    for (const order of orders) {
      currentMap[order.id] = getEffectiveOrderStatus(order, nowMs);
    }

    if (prevStatusesRef.current !== null) {
      for (const order of orders) {
        const prev = prevStatusesRef.current[order.id];
        const next = currentMap[order.id];
        if (prev && prev !== 'ready' && next === 'ready') {
          setReadyBannerOrderId(order.id);
          if (profile.soundEnabled) playOrderReadyChime();
          break;
        }
      }
    }

    prevStatusesRef.current = currentMap;
  }, [orders, nowMs, profile.soundEnabled]);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => setActivePage(readPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((pageId) => {
    if (!VALID_PAGES.has(pageId)) return;
    setActivePage(pageId);
    if (window.location.hash !== `#${pageId}`) {
      window.history.pushState(null, '', `#${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const cartByItemId = useMemo(() => {
    const map = {};
    for (const entry of cart) {
      if (!map[entry.itemId]) map[entry.itemId] = [];
      map[entry.itemId].push(entry);
    }
    return map;
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart]
  );

  const availableBonuses = useMemo(
    () => getAvailableBonuses(orders, profile.baseBonuses),
    [orders, profile.baseBonuses]
  );

  const hasActiveOrder = useMemo(
    () => orders.some((order) => getEffectiveOrderStatus(order, nowMs) !== 'ready'),
    [orders, nowMs]
  );

  const handleCycleTheme = useCallback(() => {
    setThemeMode((prev) => {
      const next = THEME_CYCLE[(THEME_CYCLE.indexOf(prev) + 1) % THEME_CYCLE.length];
      const labels = {
        auto: 'Тема: авто (по времени суток)',
        day: 'Тема: светлая',
        evening: 'Тема: вечерний эспрессо'
      };
      showToast(labels[next]);
      return next;
    });
  }, [showToast]);

  const handleSaveProfile = useCallback(
    (patch) => {
      setProfile((prev) => ({
        ...prev,
        ...patch,
        preferredMilk:
          patch.preferredMilk && MILK_OPTIONS_BY_ID[patch.preferredMilk]
            ? patch.preferredMilk
            : prev.preferredMilk
      }));
      showToast('Профиль обновлён');
    },
    [showToast]
  );

  const handleToggleFavorite = useCallback(
    (itemId) => {
      const product = ALL_PRODUCTS_BY_ID[itemId];
      if (!product) return;
      setFavorites((prev) => {
        const exists = prev.includes(itemId);
        showToast(exists ? `Убрано из избранного: ${product.name}` : `В избранном: ${product.name}`);
        return exists ? prev.filter((id) => id !== itemId) : [itemId, ...prev];
      });
    },
    [showToast]
  );

  const handleAddToCart = useCallback(
    (itemId, overrides = {}) => {
      const product = ALL_PRODUCTS_BY_ID[itemId];
      if (!product) return;
      const opts = getNormalizedOptions(product, overrides, profile.preferredMilk);
      const key = buildCartKey(product.id, opts.milkId, opts.sizeId, opts.tempId);

      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key
              ? { ...entry, qty: Math.min(20, entry.qty + 1) }
              : entry
          );
        }
        return [...prev, { key, itemId: product.id, ...opts, qty: 1 }];
      });

      const suffix =
        product.hasMilkOption && opts.milkId && opts.milkId !== 'regular'
          ? ` (${MILK_OPTIONS_BY_ID[opts.milkId].label.toLowerCase()} молоко)`
          : '';
      showToast(`Добавлено: ${product.name}${suffix}`);
    },
    [profile.preferredMilk, showToast]
  );

  const handleUpdateQty = useCallback((key, nextQty) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.key !== key);
      }
      return prev.map((entry) =>
        entry.key === key ? { ...entry, qty: Math.min(20, nextQty) } : entry
      );
    });
  }, []);

  const handleUpdateOptions = useCallback((key, optionPatch) => {
    setCart((prev) => {
      const target = prev.find((entry) => entry.key === key);
      if (!target) return prev;
      const product = ALL_PRODUCTS_BY_ID[target.itemId];
      if (!product) return prev;

      const mergedOpts = getNormalizedOptions(product, {
        milkId: optionPatch.milkId !== undefined ? optionPatch.milkId : target.milkId,
        sizeId: optionPatch.sizeId !== undefined ? optionPatch.sizeId : target.sizeId,
        tempId: optionPatch.tempId !== undefined ? optionPatch.tempId : target.tempId
      });
      const nextKey = buildCartKey(
        product.id,
        mergedOpts.milkId,
        mergedOpts.sizeId,
        mergedOpts.tempId
      );

      if (nextKey === key) return prev;

      const existingSame = prev.find((entry) => entry.key === nextKey);
      if (existingSame) {
        return prev
          .filter((entry) => entry.key !== key)
          .map((entry) =>
            entry.key === nextKey
              ? { ...entry, qty: Math.min(20, entry.qty + target.qty) }
              : entry
          );
      }
      return prev.map((entry) =>
        entry.key === key ? { ...entry, key: nextKey, ...mergedOpts } : entry
      );
    });
  }, []);

  const handleRemoveItem = useCallback((key) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleSubmitOrder = useCallback(
    ({ customerName, customerPhone, comment, ownCup, promoCode, useBonuses }) => {
      const enriched = enrichCartLines(cart);
      if (enriched.length === 0) return null;

      const totals = calculateCartTotals(enriched, {
        ownCup,
        promoCode,
        useBonuses,
        availableBonuses
      });

      const orderItems = enriched.map((line) => ({
        id: line.product.id,
        kind: line.product.kind,
        name: line.product.name,
        milkId: line.milkId,
        milkLabel: line.milkOption ? line.milkOption.label : null,
        sizeId: line.sizeId,
        sizeLabel: line.sizeOption ? line.sizeOption.label : null,
        tempId: line.tempId,
        tempLabel: line.tempOption ? line.tempOption.label : null,
        qty: line.qty,
        unitPrice: line.unitPrice
      }));

      const newOrder = {
        id: generateOrderId(orders),
        createdAt: Date.now(),
        statusOffsetMs: 0,
        manualStage: null,
        isDemoSeed: false,
        customerName,
        customerPhone,
        comment,
        ownCup: Boolean(ownCup && totals.drinkCount > 0),
        ownCupDiscount: totals.ownCupDiscount,
        promoCode: totals.appliedPromo ? totals.appliedPromo.code : null,
        promoDiscount: totals.promoDiscount,
        bonusSpent: totals.bonusSpent,
        bonusEarned: totals.bonusEarned,
        subtotal: totals.subtotal,
        items: orderItems,
        total: totals.total
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Заказ ${newOrder.id} принят`);
      return newOrder;
    },
    [availableBonuses, cart, orders, showToast]
  );

  const handleAdvanceOrderStage = useCallback((orderId, currentStatus) => {
    const next = getNextDemoStage(currentStatus);
    if (!next) return;
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const neededOffset = Math.max(
          order.statusOffsetMs || 0,
          next.minElapsedMs - Math.max(0, Date.now() - order.createdAt) + 250
        );
        return {
          ...order,
          manualStage: next.stage,
          statusOffsetMs: neededOffset
        };
      })
    );
  }, []);

  const handleRepeatOrder = useCallback(
    (order) => {
      let addedCount = 0;
      setCart((prev) => {
        const next = [...prev];
        for (const line of order.items) {
          const product = ALL_PRODUCTS_BY_ID[line.id];
          if (!product) continue;
          const opts = getNormalizedOptions(
            product,
            { milkId: line.milkId, sizeId: line.sizeId, tempId: line.tempId },
            profile.preferredMilk
          );
          const key = buildCartKey(product.id, opts.milkId, opts.sizeId, opts.tempId);
          const existingIdx = next.findIndex((entry) => entry.key === key);
          if (existingIdx >= 0) {
            next[existingIdx] = {
              ...next[existingIdx],
              qty: Math.min(20, next[existingIdx].qty + Math.max(1, line.qty))
            };
          } else {
            next.push({
              key,
              itemId: product.id,
              ...opts,
              qty: Math.min(20, Math.max(1, line.qty))
            });
          }
          addedCount += 1;
        }
        return next;
      });
      if (addedCount > 0) {
        setCartOpen(true);
        showToast(`Позиции из ${order.id} добавлены в корзину`);
      }
    },
    [profile.preferredMilk, showToast]
  );

  const handleResetDemoData = useCallback(() => {
    setCart([]);
    setOrders(createSeedOrders());
    setProfile({ ...DEFAULT_PROFILE });
    setFavorites([]);
    setThemeMode('auto');
    setReadyBannerOrderId(null);
    showToast('Демо-данные сброшены');
  }, [showToast]);

  return (
    <div className="app-shell">
      <Header
        activePage={activePage}
        onNavigate={navigate}
        cartCount={cartCount}
        hasActiveOrder={hasActiveOrder}
        onOpenCart={() => setCartOpen(true)}
        themeMode={themeMode}
        onCycleTheme={handleCycleTheme}
      />

      <main className="main-content">
        {activePage === 'home' && (
          <HomePage
            key="home"
            cartByItemId={cartByItemId}
            favorites={favorites}
            shopStatus={shopStatus}
            onToggleFavorite={handleToggleFavorite}
            onAdd={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onNavigate={navigate}
          />
        )}
        {activePage === 'menu' && (
          <MenuPage
            key="menu"
            cartByItemId={cartByItemId}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAdd={handleAddToCart}
            onUpdateQty={handleUpdateQty}
          />
        )}
        {activePage === 'about' && (
          <AboutPage
            key="about"
            shopStatus={shopStatus}
            onAdd={handleAddToCart}
            onNavigate={navigate}
          />
        )}
        {activePage === 'account' && (
          <AccountPage
            key="account"
            profile={profile}
            availableBonuses={availableBonuses}
            orders={orders}
            favorites={favorites}
            themeMode={themeMode}
            nowMs={nowMs}
            onSaveProfile={handleSaveProfile}
            onChangeTheme={setThemeMode}
            onToggleFavorite={handleToggleFavorite}
            onAddFavoriteToCart={(itemId) => {
              handleAddToCart(itemId);
              setCartOpen(true);
            }}
            onAdvanceOrderStage={handleAdvanceOrderStage}
            onRepeatOrder={handleRepeatOrder}
            onResetDemoData={handleResetDemoData}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer onNavigate={navigate} shopStatus={shopStatus} />

      <CartDrawer
        isOpen={cartOpen}
        cart={cart}
        profile={profile}
        availableBonuses={availableBonuses}
        onClose={() => setCartOpen(false)}
        onAdd={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onUpdateOptions={handleUpdateOptions}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onSubmitOrder={handleSubmitOrder}
        onGoToAccount={() => navigate('account')}
        onGoToMenu={() => navigate('menu')}
      />

      <OrderReadyBanner
        orderId={readyBannerOrderId}
        onOpenAccount={() => navigate('account')}
        onDismiss={() => setReadyBannerOrderId(null)}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
