import { Gift, Plus, Ticket } from 'lucide-react';
import { formatPrice } from '../utils/format';

export default function PassCard({ pass, qtyInCart = 0, onAdd }) {
  const Icon = pass.cupsIncluded > 0 ? Ticket : Gift;

  return (
    <article className="pass-card">
      <div className="pass-card-top">
        <span className="pass-badge">
          <Icon size={13} strokeWidth={2} />
          {pass.badge}
        </span>
        {qtyInCart > 0 && (
          <span className="muted-text" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
            В корзине: {qtyInCart}
          </span>
        )}
      </div>

      <h3 className="pass-title">{pass.name}</h3>
      <p className="muted-text" style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
        {pass.description}
      </p>
      <p className="muted-text" style={{ fontSize: '0.78rem' }}>
        {pass.detail}
      </p>

      <div className="pass-price-row">
        <span className="pass-price">{formatPrice(pass.price)}</span>
        <button
          type="button"
          className="btn btn-subtle btn-sm"
          onClick={() => onAdd(pass.id)}
        >
          <Plus size={14} />
          В корзину
        </button>
      </div>
    </article>
  );
}
