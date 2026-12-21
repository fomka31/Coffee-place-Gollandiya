import { useEffect, useState } from 'react';

const PREPARING_AFTER_MS = 6000;
const READY_AFTER_MS = 18000;

export function getEffectiveOrderStatus(order, nowMs) {
  if (!order) return 'accepted';
  if (order.manualStage === 'ready') return 'ready';
  const elapsed = Math.max(0, nowMs - order.createdAt + (order.statusOffsetMs || 0));
  if (elapsed >= READY_AFTER_MS) return 'ready';
  if (order.manualStage === 'preparing' || elapsed >= PREPARING_AFTER_MS) return 'preparing';
  return 'accepted';
}

export function getNextDemoStage(currentStatus) {
  if (currentStatus === 'accepted') return { stage: 'preparing', minElapsedMs: PREPARING_AFTER_MS };
  if (currentStatus === 'preparing') return { stage: 'ready', minElapsedMs: READY_AFTER_MS };
  return null;
}

export function useOrderClock(orders) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  const hasActiveOrder = orders.some(
    (order) => getEffectiveOrderStatus(order, nowMs) !== 'ready'
  );

  useEffect(() => {
    if (!hasActiveOrder) return undefined;
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasActiveOrder]);

  return nowMs;
}
