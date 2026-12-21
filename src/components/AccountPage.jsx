import { useEffect, useState } from 'react';
import {
  Edit3,
  FastForward,
  Heart,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  Ticket,
  Trash2
} from 'lucide-react';
import { getInitials, ORDER_STAGES, ORDER_STAGE_INDEX } from '../data/account';
import { ALL_PRODUCTS_BY_ID, MILK_OPTIONS, MILK_OPTIONS_BY_ID } from '../data/menu';
import {
  formatOrderDate,
  formatPhoneInput,
  formatPrice,
  isValidRuPhone
} from '../utils/format';
import { getEffectiveOrderStatus, getNextDemoStage } from '../hooks/useOrderSimulator';
import SmartImage from './SmartImage';

export default function AccountPage({
  profile,
  availableBonuses,
  orders,
  favorites,
  themeMode,
  nowMs,
  onSaveProfile,
  onChangeTheme,
  onToggleFavorite,
  onAddFavoriteToCart,
  onAdvanceOrderStage,
  onRepeatOrder,
  onResetDemoData,
  onNavigate
}) {
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.fullName);
  const [draftPhone, setDraftPhone] = useState(profile.phone);
  const [draftMilk, setDraftMilk] = useState(profile.preferredMilk);
  const [profileErrors, setProfileErrors] = useState({});
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setDraftName(profile.fullName);
    setDraftPhone(profile.phone);
    setDraftMilk(profile.preferredMilk);
  }, [profile.fullName, profile.phone, profile.preferredMilk]);

  const enrichedOrders = orders.map((order) => ({
    ...order,
    status: getEffectiveOrderStatus(order, nowMs)
  }));

  const visibleOrders = enrichedOrders.filter((order) => {
    if (filter === 'active') return order.status !== 'ready';
    if (filter === 'ready') return order.status === 'ready';
    return true;
  });

  const favoriteItems = favorites
    .map((id) => ALL_PRODUCTS_BY_ID[id])
    .filter((item) => item && item.kind === 'menu');

  const purchasedPasses = [];
  for (const order of orders) {
    for (const line of order.items) {
      if (line.kind === 'pass') {
        purchasedPasses.push({
          key: `${order.id}-${line.id}`,
          orderId: order.id,
          name: line.name,
          qty: line.qty,
          date: order.createdAt
        });
      }
    }
  }

  const handleSave = (event) => {
    event.preventDefault();
    const errs = {};
    if (draftName.trim().length < 2) errs.name = 'Минимум 2 символа.';
    if (!isValidRuPhone(draftPhone)) errs.phone = 'Формат: +7 (999) 000-00-00.';
    setProfileErrors(errs);
    if (Object.keys(errs).length > 0) return;

    onSaveProfile({
      fullName: draftName.trim().slice(0, 60),
      phone: draftPhone.trim(),
      preferredMilk: draftMilk
    });
    setEditing(false);
  };

  const preferredMilkLabel =
    (MILK_OPTIONS_BY_ID[profile.preferredMilk] || MILK_OPTIONS_BY_ID.regular).label;

  return (
    <div className="page-transition container">
      <div className="account-layout">
        <div className="account-side-stack">
          <aside className="profile-card" aria-label="Профиль гостя">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="profile-avatar" aria-hidden="true">
                {getInitials(profile.fullName)}
              </div>
              <div style={{ minWidth: 0 }}>
                <h1 className="display-title" style={{ fontSize: '1.78rem', overflowWrap: 'break-word' }}>
                  {profile.fullName}
                </h1>
                <span className="muted-text" style={{ fontSize: '0.84rem' }}>
                  {profile.tier}
                </span>
              </div>
            </div>

            <span className="demo-badge">Демо-профиль · редактируется</span>

            {!editing ? (
              <>
                <div className="profile-meta-list">
                  <div className="profile-meta-item">
                    <span>Телефон</span>
                    <span>{profile.phone}</span>
                  </div>
                  <div className="profile-meta-item">
                    <span>Молоко по умолчанию</span>
                    <span>{preferredMilkLabel}</span>
                  </div>
                  <div className="profile-meta-item">
                    <span>Всего заказов</span>
                    <span>{enrichedOrders.length}</span>
                  </div>
                  <div className="profile-meta-item">
                    <span>Доступно бонусов</span>
                    <strong>{availableBonuses} ₽</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-subtle btn-sm"
                  onClick={() => setEditing(true)}
                >
                  <Edit3 size={14} />
                  Редактировать профиль
                </button>
              </>
            ) : (
              <form className="checkout-form" onSubmit={handleSave} noValidate>
                <div className="field-group">
                  <label className="field-label" htmlFor="prof-name">Имя</label>
                  <input
                    id="prof-name"
                    type="text"
                    className={`field-input ${profileErrors.name ? 'is-error' : ''}`}
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                  />
                  {profileErrors.name && <span className="field-error">{profileErrors.name}</span>}
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="prof-phone">Телефон</label>
                  <input
                    id="prof-phone"
                    type="tel"
                    inputMode="tel"
                    className={`field-input ${profileErrors.phone ? 'is-error' : ''}`}
                    value={draftPhone}
                    onChange={(e) => setDraftPhone(formatPhoneInput(e.target.value))}
                  />
                  {profileErrors.phone && <span className="field-error">{profileErrors.phone}</span>}
                </div>

                <div className="field-group">
                  <span className="field-label">Молоко по умолчанию</span>
                  <div className="milk-pills">
                    {MILK_OPTIONS.map((milk) => (
                      <button
                        key={milk.id}
                        type="button"
                        className={`milk-pill ${draftMilk === milk.id ? 'is-active' : ''}`}
                        onClick={() => setDraftMilk(milk.id)}
                      >
                        {milk.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary btn-sm">Сохранить</button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setDraftName(profile.fullName);
                      setDraftPhone(profile.phone);
                      setDraftMilk(profile.preferredMilk);
                      setProfileErrors({});
                      setEditing(false);
                    }}
                  >
                    Отмена
                  </button>
                </div>
              </form>
            )}

            <div className="field-group">
              <span className="field-label" style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                Палитра сайта
              </span>
              <div className="segmented-control" role="group" aria-label="Тема оформления">
                {[
                  { id: 'auto', label: 'Авто' },
                  { id: 'day', label: 'День' },
                  { id: 'evening', label: 'Вечер' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`segmented-btn ${themeMode === opt.id ? 'is-active' : ''}`}
                    aria-pressed={themeMode === opt.id}
                    onClick={() => onChangeTheme(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sound-toggle-row">
              <span>Звук готовности заказа</span>
              <label className="toggle-switch" aria-label="Включить звук готовности заказа">
                <input
                  type="checkbox"
                  checked={profile.soundEnabled}
                  onChange={(e) => onSaveProfile({ soundEnabled: e.target.checked })}
                />
                <span className="toggle-track" aria-hidden="true" />
              </label>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start', paddingLeft: 0 }}
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw size={14} />
                Сбросить демо-данные
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    onResetDemoData();
                    setConfirmReset(false);
                  }}
                >
                  Подтвердить сброс
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Отмена
                </button>
              </div>
            )}
          </aside>

          {purchasedPasses.length > 0 && (
            <section className="account-section-card" aria-label="Абонементы и сертификаты">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Ticket size={16} color="var(--accent)" />
                <h2 style={{ fontSize: '0.96rem', fontWeight: 700 }}>Мои абонементы (демо)</h2>
              </div>
              <ul className="order-items-list" style={{ paddingBlock: '0.4rem', border: 0 }}>
                {purchasedPasses.map((p) => (
                  <li key={p.key} className="order-item-line">
                    <span>{p.name} × {p.qty}</span>
                    <span className="muted-text">{p.orderId}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <section className="orders-panel" aria-label="Избранное и история заказов">
          {favoriteItems.length > 0 && (
            <div className="account-section-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Heart size={16} color="var(--accent)" fill="var(--accent)" />
                <h2 style={{ fontSize: '1.02rem', fontWeight: 700 }}>
                  Избранное ({favoriteItems.length})
                </h2>
              </div>

              <div className="fav-grid">
                {favoriteItems.map((item) => (
                  <div key={item.id} className="fav-item">
                    <div className="fav-thumb">
                      <SmartImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.name}
                        width={112}
                        height={112}
                      />
                    </div>
                    <div className="fav-meta">
                      <div className="fav-name">{item.name}</div>
                      <span className="muted-text" style={{ fontSize: '0.8rem' }}>
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <div className="fav-actions">
                      <button
                        type="button"
                        className="btn btn-subtle btn-sm"
                        style={{ padding: '0.45rem 0.65rem' }}
                        aria-label={`Добавить ${item.name} в корзину`}
                        onClick={() => onAddFavoriteToCart(item.id)}
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        type="button"
                        className="cart-item-remove"
                        aria-label={`Убрать ${item.name} из избранного`}
                        onClick={() => onToggleFavorite(item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="orders-panel-head">
            <div>
              <span className="eyebrow">Только на вынос</span>
              <h2 className="display-title section-title" style={{ marginTop: '0.25rem' }}>
                Мои заказы
              </h2>
            </div>

            <div className="category-tabs">
              {[
                { id: 'all', label: 'Все' },
                { id: 'active', label: 'В работе' },
                { id: 'ready', label: 'Готовые' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`tab-pill ${filter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {visibleOrders.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={28} strokeWidth={1.5} color="var(--muted)" />
              <p style={{ fontWeight: 600 }}>В этом разделе пока нет заказов</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('menu')}
              >
                Сделать заказ
              </button>
            </div>
          ) : (
            visibleOrders.map((order) => {
              const stageIndex = ORDER_STAGE_INDEX[order.status] ?? 0;
              const stageMeta = ORDER_STAGES[stageIndex];
              const nextStage = getNextDemoStage(order.status);

              return (
                <article
                  key={order.id}
                  className={`order-card ${order.status === 'ready' ? 'is-ready' : ''}`}
                >
                  <div className="order-card-top">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <span className="order-number">{order.id}</span>
                        {order.isDemoSeed && <span className="demo-badge">Пример</span>}
                      </div>
                      <span className="muted-text" style={{ fontSize: '0.82rem' }}>
                        Оформлен: {formatOrderDate(order.createdAt)} · на вынос
                      </span>
                    </div>

                    <span className={`order-status-pill ${stageMeta.badgeClass}`}>
                      <Package size={13} strokeWidth={2} />
                      {stageMeta.label}
                    </span>
                  </div>

                  <div className="order-stepper" aria-label="Статус заказа">
                    {ORDER_STAGES.map((stage, idx) => {
                      const isDone = idx < stageIndex;
                      const isCurrent = idx === stageIndex;
                      return (
                        <div
                          key={stage.id}
                          className={`stepper-stage ${isDone ? 'is-done' : ''} ${
                            isCurrent ? 'is-current' : ''
                          } ${order.status === 'ready' ? 'is-all-ready' : ''}`}
                        >
                          <div className="stepper-bar">
                            <div className="stepper-bar-fill" />
                          </div>
                          <span>{stage.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <ul className="order-items-list">
                    {order.items.map((line, idx) => {
                      const metaParts = [line.milkLabel, line.sizeLabel, line.tempLabel].filter(Boolean);
                      return (
                        <li key={`${order.id}-${line.id}-${idx}`} className="order-item-line">
                          <div>
                            <span>
                              {line.name} × {line.qty}
                            </span>
                            {metaParts.length > 0 && (
                              <span className="order-item-sub"> · {metaParts.join(', ')}</span>
                            )}
                          </div>
                          <span>{formatPrice(line.unitPrice * line.qty)}</span>
                        </li>
                      );
                    })}
                  </ul>

                  {(order.ownCupDiscount > 0 || order.promoCode || order.bonusSpent > 0 || order.bonusEarned > 0) && (
                    <div className="order-discounts-meta">
                      {order.ownCupDiscount > 0 && (
                        <span className="mini-tag mini-tag-sage">
                          Свой стакан −{formatPrice(order.ownCupDiscount)}
                        </span>
                      )}
                      {order.promoCode && (
                        <span className="mini-tag mini-tag-sage">
                          {order.promoCode} −{formatPrice(order.promoDiscount || 0)}
                        </span>
                      )}
                      {order.bonusSpent > 0 && (
                        <span className="mini-tag mini-tag-sage">
                          Списано {order.bonusSpent} ₽ бонусов
                        </span>
                      )}
                      {order.bonusEarned > 0 && (
                        <span className="mini-tag">+{order.bonusEarned} ₽ бонусов</span>
                      )}
                    </div>
                  )}

                  {order.comment && (
                    <p className="order-comment">Комментарий: «{order.comment}»</p>
                  )}

                  <div className="order-card-bottom">
                    <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                      Итого: {formatPrice(order.total)}
                    </span>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {nextStage && (
                        <button
                          type="button"
                          className="btn btn-subtle btn-sm"
                          onClick={() => onAdvanceOrderStage(order.id, order.status)}
                        >
                          <FastForward size={14} />
                          Следующий статус (демо)
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onRepeatOrder(order)}
                      >
                        Повторить заказ
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
}
