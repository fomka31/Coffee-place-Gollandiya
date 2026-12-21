import { Bell, X } from 'lucide-react';

export default function OrderReadyBanner({ orderId, onOpenAccount, onDismiss }) {
  if (!orderId) return null;

  return (
    <aside className="ready-banner" role="status" aria-live="polite">
      <div className="ready-banner-top">
        <span className="ready-banner-badge">
          <Bell size={14} strokeWidth={2.2} />
          Готов к выдаче
        </span>
        <button
          type="button"
          className="cart-item-remove"
          aria-label="Скрыть уведомление"
          onClick={onDismiss}
        >
          <X size={16} />
        </button>
      </div>
      <p style={{ fontSize: '0.9rem', lineHeight: 1.45 }}>
        Заказ <strong>{orderId}</strong> собран и ждёт вас у стойки выдачи (демо).
      </p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          type="button"
          className="btn btn-subtle btn-sm"
          onClick={() => {
            onDismiss();
            onOpenAccount();
          }}
        >
          Открыть в кабинете
        </button>
      </div>
    </aside>
  );
}
