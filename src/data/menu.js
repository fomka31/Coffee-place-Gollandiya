export const MILK_OPTIONS = [
  { id: 'regular', label: 'Обычное', extraPrice: 0 },
  { id: 'oat', label: 'Овсяное', extraPrice: 50 },
  { id: 'almond', label: 'Миндальное', extraPrice: 60 }
];

export const MILK_OPTIONS_BY_ID = Object.fromEntries(
  MILK_OPTIONS.map((option) => [option.id, option])
);

export const STANDARD_SIZES = [
  { id: 'm', label: '250 мл', extraPrice: 0 },
  { id: 'l', label: '350 мл', extraPrice: 50 }
];

export const FLAT_WHITE_SIZES = [
  { id: 'm', label: '200 мл', extraPrice: 0 },
  { id: 'l', label: '300 мл', extraPrice: 50 }
];

export const LARGE_SIZES = [
  { id: 'm', label: '300 мл', extraPrice: 0 },
  { id: 'l', label: '400 мл', extraPrice: 50 }
];

export const TEMP_OPTIONS = [
  { id: 'hot', label: 'Горячий' },
  { id: 'iced', label: 'Со льдом' }
];

export const OWN_CUP_DISCOUNT = 15;

export const PROMO_CODES = {
  GOLLANDIYA10: {
    code: 'GOLLANDIYA10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    label: '−10% на заказ'
  },
  UTRO: {
    code: 'UTRO',
    type: 'fixed',
    value: 50,
    minSubtotal: 400,
    label: '−50 ₽ от 400 ₽'
  }
};

export const CATEGORIES = [
  { id: 'all', label: 'Все' },
  { id: 'coffee', label: 'Кофе' },
  { id: 'non-coffee', label: 'Не кофе' },
  { id: 'desserts', label: 'Десерты' }
];

