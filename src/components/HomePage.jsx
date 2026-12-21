import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import { PASSES, SEASONAL_ITEMS } from '../data/menu';
import SmartImage from './SmartImage';
import MenuCard from './MenuCard';
import PassCard from './PassCard';

export default function HomePage({
  cartByItemId,
  favorites,
  shopStatus,
  onToggleFavorite,
  onAdd,
  onUpdateQty,
  onNavigate
}) {
  return (
    <div className="page-transition">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="takeaway-pill">
              <span
                className={`status-dot ${shopStatus.isOpen ? 'is-open' : 'is-closed'}`}
                aria-hidden="true"
              />
              {BRAND.heroLabel} · {shopStatus.label.toLowerCase()} ({shopStatus.detail})
            </span>

            <h1 className="display-title hero-title">
              Тёплый кофе <em>с собой</em> без лишней суеты
            </h1>

            <p className="hero-lead">{BRAND.heroLead}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('menu')}
              >
                Сделать заказ
                <ArrowRight size={16} strokeWidth={2} />
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onNavigate('about')}
              >
                О кофейне
              </button>
            </div>

            <div className="hero-notes">
              <span className="hero-note-item">
                <Leaf size={14} strokeWidth={1.8} color="var(--sage)" />
                Овсяное и миндальное молоко
              </span>
              <span className="hero-note-item">
                <Sparkles size={14} strokeWidth={1.8} color="var(--accent)" />
                −15 ₽ в свой стакан
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <SmartImage
                src={BRAND.heroImage}
                alt={BRAND.heroImageAlt}
                fallbackLabel={BRAND.name}
                loading="eager"
                fetchPriority="high"
                width={960}
                height={1200}
                className="h-full"
              />
            </div>
            <div className="hero-caption-card">
              <div className="hero-caption-label">{BRAND.heroCardLabel}</div>
              <p className="hero-caption-text">{BRAND.heroCardText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Сезонная карта</span>
              <h2 className="display-title section-title">Напитки и десерты этой зимы</h2>
              <p className="section-sub">
                Четыре тёплые позиции с пряностями, грушей, кардамоном и печёным яблоком.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('menu')}
            >
              Всё меню (15)
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="menu-grid menu-grid-seasonal">
            {SEASONAL_ITEMS.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                idPrefix="home-season"
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                cartEntriesForItem={cartByItemId[item.id] || []}
                onAdd={onAdd}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="pillars-row">
            {BRAND.pillars.map((pillar) => (
              <div key={pillar.num} className="pillar-card">
                <span className="pillar-num">{pillar.num}</span>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-text">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Абонементы и подарки</span>
              <h2 className="display-title section-title">Кофе впрок или в подарок</h2>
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
        </div>
      </section>

      <section className="section-block">
        <div className="container home-about-teaser">
          <div className="teaser-image-frame">
            <SmartImage
              src={BRAND.aboutHeroImage}
              alt={BRAND.aboutHeroAlt}
              fallbackLabel="Интерьер"
              width={960}
              height={720}
              className="h-full"
            />
          </div>
          <div className="teaser-copy">
            <span className="eyebrow">О «Голландии»</span>
            <h2 className="display-title section-title" style={{ marginTop: 0 }}>
              Камерная стойка, спокойный ритм
            </h2>
            <p className="muted-text" style={{ maxWidth: '48ch', lineHeight: 1.68 }}>
              {BRAND.storyParagraphs[0]}
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('about')}
            >
              Читать историю
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
