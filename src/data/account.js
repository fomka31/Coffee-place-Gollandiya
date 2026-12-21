export const DEFAULT_PROFILE = {
  fullName: 'Алина Соколова',
  phone: '+7 (999) 000-42-18',
  preferredMilk: 'oat',
  tier: 'Постоянный гость',
  baseBonuses: 120,
  soundEnabled: true
};

export function getInitials(fullName) {
  const parts = String(fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'Г';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export const ORDER_STAGES = [
  { id: 'accepted', label: 'Принят', badgeClass: 'status-accepted' },
  { id: 'preparing', label: 'Готовится', badgeClass: 'status-preparing' },
  { id: 'ready', label: 'Готов к выдаче', badgeClass: 'status-ready' }
];

export const ORDER_STAGE_INDEX = Object.fromEntries(
  ORDER_STAGES.map((stage, idx) => [stage.id, idx])
);

export function createSeedOrders() {
  const createdAt = Date.now() - 1000 * 60 * 60 * 26;
  return [
    {
      id: 'GL-1001',
      createdAt,
      statusOffsetMs: 1000 * 60 * 5,
      manualStage: 'ready',
      isDemoSeed: true,
      customerName: 'Алина Соколова',
      customerPhone: '+7 (999) 000-42-18',
      comment: 'Крышку отдельно, пожалуйста',
      ownCup: false,
      ownCupDiscount: 0,
      promoCode: null,
      promoDiscount: 0,
      bonusSpent: 0,
      bonusEarned: 30,
      subtotal: 600,
      items: [
        {
          id: 'cappuccino',
          kind: 'menu',
          name: 'Капучино',
          milkId: 'oat',
          milkLabel: 'Овсяное',
          sizeId: 'm',
          sizeLabel: '250 мл',
          tempId: 'hot',
          tempLabel: 'Горячий',
          qty: 1,
          unitPrice: 340
        },
        {
          id: 'cardamom-bun',
          kind: 'menu',
          name: 'Булочка с кардамоном',
          milkId: null,
          milkLabel: null,
          sizeId: null,
          sizeLabel: null,
          tempId: null,
          tempLabel: null,
          qty: 1,
          unitPrice: 260
        }
      ],
      total: 600
    }
  ];
}