export const MENU_ITEMS = [
  {
    id: 'espresso',
    kind: 'menu',
    isDrink: true,
    category: 'coffee',
    name: 'Эспрессо',
    price: 210,
    volume: '60 мл',
    calories: 5,
    roast: 'Средняя обжарка',
    seasonal: false,
    caffeineFree: false,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: true,
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    shortMeta: 'Средняя обжарка · 60 мл · 5 ккал',
    description: 'Плотный двойной шот на сезонной смеси с нотами тёмного какао и жареного фундука.',
    ingredients: 'Свежемолотый зерновой кофе (арабика: Бразилия и Эфиопия), фильтрованная вода.',
    allergens: 'Не содержит основных аллергенов.',
    dietNote: 'Без молока, сахара и глютена.',
    image:
      'https://images.pexels.com/photos/33074053/pexels-photo-33074053.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Керамические чашки с эспрессо на минималистичной нейтральной поверхности'
  },
  {
    id: 'filter-coffee',
    kind: 'menu',
    isDrink: true,
    category: 'coffee',
    name: 'Фильтр-кофе',
    price: 240,
    volume: '250 мл',
    calories: 5,
    roast: 'Светлая обжарка',
    seasonal: false,
    caffeineFree: false,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: true,
    hasMilkOption: false,
    sizeOptions: STANDARD_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Светлая обжарка · 250 / 350 мл · 5 ккал',
    description: 'Чистый и мягкий чёрный кофе с лёгкой сладостью печёного яблока и оттенком чёрного чая.',
    ingredients: 'Арабика мытой обработки (Эфиопия), фильтрованная вода.',
    allergens: 'Не содержит основных аллергенов.',
    dietNote: 'Подходит для веганов; можно выбрать объём и лёд в корзине.',
    image:
      'https://images.pexels.com/photos/29498507/pexels-photo-29498507.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Приготовление фильтр-кофе через бумажный фильтр на деревянном столе'
  },
  {
    id: 'cappuccino',
    kind: 'menu',
    isDrink: true,
    category: 'coffee',
    name: 'Капучино',
    price: 290,
    volume: '250 мл',
    calories: 135,
    roast: 'Средняя обжарка',
    seasonal: false,
    caffeineFree: false,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: true,
    sizeOptions: STANDARD_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Средняя обжарка · 250 / 350 мл · 135 ккал',
    description: 'Сбалансированный эспрессо с тёплым молоком и гладкой бархатной пеной.',
    ingredients: 'Двойной эспрессо (арабика), цельное пастеризованное молоко 3,2%. По желанию — овсяное или миндальное.',
    allergens: 'Молоко (или овёс / миндаль при замене).',
    dietNote: 'В корзине доступны растительное молоко, объём и лёд.',
    image:
      'https://images.pexels.com/photos/2858188/pexels-photo-2858188.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Капучино с мягким рисунком в бежевой керамической чашке'
  },
  {
    id: 'flat-white',
    kind: 'menu',
    isDrink: true,
    category: 'coffee',
    name: 'Флэт уайт',
    price: 310,
    volume: '200 мл',
    calories: 115,
    roast: 'Средняя обжарка',
    seasonal: false,
    caffeineFree: false,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: true,
    sizeOptions: FLAT_WHITE_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Средняя обжарка · 200 / 300 мл · 115 ккал',
    description: 'Более яркий кофейный характер: двойной ристретто и тонкий слой глянцевого молока.',
    ingredients: 'Двойной ристретто (арабика), пастеризованное молоко 3,2% (возможна замена на растительное).',
    allergens: 'Молоко (или овёс / миндаль при замене).',
    dietNote: 'Есть овсяное (+50 ₽), миндальное (+60 ₽) и вариант со льдом.',
    image:
      'https://images.pexels.com/photos/30777667/pexels-photo-30777667.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Флэт уайт с кремовой пеной в белой керамической чашке, вид сверху'
  },
  {
    id: 'spiced-pear-raf',
    kind: 'menu',
    isDrink: true,
    category: 'coffee',
    name: 'Раф «Пряная груша и корица»',
    price: 360,
    volume: '300 мл',
    calories: 245,
    roast: 'Средняя обжарка',
    seasonal: true,
    caffeineFree: false,
    veganFriendly: false,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: false,
    sizeOptions: LARGE_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Сезон · 300 / 400 мл · 245 ккал',
    description: 'Сливочный раф с домашней грушевой карамелью, цейлонской корицей и мягким ароматом ванили.',
    ingredients: 'Эспрессо, сливки 10%, пюре спелой груши, тростниковый сахар, цейлонская корица, натуральная ваниль.',
    allergens: 'Молочный белок и лактоза.',
    dietNote: 'Готовится на сливках; можно выбрать объём и лёд в корзине.',
    image:
      'https://images.pexels.com/photos/5419238/pexels-photo-5419238.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Тёплый пряный кофейный напиток с палочкой корицы на деревянной поверхности'
  },
  {
    id: 'matcha-latte',
    kind: 'menu',
    isDrink: true,
    category: 'non-coffee',
    name: 'Матча-латте',
    price: 340,
    volume: '250 мл',
    calories: 140,
    roast: null,
    seasonal: false,
    caffeineFree: false,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: true,
    sizeOptions: STANDARD_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Зелёный чай · 250 / 350 мл · 140 ккал',
    description: 'Церемониальная матча из Удзи, взбитая до нежной текстуры с тёплым молоком.',
    ingredients: 'Порошок зелёного чая матча (Япония), фильтрованная вода, молоко 3,2% (или растительное).',
    allergens: 'Молоко (или овёс / миндаль при замене).',
    dietNote: 'Без добавленного сахара. Есть растительное молоко и версия со льдом.',
    image:
      'https://images.pexels.com/photos/14430999/pexels-photo-14430999.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Матча-латте в керамической чашке на деревянном столе'
  },
  {
    id: 'belgian-cocoa',
    kind: 'menu',
    isDrink: true,
    category: 'non-coffee',
    name: 'Бельгийский какао',
    price: 320,
    volume: '250 мл',
    calories: 210,
    roast: null,
    seasonal: false,
    caffeineFree: true,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: true,
    sizeOptions: STANDARD_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Без кофеина · 250 / 350 мл · 210 ккал',
    description: 'Густой горячий шоколад из тёмного какао 70% с лёгкой щепоткой морской соли.',
    ingredients: 'Тёмный шоколад 70% (какао-масса, какао-масло, тростниковый сахар), молоко 3,2%, морская соль.',
    allergens: 'Молоко (при выборе обычного), возможны следы соевого лецитина.',
    dietNote: 'Доступно на овсяном и миндальном молоке.',
    image:
      'https://images.pexels.com/photos/10934444/pexels-photo-10934444.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Белая керамическая чашка с густым горячим какао крупным планом'
  },
  {
    id: 'masala-chai',
    kind: 'menu',
    isDrink: true,
    category: 'non-coffee',
    name: 'Пряный чай латте',
    price: 330,
    volume: '300 мл',
    calories: 165,
    roast: null,
    seasonal: false,
    caffeineFree: false,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: true,
    sizeOptions: LARGE_SIZES,
    tempOptions: TEMP_OPTIONS,
    shortMeta: 'Пряности · 300 / 400 мл · 165 ккал',
    description: 'Чёрный листовой чай с бадьяном, кардамоном, свежим имбирём и мягкой молочной пеной.',
    ingredients: 'Чёрный чай Ассам, молоко 3,2%, корица, зелёный кардамон, имбирь, бадьян, гвоздика, мёд или сироп агавы.',
    allergens: 'Молоко (при выборе обычного), мёд.',
    dietNote: 'По запросу готовим без мёда и на растительном молоке.',
    image:
      'https://images.pexels.com/photos/5947062/pexels-photo-5947062.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Керамическая чашка пряного чая масала с корицей и бадьяном на льняной ткани'
  },
  {
    id: 'citrus-honey-tea',
    kind: 'menu',
    isDrink: true,
    category: 'non-coffee',
    name: 'Лимонно-медовый чай с корицей',
    price: 290,
    volume: '300 мл',
    calories: 85,
    roast: null,
    seasonal: true,
    caffeineFree: true,
    veganFriendly: false,
    glutenFree: true,
    lactoseFree: true,
    hasMilkOption: false,
    sizeOptions: LARGE_SIZES,
    tempOptions: null,
    shortMeta: 'Сезон · 300 / 400 мл · 85 ккал',
    description: 'Согревающий травяной настой со свежим лимоном, цветочным мёдом и палочкой корицы.',
    ingredients: 'Фильтрованная вода, свежий сок и ломтики лимона, цветочный мёд, корень имбиря, палочка корицы.',
    allergens: 'Мёд, цитрусовые.',
    dietNote: 'Без кофеина, лактозы и глютена.',
    image:
      'https://images.pexels.com/photos/35153748/pexels-photo-35153748.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Тёплая керамическая кружка лимонного чая с корицей на деревянном столе'
  },
  {
    id: 'golden-milk',
    kind: 'menu',
    isDrink: true,
    category: 'non-coffee',
    name: 'Золотое молоко',
    price: 330,
    volume: '250 мл',
    calories: 145,
    roast: null,
    seasonal: false,
    caffeineFree: true,
    veganFriendly: true,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: true,
    sizeOptions: STANDARD_SIZES,
    tempOptions: null,
    shortMeta: 'Без кофеина · 250 / 350 мл · 145 ккал',
    description: 'Мягкий куркума-латте со щепоткой чёрного перца, имбирём и тёплой коричной нотой.',
    ingredients: 'Молоко 3,2% (или растительное), органическая куркума, сушёный имбирь, корица, щепотка чёрного перца, тростниковый сахар.',
    allergens: 'Молоко (при выборе обычного).',
    dietNote: 'Без кофеина. Особенно мягкий на овсяном молоке.',
    image:
      'https://images.pexels.com/photos/38958695/pexels-photo-38958695.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Стакан золотого молока с куркумой и пряностями на светлом фоне'
  },
  {
    id: 'classic-croissant',
    kind: 'menu',
    isDrink: false,
    category: 'desserts',
    name: 'Классический круассан',
    price: 220,
    volume: '75 г',
    calories: 310,
    roast: null,
    seasonal: false,
    caffeineFree: true,
    veganFriendly: false,
    glutenFree: false,
    lactoseFree: false,
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    shortMeta: 'Выпечка · 75 г · 310 ккал',
    description: 'Тонкая хрустящая корочка и воздушный слоёный мякиш на сливочном масле 82,5%.',
    ingredients: 'Пшеничная мука в/с, сливочное масло 82,5%, молоко, вода, сахар, морская соль, дрожжи.',
    allergens: 'Глютен, молоко.',
    dietNote: 'Упаковываем в крафт-пакет на вынос.',
    image:
      'https://images.pexels.com/photos/17366230/pexels-photo-17366230.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Свежий сливочный круассан на тарелке, вид сверху'
  },
  {
    id: 'cardamom-bun',
    kind: 'menu',
    isDrink: false,
    category: 'desserts',
    name: 'Булочка с кардамоном',
    price: 260,
    volume: '95 г',
    calories: 335,
    roast: null,
    seasonal: true,
    caffeineFree: true,
    veganFriendly: false,
    glutenFree: false,
    lactoseFree: false,
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    shortMeta: 'Сезон · 95 г · 335 ккал',
    description: 'Тёплый узелок из мягкого сдобного теста со свежемолотым зелёным кардамоном и коричневым сахаром.',
    ingredients: 'Пшеничная мука, сливочное масло, молоко, яйцо, тростниковый сахар, свежемолотый кардамон, соль.',
    allergens: 'Глютен, молоко, яйца.',
    dietNote: 'Сезонная выпечка малыми партиями.',
    image:
      'https://images.pexels.com/photos/16065405/pexels-photo-16065405.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Ароматная булочка со специями на светлой керамической тарелке'
  },
  {
    id: 'basque-cheesecake',
    kind: 'menu',
    isDrink: false,
    category: 'desserts',
    name: 'Баскский чизкейк',
    price: 380,
    volume: '130 г',
    calories: 410,
    roast: null,
    seasonal: false,
    caffeineFree: true,
    veganFriendly: false,
    glutenFree: true,
    lactoseFree: false,
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    shortMeta: 'Десерт · 130 г · 410 ккал',
    description: 'Обожжённая карамельная корочка и мягкая кремовая середина без песочного коржа.',
    ingredients: 'Творожный сыр, сливки 33%, яйца, сахар, кукурузный крахмал, натуральная ваниль.',
    allergens: 'Молоко, яйца.',
    dietNote: 'Рецептура без пшеничной муки.',
    image:
      'https://images.pexels.com/photos/6205869/pexels-photo-6205869.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Ломтик баскского чизкейка с кремовой текстурой на светлой тарелке'
  },
  {
    id: 'salted-brownie',
    kind: 'menu',
    isDrink: false,
    category: 'desserts',
    name: 'Брауни с морской солью',
    price: 310,
    volume: '100 г',
    calories: 390,
    roast: null,
    seasonal: false,
    caffeineFree: true,
    veganFriendly: false,
    glutenFree: false,
    lactoseFree: false,
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    shortMeta: 'Шоколад · 100 г · 390 ккал',
    description: 'Плотный влажный десерт на тёмном шоколаде с лёгким контрастом хлопьев морской соли.',
    ingredients: 'Тёмный шоколад 70%, сливочное масло, яйца, тростниковый сахар, пшеничная мука, какао-порошок, морская соль.',
    allergens: 'Глютен, молоко, яйца.',
    dietNote: 'Удобно взять к фильтру или эспрессо.',
    image:
      'https://images.pexels.com/photos/38028992/pexels-photo-38028992.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Кусочек шоколадного брауни на минималистичной керамической тарелке'
  },
  {
    id: 'apple-cinnamon-pie',
    kind: 'menu',
    isDrink: false,
    category: 'desserts',
    name: 'Яблочный пирог с корицей',
    price: 340,
    volume: '125 г',
    calories: 320,
    roast: null,
    seasonal: true,
    caffeineFree: true,
    veganFriendly: false,
    glutenFree: false,
    lactoseFree: false,
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    shortMeta: 'Сезон · 125 г · 320 ккал',
    description: 'Рассыпчатое песочное тесто с томлёными зелёными яблоками, корицей и тонкой сахарной пудрой.',
    ingredients: 'Зелёные яблоки, пшеничная мука, сливочное масло, тростниковый сахар, корица, лимонный сок, яйцо.',
    allergens: 'Глютен, молоко, яйца.',
    dietNote: 'Сезонный десерт этой зимы.',
    image:
      'https://images.pexels.com/photos/3065592/pexels-photo-3065592.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Домашний яблочный пирог на тарелке в тёплых приглушённых тонах'
  }
];

