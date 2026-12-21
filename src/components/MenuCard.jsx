import { useState } from 'react';
import { ChevronDown, Heart, Minus, Plus, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';
import { formatPrice } from '../utils/format';

export default function MenuCard({
  item,
  cartEntriesForItem,
  isFavorite,
  onToggleFavorite,
  onAdd,
  onUpdateQty,
  idPrefix = 'card'
}) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `${idPrefix}-details-${item.id}`;

  const totalQty = cartEntriesForItem.reduce((sum, entry) => sum + entry.qty, 0);
  const hasMultipleVariants = cartEntriesForItem.length > 1;
  const singleEntry = cartEntriesForItem.length === 1 ? cartEntriesForItem[0] : null;

  const dietTags = [];
  if (item.caffeineFree && item.isDrink) dietTags.push({ text: 'Без кофеина', sage: true });
  if (item.lactoseFree) dietTags.push({ text: 'Без лактозы', sage: true });
  if (item.glutenFree && !item.isDrink) dietTags.push({ text: 'Без глютена', sage: true });
  if (item.hasMilkOption) dietTags.push({ text: 'Раст. молоко', sage: false });
  if (item.tempOptions) dietTags.push({ text: 'Можно со льдом', sage: false });

  return (
    <article className="menu-card">
      <div className="menu-card-media">
        {item.seasonal && (
          <span className="menu-card-badge">
            <Sparkles size={11} strokeWidth={2.2} />
            Сезон
          </span>
        )}
        <button
          type="button"
          className={`heart-btn ${isFavorite ? 'is-active' : ''}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Убрать «${item.name}» из избранного` : `Добавить «${item.name}» в избранное`}
          onClick={() => onToggleFavorite(item.id)}
        >
          <Heart size={16} strokeWidth={1.9} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        <SmartImage
          src={item.image}
          alt={item.imageAlt}
          fallbackLabel={item.name}
          width={800}
          height={600}
          className="h-full"
        />
      </div>

      <div className="menu-card-body">
        <div className="menu-card-meta-line">{item.shortMeta}</div>

        <div className="menu-card-head">
          <h3 className="menu-card-title">{item.name}</h3>
          <span className="menu-card-price">{formatPrice(item.price)}</span>
        </div>

        <p className="menu-card-desc">{item.description}</p>

        <div className="card-tags-row">
          {dietTags.map((tag) => (
            <span key={tag.text} className={`mini-tag ${tag.sage ? 'mini-tag-sage' : ''}`}>
              {tag.text}
            </span>
          ))}
        </div>

        <div className="accordion-block">
          <button
            type="button"
            className="accordion-trigger"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>Состав и особенности</span>
            <ChevronDown size={15} strokeWidth={2} className="accordion-chevron" />
          </button>

          <div
            id={detailsId}
            className={`accordion-panel ${expanded ? 'is-open' : ''}`}
            aria-hidden={!expanded}
          >
            <div className="accordion-inner">
              <div className="accordion-content">
                <p>
                  <strong>Состав:</strong> {item.ingredients}
                </p>
                <p>
                  <strong>Аллергены:</strong> {item.allergens}
                </p>
                <p className="milk-note-tag">{item.dietNote}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="menu-card-footer">
          {totalQty === 0 ? (
            <button
              type="button"
              className="btn btn-subtle btn-block"
              onClick={() => onAdd(item.id)}
            >
              <Plus size={15} strokeWidth={2.1} />
              Добавить
            </button>
          ) : hasMultipleVariants ? (
            <div className="multi-variant-row">
              <span className="multi-variant-label">В корзине: {totalQty}</span>
              <button
                type="button"
                className="btn btn-subtle btn-sm"
                onClick={() => onAdd(item.id)}
              >
                <Plus size={14} strokeWidth={2.1} />
                Ещё
              </button>
            </div>
          ) : (
            <div className="qty-stepper" aria-label={`Количество позиции ${item.name}`}>
              <button
                type="button"
                className="qty-stepper-btn"
                aria-label="Уменьшить количество"
                onClick={() => onUpdateQty(singleEntry.key, singleEntry.qty - 1)}
              >
                <Minus size={15} strokeWidth={2.2} />
              </button>
              <span className="qty-stepper-val">{singleEntry.qty} шт.</span>
              <button
                type="button"
                className="qty-stepper-btn"
                aria-label="Увеличить количество"
                onClick={() => onUpdateQty(singleEntry.key, singleEntry.qty + 1)}
              >
                <Plus size={15} strokeWidth={2.2} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
