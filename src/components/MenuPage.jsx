import { useMemo, useState } from 'react';
import { Leaf, Package, Sparkles } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS, PASSES, SEASONAL_ITEMS } from '../data/menu';
import MenuCard from './MenuCard';
import GrainCard from './GrainCard';
import PassCard from './PassCard';

export default function MenuPage({
  cartByItemId,
  favorites,
  onToggleFavorite,
  onAdd,
  onUpdateQty
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [onlyCaffeineFree, setOnlyCaffeineFree] = useState(false);
  const [onlyVeganFriendly, setOnlyVeganFriendly] = useState(false);
  const [onlyGlutenFree, setOnlyGlutenFree] = useState(false);
  const [onlyLactoseFree, setOnlyLactoseFree] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { all: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const matchesDiet = (item) => {
    if (onlyCaffeineFree && !item.caffeineFree) return false;
    if (onlyVeganFriendly && !item.veganFriendly) return false;
    if (onlyGlutenFree && !item.glutenFree) return false;
    if (onlyLactoseFree && !item.lactoseFree) return false;
    return true;
  };

  const hasDietFilters =
    onlyCaffeineFree || onlyVeganFriendly || onlyGlutenFree || onlyLactoseFree;

  const groupedSections = useMemo(() => {
    const targetCategories =
      activeCategory === 'all'
        ? CATEGORIES.filter((cat) => cat.id !== 'all')
        : CATEGORIES.filter((cat) => cat.id === activeCategory);

    return targetCategories
      .map((cat) => ({
        ...cat,
        items: MENU_ITEMS.filter(
          (item) => item.category === cat.id && matchesDiet(item)
        )
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, onlyCaffeineFree, onlyVeganFriendly, onlyGlutenFree, onlyLactoseFree]);

  const showSeasonalTop = activeCategory === 'all' && !hasDietFilters;

  return (
    <div className="page-transition container">
      <div className="menu-page-head">
        <div className="menu-head-row">
          <div>
            <span className="eyebrow">Меню на вынос · {MENU_ITEMS.length} позиций</span>
            <h1 className="display-title menu-title" style={{ marginTop: '0.35rem' }}>
              Меню «Голландии»
            </h1>
          </div>
          <span className="takeaway-pill">
            <Package size={14} strokeWidth={1.8} />
            Только на вынос · цены в ₽
          </span>
        </div>
        <p className="muted-text" style={{ maxWidth: '58ch', fontSize: '0.96rem' }}>
          Под каждой позицией раскрывается состав и аллергены; молоко, объём и лёд выбираются в
          корзине.
        </p>
      </div>

      {showSeasonalTop && (
        <section className="seasonal-panel" aria-labelledby="seasonal-heading">
          <div className="seasonal-panel-head">
            <div>
              <span className="eyebrow">
                <Sparkles size={13} strokeWidth={2} />
                Ограниченный выпуск
              </span>
              <h2 id="seasonal-heading" className="display-title seasonal-panel-title">
                Сезонные напитки и десерты
              </h2>
            </div>
            <span className="muted-text" style={{ fontSize: '0.84rem' }}>
              4 позиции из основного меню — отмечены бейджем «Сезон»
            </span>
          </div>

          <div className="menu-grid menu-grid-seasonal">
            {SEASONAL_ITEMS.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                idPrefix="seasonal-top"
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                cartEntriesForItem={cartByItemId[item.id] || []}
                onAdd={onAdd}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>
        </section>
      )}

      <div className="menu-toolbar" role="region" aria-label="Фильтры меню">
        <div className="category-tabs" role="tablist" aria-label="Категории меню">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`tab-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="tab-count">{categoryCounts[cat.id] || 0}</span>
            </button>
          ))}
        </div>

        <div className="diet-filters">
          <button
            type="button"
            className={`filter-chip ${onlyCaffeineFree ? 'is-active' : ''}`}
            aria-pressed={onlyCaffeineFree}
            onClick={() => setOnlyCaffeineFree((prev) => !prev)}
          >
            Без кофеина
          </button>
          <button
            type="button"
            className={`filter-chip ${onlyVeganFriendly ? 'is-active' : ''}`}
            aria-pressed={onlyVeganFriendly}
            onClick={() => setOnlyVeganFriendly((prev) => !prev)}
          >
            <Leaf size={13} strokeWidth={2} />
            Растительная опция
          </button>
          <button
            type="button"
            className={`filter-chip ${onlyGlutenFree ? 'is-active' : ''}`}
            aria-pressed={onlyGlutenFree}
            onClick={() => setOnlyGlutenFree((prev) => !prev)}
          >
            Без глютена
          </button>
          <button
            type="button"
            className={`filter-chip ${onlyLactoseFree ? 'is-active' : ''}`}
            aria-pressed={onlyLactoseFree}
            onClick={() => setOnlyLactoseFree((prev) => !prev)}
          >
            Без лактозы
          </button>
        </div>
      </div>

      {groupedSections.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontWeight: 600 }}>По выбранным фильтрам ничего не нашлось</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setActiveCategory('all');
              setOnlyCaffeineFree(false);
              setOnlyVeganFriendly(false);
              setOnlyGlutenFree(false);
              setOnlyLactoseFree(false);
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        groupedSections.map((group) => (
          <section key={group.id} className="menu-category-group">
            <div className="menu-category-head">
              <h2 className="menu-category-title">{group.label}</h2>
              <span className="muted-text" style={{ fontSize: '0.86rem' }}>
                {group.items.length} поз.
              </span>
            </div>

            {group.id === 'coffee' && !hasDietFilters && (
              <GrainCard compact onAddFilter={onAdd} />
            )}

            <div className="menu-grid">
              {group.items.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  idPrefix={`cat-${group.id}`}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={onToggleFavorite}
                  cartEntriesForItem={cartByItemId[item.id] || []}
                  onAdd={onAdd}
                  onUpdateQty={onUpdateQty}
                />
              ))}
            </div>
          </section>
        ))
      )}

      <section className="section-block" style={{ paddingBottom: 0 }}>
        <div className="section-header">
          <div>
            <span className="eyebrow">Отдельно от меню</span>
            <h2 className="display-title section-title">Абонементы и сертификат</h2>
            <p className="section-sub">
              Забирайте кофе с собой по фиксированной цене или подарите карту близким.
            </p>
          </div>
        </div>
        <div className="passes-grid">
          {PASSES.map((pass) => {
            const entries = cartByItemId[pass.id] || [];
            const qtyInCart = entries.reduce((sum, e) => sum + e.qty, 0);
            return (
              <PassCard
                key={pass.id}
                pass={pass}
                qtyInCart={qtyInCart}
                onAdd={onAdd}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