// Separate from the 15 menu positions so menu counts remain 5 + 5 + 5 = 15
export const PASSES = [
  {
    id: 'pass-5',
    kind: 'pass',
    isDrink: false,
    name: 'Абонемент на 5 кофе',
    price: 1350,
    badge: '270 ₽ / стакан',
    description: 'Пять классических напитков с собой (капучино, флэт уайт или фильтр-кофе) без ограничения по дням.',
    detail: 'Действует на базовый объём (демо-абонемент сохраняется в личном кабинете).',
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    cupsIncluded: 5
  },
  {
    id: 'pass-10',
    kind: 'pass',
    isDrink: false,
    name: 'Абонемент на 10 кофе',
    price: 2550,
    badge: '255 ₽ / стакан',
    description: 'Утренний запас на десять визитов с экономией около 12% к базовой цене капучино.',
    detail: 'Можно забирать разные напитки с собой по одному или несколько за раз.',
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    cupsIncluded: 10
  },
  {
    id: 'gift-1500',
    kind: 'pass',
    isDrink: false,
    name: 'Сертификат «На утро»',
    price: 1500,
    badge: 'Подарок',
    description: 'Электронная карта на любые напитки и десерты из меню «Голландии» в формате takeaway.',
    detail: 'В тестовом режиме появляется в разделе абонементов личного кабинета.',
    hasMilkOption: false,
    sizeOptions: null,
    tempOptions: null,
    cupsIncluded: 0
  }
];

export const MENU_BY_ID = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.id, item])
);

export const PASSES_BY_ID = Object.fromEntries(
  PASSES.map((pass) => [pass.id, pass])
);

export const ALL_PRODUCTS_BY_ID = {
  ...MENU_BY_ID,
  ...PASSES_BY_ID
};

export const SEASONAL_ITEMS = MENU_ITEMS.filter((item) => item.seasonal);
