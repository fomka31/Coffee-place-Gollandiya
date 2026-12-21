import { BRAND } from '../data/brand.js';

const rubFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
});

const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit'
});

export function formatPrice(amount) {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return rubFormatter.format(safe);
}

export function formatOrderDate(timestamp) {
  if (!Number.isFinite(timestamp)) return '—';
  return dateTimeFormatter.format(new Date(timestamp));
}

export function generateOrderId(existingOrders) {
  let maxNum = 1001;
  for (const order of existingOrders) {
    const match = /^GL-(\d+)$/.exec(String(order.id || ''));
    if (match) {
      maxNum = Math.max(maxNum, Number(match[1]));
    }
  }
  return `GL-${maxNum + 1}`;
}

export function formatPhoneInput(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  let normalized = digits;
  if (normalized.startsWith('8')) {
    normalized = '7' + normalized.slice(1);
  }
  if (!normalized.startsWith('7')) {
    normalized = '7' + normalized;
  }
  const body = normalized.slice(1, 11);
  let out = '+7';
  if (body.length > 0) out += ` (${body.slice(0, 3)}`;
  if (body.length >= 3) out += ')';
  if (body.length > 3) out += ` ${body.slice(3, 6)}`;
  if (body.length > 6) out += `-${body.slice(6, 8)}`;
  if (body.length > 8) out += `-${body.slice(8, 10)}`;
  return out;
}

export function isValidRuPhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'));
}

export function getShopOpenStatus(date = new Date()) {
  const hour = date.getHours();
  const minute = date.getMinutes();
  const currentMinutes = hour * 60 + minute;
  const openMinutes = BRAND.openHour * 60;
  const closeMinutes = BRAND.closeHour * 60;
  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  const pad = (n) => String(n).padStart(2, '0');
  return {
    isOpen,
    label: isOpen ? 'Открыто сейчас' : 'Сейчас закрыто',
    detail: isOpen
      ? `до ${pad(BRAND.closeHour)}:00`
      : `откроемся в ${pad(BRAND.openHour)}:00`
  };
}

export function getResolvedTheme(themeMode, date = new Date()) {
  if (themeMode === 'day' || themeMode === 'evening') return themeMode;
  const hour = date.getHours();
  return hour >= 19 || hour < 7 ? 'evening' : 'day';
}
