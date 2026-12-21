import { useEffect, useRef, useState } from 'react';
import { Check, Coffee, Gift, Minus, Plus, ShoppingBag, Ticket, Trash2, X } from 'lucide-react';
import {
  MILK_OPTIONS,
  OWN_CUP_DISCOUNT,
  TEMP_OPTIONS
} from '../data/menu';
import {
  calculateCartTotals,
  enrichCartLines,
  getCalmUpsellSuggestion,
  validatePromoCode
} from '../utils/pricing';
import {
  formatPhoneInput,
  formatPrice,
  isValidRuPhone
} from '../utils/format';
import { useFocusTrap } from '../hooks/useFocusTrap';
import SmartImage from './SmartImage';

export default function CartDrawer({
  isOpen,
  cart,
  profile,
  availableBonuses,
  onClose,
  onAdd,
  onUpdateQty,
  onUpdateOptions,
  onRemoveItem,
  onClearCart,
  onSubmitOrder,
  onGoToAccount,
  onGoToMenu
}) {
  const drawerRef = useRef(null);
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [customerName, setCustomerName] = useState(profile.fullName);
  const [customerPhone, setCustomerPhone] = useState(profile.phone);
  const [comment, setComment] = useState('');
  const [ownCup, setOwnCup] = useState(false);
  const [useBonuses, setUseBonuses] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState(null);
  const [promoError, setPromoError] = useState(null);
  const [errors, setErrors] = useState({});
  const [lastOrder, setLastOrder] = useState(null);

  useFocusTrap(isOpen, drawerRef, onClose);

  useEffect(() => {
    if (isOpen && step !== 'checkout') {
      setCustomerName(profile.fullName);
      setCustomerPhone(profile.phone);
    }
  }, [isOpen, profile.fullName, profile.phone, step]);

  useEffect(() => {
    if (!isOpen) {
      const t = window.setTimeout(() => {
        if (step === 'success') setStep('cart');
        setErrors({});
        setPromoError(null);
      }, 260);
      return () => window.clearTimeout(t);
    }

    document.body.classList.add('drawer-open');
    return () => {
      document.body.classList.remove('drawer-open');
    };
  }, [isOpen, step]);

  useEffect(() => {
    if (cart.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [cart.length, step]);

  const enrichedLines = enrichCartLines(cart);
  const totals = calculateCartTotals(enrichedLines, {
    ownCup,
    promoCode: appliedPromoCode,
    useBonuses,
    availableBonuses
  });
  const upsell = getCalmUpsellSuggestion(enrichedLines);
  const afterEcoAmount = Math.max(0, totals.subtotal - totals.ownCupDiscount);
  const inactivePromoNotice =
    appliedPromoCode && !totals.appliedPromo
      ? validatePromoCode(appliedPromoCode, afterEcoAmount).error
      : null;

  const handleApplyPromo = () => {
    const check = validatePromoCode(promoInput, afterEcoAmount);
    if (!check.valid) {
      setPromoError(check.error);
      setAppliedPromoCode(null);
      return;
    }
    setPromoError(null);
    setAppliedPromoCode(check.promo.code);
    setPromoInput('');
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const trimmedName = customerName.trim();
    if (trimmedName.length < 2) {
      nextErrors.name = 'Укажите имя (минимум 2 символа).';
    }
    if (!isValidRuPhone(customerPhone)) {
      nextErrors.phone = 'Введите российский номер в формате +7 (999) 000-00-00.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || enrichedLines.length === 0) return;

    const created = onSubmitOrder({
      customerName: trimmedName,
      customerPhone: customerPhone.trim(),
      comment: comment.trim().slice(0, 180),
      ownCup: ownCup && totals.drinkCount > 0,
      promoCode: appliedPromoCode,
      useBonuses
    });

    if (created) {
      setLastOrder(created);
      setComment('');
      setOwnCup(false);
      setUseBonuses(false);
      setAppliedPromoCode(null);
      setPromoError(null);
      setStep('success');
    }
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={drawerRef}
        tabIndex={-1}
        className={`cart-drawer ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Корзина заказа"
        aria-hidden={!isOpen}
      >
        <div className="drawer-head">
          <h2 className="drawer-title">
            {step === 'cart' && 'Ваш заказ'}
            {step === 'checkout' && 'Оформление'}
            {step === 'success' && 'Заказ принят'}
          </h2>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Закрыть корзину"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-notice">
          <Coffee size={15} strokeWidth={1.8} />
          <span>Только на вынос · оплата при получении (демо)</span>
        </div>

        <div className="drawer-body">
          {step === 'success' && lastOrder ? (
            <div className="checkout-success">
              <div className="success-icon-circle">
                <Check size={26} strokeWidth={2.2} />
              </div>
              <h3 className="display-title" style={{ fontSize: '2rem' }}>
                Заказ {lastOrder.id} в работе
              </h3>
              <p className="muted-text" style={{ fontSize: '0.94rem', lineHeight: 1.6 }}>
                Заказ сохранён в личном кабинете (демо-заглушка). Когда статус сменится на «Готов к
                выдаче», появится ненавязчивое уведомление.
              </p>
              {lastOrder.bonusEarned > 0 && (
                <span className="demo-badge">Начислится +{lastOrder.bonusEarned} ₽ бонусов</span>
              )}
              <div className="drawer-actions-stack" style={{ width: '100%', paddingTop: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => {
                    onClose();
                    onGoToAccount();
                  }}
                >
                  Открыть личный кабинет
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-block"
                  onClick={() => {
                    setStep('cart');
                    onClose();
                  }}
                >
                  Вернуться к сайту
                </button>
              </div>
            </div>
          ) : enrichedLines.length === 0 ? (
            <div className="empty-state" style={{ marginTop: '1.5rem' }}>
              <ShoppingBag size={28} strokeWidth={1.5} color="var(--muted)" />
              <p style={{ fontWeight: 600 }}>Корзина пока пуста</p>
              <p className="muted-text" style={{ fontSize: '0.88rem' }}>
                Добавьте напитки, десерты или абонемент из меню «Голландии».
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  onClose();
                  onGoToMenu();
                }}
              >
                Перейти в меню
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              {enrichedLines.map((line) => (
                <div key={line.key} className="cart-item">
                  <div className="cart-item-img">
                    {line.product.kind === 'pass' ? (
                      line.product.cupsIncluded > 0 ? <Ticket size={24} /> : <Gift size={24} />
                    ) : (
                      <SmartImage
                        src={line.product.image}
                        alt={line.product.imageAlt}
                        fallbackLabel={line.product.name}
                        width={136}
                        height={136}
                      />
                    )}
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <span className="cart-item-name">{line.product.name}</span>
                      <button
                        type="button"
                        className="cart-item-remove"
                        aria-label={`Удалить ${line.product.name}`}
                        onClick={() => onRemoveItem(line.key)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="option-pills-stack">
                      {line.product.hasMilkOption && (
                        <div className="milk-pills" role="group" aria-label="Выбор молока">
                          {MILK_OPTIONS.map((milk) => (
                            <button
                              key={milk.id}
                              type="button"
                              className={`milk-pill ${line.milkId === milk.id ? 'is-active' : ''}`}
                              onClick={() => onUpdateOptions(line.key, { milkId: milk.id })}
                            >
                              {milk.label}
                              {milk.extraPrice > 0 ? ` +${milk.extraPrice} ₽` : ''}
                            </button>
                          ))}
                        </div>
                      )}

                      {Array.isArray(line.product.sizeOptions) && (
                        <div className="milk-pills" role="group" aria-label="Выбор объёма">
                          {line.product.sizeOptions.map((size) => (
                            <button
                              key={size.id}
                              type="button"
                              className={`milk-pill ${line.sizeId === size.id ? 'is-active' : ''}`}
                              onClick={() => onUpdateOptions(line.key, { sizeId: size.id })}
                            >
                              {size.label}
                              {size.extraPrice > 0 ? ` +${size.extraPrice} ₽` : ''}
                            </button>
                          ))}
                        </div>
                      )}

                      {Array.isArray(line.product.tempOptions) && (
                        <div className="milk-pills" role="group" aria-label="Температура напитка">
                          {TEMP_OPTIONS.map((temp) => (
                            <button
                              key={temp.id}
                              type="button"
                              className={`milk-pill ${line.tempId === temp.id ? 'is-active' : ''}`}
                              onClick={() => onUpdateOptions(line.key, { tempId: temp.id })}
                            >
                              {temp.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="cart-item-bottom">
                      <div className="mini-stepper">
                        <button
                          type="button"
                          aria-label="Уменьшить количество"
                          onClick={() => onUpdateQty(line.key, line.qty - 1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{line.qty}</span>
                        <button
                          type="button"
                          aria-label="Увеличить количество"
                          onClick={() => onUpdateQty(line.key, line.qty + 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="cart-item-sum">{formatPrice(line.lineSum)}</span>
                    </div>
                  </div>
                </div>
              ))}

              {upsell && upsell.item && (
                <div className="upsell-bar">
                  <span className="upsell-text">
                    {upsell.lead} <strong>{upsell.item.name}</strong>
                  </span>
                  <button
                    type="button"
                    className="btn btn-subtle btn-sm"
                    onClick={() => onAdd(upsell.item.id)}
                  >
                    + {formatPrice(upsell.item.price)}
                  </button>
                </div>
              )}

              <div className="cart-perks">
                {totals.drinkCount > 0 && (
                  <div className="perk-row">
                    <div>
                      <strong style={{ fontSize: '0.84rem' }}>В свой стакан</strong>
                      <span className="perk-sub">
                        −{OWN_CUP_DISCOUNT} ₽ за каждый напиток ({totals.drinkCount} шт.)
                      </span>
                    </div>
                    <label className="toggle-switch" aria-label="Налить в свой стакан">
                      <input
                        type="checkbox"
                        checked={ownCup}
                        onChange={(e) => setOwnCup(e.target.checked)}
                      />
                      <span className="toggle-track" aria-hidden="true" />
                    </label>
                  </div>
                )}

                {totals.appliedPromo ? (
                  <div className="promo-applied">
                    <span>
                      Промокод {totals.appliedPromo.code}: {totals.appliedPromo.label}
                    </span>
                    <button
                      type="button"
                      aria-label="Убрать промокод"
                      onClick={() => setAppliedPromoCode(null)}
                    >
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="promo-row">
                      <input
                        type="text"
                        className="promo-input"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          if (promoError) setPromoError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleApplyPromo();
                          }
                        }}
                        placeholder="Промокод (GOLLANDIYA10 / UTRO)"
                        aria-label="Промокод"
                      />
                      <button
                        type="button"
                        className="btn btn-subtle btn-sm"
                        onClick={handleApplyPromo}
                      >
                        Применить
                      </button>
                    </div>
                    {(promoError || inactivePromoNotice) && (
                      <span className="field-error" style={{ display: 'block', marginTop: '0.3rem' }}>
                        {promoError || inactivePromoNotice}
                      </span>
                    )}
                  </div>
                )}

                {availableBonuses > 0 && (
                  <div className="perk-row">
                    <div>
                      <strong style={{ fontSize: '0.84rem' }}>Списать бонусы</strong>
                      <span className="perk-sub">
                        Доступно {availableBonuses} ₽ (до 50% заказа: {totals.maxBonusSpend} ₽)
                      </span>
                    </div>
                    <label className="toggle-switch" aria-label="Списать бонусы">
                      <input
                        type="checkbox"
                        checked={useBonuses && totals.maxBonusSpend > 0}
                        disabled={totals.maxBonusSpend === 0}
                        onChange={(e) => setUseBonuses(e.target.checked)}
                      />
                      <span className="toggle-track" aria-hidden="true" />
                    </label>
                  </div>
                )}
              </div>
            </>
          ) : (
            <form
              id="gollandiya-checkout-form"
              className="checkout-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
            >
              <div className="field-group">
                <label className="field-label" htmlFor="order-name">
                  Имя для выдачи
                </label>
                <input
                  id="order-name"
                  type="text"
                  maxLength={60}
                  className={`field-input ${errors.name ? 'is-error' : ''}`}
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Например, Алина"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="order-phone">
                  Телефон
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  inputMode="tel"
                  className={`field-input ${errors.phone ? 'is-error' : ''}`}
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(formatPhoneInput(e.target.value));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+7 (999) 000-00-00"
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="order-comment">
                  Комментарий бариста (необязательно)
                </label>
                <textarea
                  id="order-comment"
                  rows={3}
                  maxLength={180}
                  className="field-textarea"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Без сахара, корицу сверху, крышку отдельно"
                />
              </div>

              <p className="muted-text" style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                Режим тестового лендинга: реальное списание не происходит, заказ сохраняется только
                в этом браузере.
              </p>
            </form>
          )}
        </div>

        {step !== 'success' && enrichedLines.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-lines">
              {(totals.ownCupDiscount > 0 || totals.promoDiscount > 0 || totals.bonusSpent > 0) && (
                <div className="summary-row muted-text">
                  <span>Подытог</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
              )}
              {totals.ownCupDiscount > 0 && (
                <div className="summary-row summary-discount">
                  <span>Свой стакан</span>
                  <span>−{formatPrice(totals.ownCupDiscount)}</span>
                </div>
              )}
              {totals.promoDiscount > 0 && totals.appliedPromo && (
                <div className="summary-row summary-discount">
                  <span>Промокод {totals.appliedPromo.code}</span>
                  <span>−{formatPrice(totals.promoDiscount)}</span>
                </div>
              )}
              {totals.bonusSpent > 0 && (
                <div className="summary-row summary-discount">
                  <span>Бонусы</span>
                  <span>−{formatPrice(totals.bonusSpent)}</span>
                </div>
              )}
              <div className="summary-row">
                <span className="muted-text">
                  Позиций: {totals.totalCount}
                  {totals.bonusEarned > 0 ? ` · +${totals.bonusEarned} ₽ бонусами` : ''}
                </span>
                <span className="summary-total">{formatPrice(totals.total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <div className="drawer-actions-stack">
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => setStep('checkout')}
                >
                  Оформить на вынос
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={onClearCart}
                >
                  Очистить корзину
                </button>
              </div>
            ) : (
              <div className="drawer-actions-stack">
                <button
                  type="submit"
                  form="gollandiya-checkout-form"
                  className="btn btn-primary btn-block"
                >
                  Подтвердить заказ · {formatPrice(totals.total)}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setStep('cart')}
                >
                  Назад к корзине
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
