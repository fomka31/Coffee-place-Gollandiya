import { useRef, useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, SunMoon, User, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useFocusTrap } from '../hooks/useFocusTrap';

const NAV_ITEMS = [
  { id: 'home', label: 'Главная' },
  { id: 'menu', label: 'Меню' },
  { id: 'about', label: 'О нас' }
];

const THEME_LABELS = {
  auto: 'Тема: авто (день / вечер)',
  day: 'Тема: светлая',
  evening: 'Тема: вечерний эспрессо'
};

export default function Header({
  activePage,
  onNavigate,
  cartCount,
  hasActiveOrder,
  onOpenCart,
  themeMode,
  onCycleTheme
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileSheetRef = useRef(null);

  useFocusTrap(mobileOpen, mobileSheetRef, () => setMobileOpen(false));

  const handleNavClick = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  const ThemeIcon = themeMode === 'evening' ? Moon : themeMode === 'day' ? Sun : SunMoon;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => handleNavClick('home')}
            aria-label={`${BRAND.name} — на главную`}
          >
            <span>{BRAND.name}</span>
            <span className="brand-dot" aria-hidden="true" />
          </button>

          <nav className="desktop-nav" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activePage === item.id ? 'is-active' : ''}`}
                aria-current={activePage === item.id ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-pill-btn theme-toggle-btn"
              onClick={onCycleTheme}
              title={THEME_LABELS[themeMode]}
              aria-label={THEME_LABELS[themeMode]}
            >
              <ThemeIcon size={16} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              className={`icon-pill-btn ${activePage === 'account' ? 'is-active' : ''}`}
              onClick={() => handleNavClick('account')}
              aria-label="Личный кабинет"
            >
              <User size={16} strokeWidth={1.8} />
              <span className="icon-pill-text">Кабинет</span>
              {hasActiveOrder && <span className="active-dot" aria-label="Есть активный заказ" />}
            </button>

            <button
              type="button"
              className="icon-pill-btn cart-btn"
              onClick={onOpenCart}
              aria-label={`Корзина, позиций: ${cartCount}`}
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              <span className="icon-pill-text">Корзина</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Открыть меню навигации"
              aria-expanded={mobileOpen}
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        ref={mobileSheetRef}
        tabIndex={-1}
        className={`mobile-nav-sheet ${mobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Мобильное меню"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav-head">
          <span className="brand-mark">{BRAND.name}</span>
          <button
            type="button"
            className="drawer-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Закрыть меню"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mobile-nav-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activePage === item.id ? 'is-active' : ''}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className={activePage === 'account' ? 'is-active' : ''}
            onClick={() => handleNavClick('account')}
          >
            <span>Личный кабинет</span>
            {hasActiveOrder && <span className="active-dot" aria-hidden="true" />}
          </button>
        </nav>

        <p className="muted-text" style={{ fontSize: '0.84rem', marginTop: 'auto' }}>
          Только на вынос · {BRAND.hours}
        </p>
      </aside>
    </>
  );
}
