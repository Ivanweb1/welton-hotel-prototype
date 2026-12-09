/* Данные всех 10 категорий номеров (RU / EN) для динамической карточки room.html?cat=<slug> */
(function () {
  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var params = new URLSearchParams(window.location.search);
  var slug = (params.get('cat') || 'family-suite').toLowerCase();

  var ICO = {
    wifi: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/></svg>',
    ac: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/></svg>',
    panel: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h4"/></svg>',
    tv: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20h8M12 17v3"/></svg>',
    kitchen: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M8 7h.01M11 7h.01M9 14h6"/></svg>',
    fridge: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 10h14M9 6.5v1M9 13v3"/></svg>',
    kettle: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5zM16 11h2a2 2 0 0 1 0 4h-2M8 6v2M12 6v2"/></svg>',
    safe: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
    desk: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18M5 10v9M19 10v9M8 10V6h8v4"/></svg>',
    bath: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z"/><path d="M6 12V6a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2"/><path d="M7 19v2M17 19v2"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM5 17l.9 2.1L8 20l-2.1.9L5 23l-.9-2.1L2 20l2.1-.9z"/></svg>',
    iron: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16l-2-7H9a5 5 0 0 0-5 5v2zM9 10V7h7"/></svg>',
    bed: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M3 18v2M21 18v2"/></svg>',
    terrace: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
  };

  var ROOMS = {
    'smart': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Смарт',
        short: 'Компактный номер с продуманной эргономикой: всё необходимое под рукой, ничего лишнего.',
        area: 'от 00 м²',
        guests: 'до 2 гостей',
        zoneLabel: 'Кровать',
        zone: '1 двуспальная',
        badges: ['Для 1–2 гостей', 'Эргономичный'],
        text: [
          'Компактный номер с продуманной эргономикой: всё необходимое под рукой, ничего лишнего. Оптимальный выбор для деловой поездки и коротких выходных в Петербурге.',
          'Спокойные оттенки, натуральные материалы, удобная двуспальная кровать и рабочая зона помогают быстро восстановиться после насыщенного дня.'
        ],
        amenities: [
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['kettle', 'Чайная станция и вода'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Двуспальная кровать 160 × 200']
        ],
        layouts: null
      },
      en: {
        name: 'Smart',
        short: 'A compact room with thoughtful ergonomics: everything you need at hand, nothing extra.',
        area: 'from 00 m²',
        guests: 'up to 2 guests',
        zoneLabel: 'Bed',
        zone: '1 double bed',
        badges: ['1–2 guests', 'Ergonomic'],
        text: [
          'A compact room with thoughtful ergonomics: everything you need at hand, nothing superfluous. Ideal for a business trip or a short weekend in St Petersburg.',
          'Calm tones, natural materials, a comfortable double bed and a tidy workspace help you recharge after a busy day.'
        ],
        amenities: [
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['kettle', 'Tea station & bottled water'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Double bed 160 × 200']
        ],
        layouts: null
      }
    },
    'standard': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Стандарт',
        short: 'Классика в современном прочтении: двуспальная или две раздельные кровати.',
        area: 'от 00 м²',
        guests: 'до 2 гостей',
        zoneLabel: 'Кровати',
        zone: '1 двуспальная или 2 раздельные',
        badges: ['1 или 2 кровати', 'Классика'],
        text: [
          'Классика в современном прочтении: лаконичный дизайн, спокойные оттенки и натуральные материалы помогают восстановиться после насыщенного дня.',
          'Доступны два варианта размещения: одна двуспальная кровать или две раздельные — укажите предпочтение при бронировании.'
        ],
        amenities: [
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['kettle', 'Чайная станция и мини-холодильник'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Кровати: 160 × 200 или две 90 × 200']
        ],
        layouts: [
          { img: '01.jpg', title: 'С двуспальной кроватью', specs: ['от 00 м²', 'двуспальная 160 × 200', 'до 2 гостей'], desc: 'Удобный вариант для одного гостя или пары с рабочей зоной у окна.' },
          { img: '03.jpg', title: 'С двумя раздельными кроватями', specs: ['от 00 м²', 'две кровати 90 × 200', 'до 2 гостей'], desc: 'Две отдельные кровати — удобно для коллег в командировке или друзей в поездке.' }
        ]
      },
      en: {
        name: 'Standard',
        short: 'Classic style with a modern touch: one double bed or two separate twin beds.',
        area: 'from 00 m²',
        guests: 'up to 2 guests',
        zoneLabel: 'Beds',
        zone: 'double or twin beds',
        badges: ['Double or twin', 'Classic'],
        text: [
          'Classic style with a modern touch: clean, understated design, calm shades and natural materials help you unwind and recharge after a busy day.',
          'Available in two layouts: one double bed or two single beds — let us know your preference when booking.'
        ],
        amenities: [
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['kettle', 'Tea station & mini-fridge'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Beds: 160 × 200 or twin 90 × 200']
        ],
        layouts: [
          { img: '01.jpg', title: 'Double bed', specs: ['from 00 m²', 'double 160 × 200', 'up to 2 guests'], desc: 'A comfortable option for a solo traveller or couple with a workspace by the window.' },
          { img: '03.jpg', title: 'Twin beds', specs: ['from 00 m²', 'two 90 × 200 beds', 'up to 2 guests'], desc: 'Two separate single beds — convenient for colleagues on a business trip or friends.' }
        ]
      }
    },
    'apartments': {
      photos: ['01.jpg', '02.jpg', '03.jpg', '04.jpg'],
      ru: {
        name: 'Апартаменты',
        short: 'Апартаменты 25 м² с кухонной зоной — домашний комфорт и свой ритм в поездке.',
        area: '25 м²',
        guests: 'до 2 гостей',
        zoneLabel: 'Формат',
        zone: 'студия с кухней',
        badges: ['С кухней', 'Надолго', '25 м²'],
        text: [
          'Апартаменты 25 м² для тех, кто и в поездке не готов отказываться от домашнего комфорта. В апартаментах есть кухонная зона со всем необходимым оборудованием — можно приготовить любимые блюда и жить в своём ритме.',
          'Доступны два варианта размещения: одна двуспальная кровать или две раздельные. При проживании от 7 ночей действуют специальные тарифы.'
        ],
        amenities: [
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Кухонная зона с варочной панелью'],
          ['fridge', 'Холодильник и СВЧ'],
          ['kettle', 'Чайник и набор посуды'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Кровати: 160 × 200 или две 90 × 200']
        ],
        layouts: [
          { img: '01.jpg', title: 'С двуспальной кроватью', specs: ['25 м²', 'двуспальная кровать', 'кухонная зона'], desc: 'Светлая студия с оборудованной кухней и обеденным столиком.' },
          { img: '03.jpg', title: 'С двумя раздельными кроватями', specs: ['25 м²', 'две односпальные', 'кухонная зона'], desc: 'Две отдельные кровати и полноценная кухонная зона для комфортной поездки.' }
        ]
      },
      en: {
        name: 'Apartments',
        short: '25 m² apartments with a kitchen area — home comfort at your own pace.',
        area: '25 m²',
        guests: 'up to 2 guests',
        zoneLabel: 'Format',
        zone: 'studio with kitchen',
        badges: ['Kitchen', 'Long-stay', '25 m²'],
        text: [
          '25 m² apartments for those who enjoy home comfort while travelling. The kitchen area comes with all the necessary equipment, so you can cook your favourite dishes and live at your own pace.',
          'Available with one double bed or two separate beds. Special long-stay rates apply from 7 nights.'
        ],
        amenities: [
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Kitchen area with hob'],
          ['fridge', 'Fridge & microwave'],
          ['kettle', 'Kettle & tableware'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Beds: 160 × 200 or twin 90 × 200']
        ],
        layouts: [
          { img: '01.jpg', title: 'Double bed', specs: ['25 m²', 'double bed', 'kitchen area'], desc: 'Bright studio with an equipped kitchen and dining table.' },
          { img: '03.jpg', title: 'Twin beds', specs: ['25 m²', 'twin beds', 'kitchen area'], desc: 'Two separate beds and a full kitchen area for an easy stay.' }
        ]
      }
    },
    'superior-apartments': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Улучшенные апартаменты',
        short: 'Просторные апартаменты 29 м² с кухней и местом для дополнительной раскладной кровати.',
        area: '29 м²',
        guests: 'до 3 гостей',
        zoneLabel: 'Формат',
        zone: 'кухня + доп. место',
        badges: ['29 м²', 'С кухней', 'Для семьи'],
        text: [
          'Просторные и комфортные апартаменты, в которых удобно жить всей семьёй. Благодаря увеличенной площади здесь можно поставить дополнительную раскладную кровать.',
          'Полноценная кухонная зона, рабочее место и продуманное хранение делают категорию отличным выбором для длительного проживания на 7, 14 или 30+ ночей.'
        ],
        amenities: [
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Кухонная зона с варочной панелью'],
          ['fridge', 'Холодильник и СВЧ'],
          ['kettle', 'Чайник и посуда'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Кровати + доп. раскладная кровать']
        ],
        layouts: null
      },
      en: {
        name: 'Superior Apartments',
        short: 'Spacious 29 m² apartments with a full kitchen and space for a rollaway bed.',
        area: '29 m²',
        guests: 'up to 3 guests',
        zoneLabel: 'Format',
        zone: 'kitchen + extra bed',
        badges: ['29 m²', 'Kitchen', 'Family'],
        text: [
          'A spacious and comfortable apartment where the whole family can live easily. Thanks to the larger 29 m² area, a rollaway bed can be added.',
          'A full kitchen area, workspace and smart storage make this category ideal for 7, 14 or 30+ night stays.'
        ],
        amenities: [
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Kitchen area with hob'],
          ['fridge', 'Fridge & microwave'],
          ['kettle', 'Kettle & tableware'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Beds + rollaway bed available']
        ],
        layouts: null
      }
    },
    'comfort-terrace': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Комфорт с террасой',
        short: 'Собственная терраса с мебелью из ротанга и спокойный интерьер в натуральных тонах.',
        area: 'от 00 м²',
        guests: 'до 2 гостей',
        zoneLabel: 'Особенность',
        zone: 'собственная терраса',
        badges: ['С террасой', 'Мебель из ротанга'],
        text: [
          'Главное в этом номере — собственная терраса с мебелью из ротанга: утренний кофе на свежем воздухе задаёт дню хороший тон. Сам номер оформлен в классическом стиле в современном прочтении.',
          'Лаконичный дизайн, спокойные оттенки и натуральные материалы помогают выдохнуть и отдохнуть после насыщенного дня. Детали интерьера и планировки внутри категории могут отличаться, а часть номеров укомплектована мини-кухней.'
        ],
        amenities: [
          ['terrace', 'Собственная терраса с мебелью из ротанга'],
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Мини-кухня — в некоторых номерах категории'],
          ['kettle', 'Чайная станция и холодильник'],
          ['safe', 'Сейф'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['bed', 'Кровати: 160 × 200 или две 90 × 200']
        ],
        layouts: null
      },
      en: {
        name: 'Comfort with Terrace',
        short: 'Private terrace with rattan furniture and a calm, understated modern interior.',
        area: 'from 00 m²',
        guests: 'up to 2 guests',
        zoneLabel: 'Highlight',
        zone: 'private terrace',
        badges: ['Terrace', 'Rattan furniture'],
        text: [
          'The main feature of this room is a private terrace with rattan furniture: morning coffee in the fresh air sets a good tone for the day. The room itself is decorated in classic style with a modern touch.',
          'Clean, understated design, calm shades and natural materials help you unwind after a busy day. Interior details and layouts may vary, and select rooms feature a kitchenette.'
        ],
        amenities: [
          ['terrace', 'Private terrace with rattan furniture'],
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Kitchenette in select rooms'],
          ['kettle', 'Tea station & fridge'],
          ['safe', 'In-room safe'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['bed', 'Beds: 160 × 200 or twin 90 × 200']
        ],
        layouts: null
      }
    },
    'premium-terrace': {
      photos: ['01.jpg', '02.jpg', '03.jpg', '04.jpg'],
      ru: {
        name: 'Премиум с террасой',
        short: 'Светлое пространство повышенной категории с просторной террасой и кухонной зоной.',
        area: 'от 00 м²',
        guests: 'до 3 гостей',
        zoneLabel: 'Особенность',
        zone: 'терраса + кухня',
        badges: ['С террасой', 'С кухней', '2 планировки'],
        text: [
          'Номер повышенной категории с просторной террасой и увеличенной площадью. Светлое пространство с кухонной зоной и двуспальной или двумя раздельными кроватями полностью готово к комфортной жизни — на пару дней или надолго.',
          'В категории всего два номера, и у каждого своя планировка: оформление и расположение зон отличаются друг от друга.'
        ],
        amenities: [
          ['terrace', 'Просторная собственная терраса'],
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Кухонная зона'],
          ['fridge', 'Холодильник и СВЧ'],
          ['kettle', 'Чайник и посуда'],
          ['safe', 'Сейф'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['bed', 'Двуспальная или две раздельные кровати']
        ],
        layouts: [
          { img: '02.jpg', title: 'Планировка 1', specs: ['от 00 м²', 'терраса', 'кухонная зона'], desc: 'Светлое пространство с выходом на просторную террасу и оборудованной кухонной зоной.' },
          { img: '03.jpg', title: 'Планировка 2', specs: ['от 00 м²', 'терраса', 'индивидуальный декор'], desc: 'Второй из двух уникальных номеров категории — с собственным расположением зон отдыха и сна.' }
        ]
      },
      en: {
        name: 'Premium with Terrace',
        short: 'Bright higher-category living space with a spacious terrace and kitchen area.',
        area: 'from 00 m²',
        guests: 'up to 3 guests',
        zoneLabel: 'Highlight',
        zone: 'terrace + kitchen',
        badges: ['Terrace', 'Kitchen', '2 layouts'],
        text: [
          'A higher-category room with a spacious terrace and a larger area. Bright living space with a kitchen area and a double bed or two separate beds, fully ready for comfortable living — for a couple of days or a long stay.',
          'There are only two rooms in this category, and each has its own layout: the decor and the arrangement of the zones differ.'
        ],
        amenities: [
          ['terrace', 'Spacious private terrace'],
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Kitchen area'],
          ['fridge', 'Fridge & microwave'],
          ['kettle', 'Kettle & tableware'],
          ['safe', 'In-room safe'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['bed', 'Double bed or two separate beds']
        ],
        layouts: [
          { img: '02.jpg', title: 'Layout 1', specs: ['from 00 m²', 'terrace', 'kitchen area'], desc: 'Bright space opening onto a generous terrace with an equipped kitchen area.' },
          { img: '03.jpg', title: 'Layout 2', specs: ['from 00 m²', 'terrace', 'unique decor'], desc: 'The second of only two rooms in this category, with its own zoning and interior styling.' }
        ]
      }
    },
    'family-suite': {
      photos: ['01.jpg', '03.jpg', '04.jpg', '02.jpg', '06.jpg', '05.jpg', '07.jpg'],
      ru: {
        name: 'Семейный полулюкс',
        short: 'Двухкомнатный номер с гостиной, кухней, отдельной спальней и диваном для двоих детей.',
        area: 'от 36 м²',
        guests: 'до 4 гостей',
        zoneLabel: 'Зонирование',
        zone: 'гостиная с кухней + спальня',
        badges: ['Для семьи', '2 комнаты', 'С кухней'],
        text: [
          'Семейный полулюкс отличает продуманное зонирование: пространство разделено на уютную гостиную с кухней и отдельную спальную зону. В гостиной стоит раскладной диван, на котором удобно разместятся двое детей, — так в номере легко жить всей семьёй, и у каждого есть своё место.',
          'Просторная ванная комната в тёплых тонах создана для отдыха: тёплая ванна после насыщенного дня в городе — именно то, что нужно, чтобы восстановить силы.'
        ],
        amenities: [
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV в обеих комнатах'],
          ['kitchen', 'Кухонная зона'],
          ['fridge', 'Холодильник и СВЧ'],
          ['kettle', 'Чайник и посуда'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['bath', 'Ванная комната с ванной'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Кровати: 160 × 200 или две 90 × 200']
        ],
        layouts: [
          { img: '02.jpg', title: 'Вариант 1', specs: ['от 36 м²', 'двуспальная кровать', 'диван в гостиной'], desc: 'Спальная зона отделена от гостиной, кухня расположена вдоль стены гостиной. Просторная ванная комната с полноценной ванной.' },
          { img: '04.jpg', title: 'Вариант 2', specs: ['от 36 м²', 'две односпальные', 'диван в гостиной'], desc: 'Раздельные кровати в спальне и отдельная гостиная с диваном — удобный вариант для семьи с подростками или длительной поездки.' }
        ]
      },
      en: {
        name: 'Family Junior Suite',
        short: 'Two-room suite with a living room, kitchen, separate bedroom and sofa bed for two kids.',
        area: 'from 36 m²',
        guests: 'up to 4 guests',
        zoneLabel: 'Layout',
        zone: 'living room with kitchen + bedroom',
        badges: ['Family', '2 rooms', 'Kitchen'],
        text: [
          'The Family Junior Suite stands out for its thoughtful zoning: a cosy living room with a kitchen and a separate sleeping area. The living room features a pull-out sofa that comfortably sleeps two children — making it easy for the whole family to stay together while everyone enjoys their own space.',
          'The spacious warm-toned bathroom is designed for unwinding: a warm bath after a busy day in Saint Petersburg is just what you need to recharge.'
        ],
        amenities: [
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV in both rooms'],
          ['kitchen', 'Kitchen area'],
          ['fridge', 'Fridge & microwave'],
          ['kettle', 'Kettle & tableware'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['bath', 'Full-size bathtub'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Beds: 160 × 200 or twin 90 × 200']
        ],
        layouts: [
          { img: '02.jpg', title: 'Option 1', specs: ['from 36 m²', 'double bed', 'living room sofa'], desc: 'The sleeping area is separated from the living room, with the kitchen along the living room wall and a spacious bathroom with a bathtub.' },
          { img: '04.jpg', title: 'Option 2', specs: ['from 36 m²', 'twin beds', 'living room sofa'], desc: 'Twin beds in the bedroom and a separate living room with a sofa bed — a convenient option for families with teenagers or an extended stay.' }
        ]
      }
    },
    'suite': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Люкс',
        short: 'Просторный люкс 40 м²: спальня, гостиная с диваном и кухня для работы и отдыха.',
        area: '40 м²',
        guests: 'до 3 гостей',
        zoneLabel: 'Зонирование',
        zone: 'спальня, гостиная и кухня',
        badges: ['40 м²', '2 комнаты', 'С кухней'],
        text: [
          'Просторный люкс площадью 40 м² — для тех, кто приехал в длительную командировку, и для всех, кто не готов отказываться от привычных удобств и комфорта в поездках.',
          'В номере есть спальня, гостиная с диваном, кухня и ванная комната: можно работать, принимать гостей, готовить и при этом хорошо отдыхать.'
        ],
        amenities: [
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Кухонная зона'],
          ['fridge', 'Холодильник и СВЧ'],
          ['kettle', 'Чайник и посуда'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Двуспальная кровать + диван в гостиной']
        ],
        layouts: null
      },
      en: {
        name: 'Suite',
        short: 'Spacious 40 m² suite with a bedroom, living room with sofa and kitchen.',
        area: '40 m²',
        guests: 'up to 3 guests',
        zoneLabel: 'Layout',
        zone: 'bedroom, living room & kitchen',
        badges: ['40 m²', '2 rooms', 'Kitchen'],
        text: [
          'A spacious 40 m² suite for those on a long business trip and for everyone who doesn’t want to give up their usual comforts when travelling.',
          'The suite has a bedroom, a living room with a sofa, a kitchen and a bathroom: you can work, receive guests, cook and still rest well.'
        ],
        amenities: [
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['kitchen', 'Kitchen area'],
          ['fridge', 'Fridge & microwave'],
          ['kettle', 'Kettle & tableware'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Double bed + living room sofa']
        ],
        layouts: null
      }
    },
    'suite-terrace': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Люкс с террасой',
        short: 'Собственная панорамная терраса с видом на крыши и закаты Петроградской стороны.',
        area: 'от 00 м²',
        guests: 'до 3 гостей',
        zoneLabel: 'Особенность',
        zone: 'панорамная терраса',
        badges: ['С террасой', 'Вид на закат', 'Люкс'],
        text: [
          'Главное в этом люксе — собственная терраса с панорамным видом на крыши Петроградской стороны. А по вечерам отсюда смотрят на закат, ради которого стоит вернуться в номер пораньше.',
          'Внутри — просторная светлая комната, продуманная зона отдыха и всё необходимое для спокойного уикенда, романтической поездки или сборов в день торжества.'
        ],
        amenities: [
          ['terrace', 'Панорамная терраса с видом на закат'],
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['fridge', 'Холодильник и чайная станция'],
          ['safe', 'Сейф'],
          ['desk', 'Рабочее место'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['iron', 'Гладильные принадлежности'],
          ['bed', 'Двуспальная кровать + зона отдыха']
        ],
        layouts: null
      },
      en: {
        name: 'Suite with Terrace',
        short: 'Private panoramic terrace overlooking the rooftops and sunsets of the Petrogradsky District.',
        area: 'from 00 m²',
        guests: 'up to 3 guests',
        zoneLabel: 'Highlight',
        zone: 'panoramic terrace',
        badges: ['Terrace', 'Sunset view', 'Suite'],
        text: [
          'The highlight of this suite is its private terrace with a panoramic view over the rooftops of the Petrogradsky District. In the evenings guests watch the sunset from here — worth coming back to the room early for.',
          'Inside you will find a spacious bright interior, a relaxing lounge corner and everything needed for a weekend getaway or wedding morning.'
        ],
        amenities: [
          ['terrace', 'Panoramic terrace & sunset view'],
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['fridge', 'Fridge & tea station'],
          ['safe', 'In-room safe'],
          ['desk', 'Workspace'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['iron', 'Ironing facilities'],
          ['bed', 'Double bed + lounge zone']
        ],
        layouts: null
      }
    },
    'panoramic-terrace': {
      photos: ['01.jpg?v=3', '02.jpg?v=3', '03.jpg', '04.jpg', '05.jpg'],
      ru: {
        name: 'Панорамный люкс с террасой',
        short: 'Флагманский люкс с большой террасой, мансардными окнами, кухней и джакузи.',
        area: 'от 00 м²',
        guests: 'до 4 гостей',
        zoneLabel: 'Особенность',
        zone: 'терраса, кухня и джакузи',
        badges: ['Флагман', 'Терраса + джакузи', 'С кухней'],
        text: [
          'В Панорамном люксе — большая терраса, на которой хочется проводить и утро, и вечер. Внутри — просторная гостиная, залитая светом из мансардных окон, и отдельная спальная зона.',
          'Есть обеденная зона с кухней, посудомоечной машиной и капсульной кофемашиной, чтобы завтракать и ужинать в своём ритме. Просторная ванная комната оснащена джакузи.'
        ],
        amenities: [
          ['terrace', 'Большая панорамная терраса'],
          ['bath', 'Просторная ванная комната с джакузи'],
          ['kitchen', 'Кухня и посудомоечная машина'],
          ['kettle', 'Капсульная кофемашина и посуда'],
          ['fridge', 'Холодильник и СВЧ'],
          ['wifi', 'Скоростной Wi-Fi'],
          ['ac', 'Кондиционер'],
          ['panel', 'Электронная инфопанель'],
          ['tv', 'Smart TV'],
          ['safe', 'Сейф'],
          ['sparkle', 'Фен, халаты и косметика'],
          ['bed', 'Отдельная спальня + гостиная']
        ],
        layouts: null
      },
      en: {
        name: 'Panoramic Suite with Terrace',
        short: 'Flagship suite with a large terrace, skylight living room, full kitchen and jacuzzi.',
        area: 'from 00 m²',
        guests: 'up to 4 guests',
        zoneLabel: 'Highlight',
        zone: 'terrace, kitchen & jacuzzi',
        badges: ['Flagship', 'Terrace & jacuzzi', 'Kitchen'],
        text: [
          'The Panoramic Suite has a large terrace where you want to spend both the morning and the evening. Inside there is a spacious living room flooded with light from the skylight windows and a separate sleeping area.',
          'There is a dining area with a kitchen, a dishwasher and a capsule coffee machine, so you can have breakfast and dinner at your own pace. The spacious bathroom has a jacuzzi.'
        ],
        amenities: [
          ['terrace', 'Large panoramic terrace'],
          ['bath', 'Spacious bathroom with jacuzzi'],
          ['kitchen', 'Kitchen & dishwasher'],
          ['kettle', 'Capsule coffee machine & tableware'],
          ['fridge', 'Fridge & microwave'],
          ['wifi', 'High-speed Wi-Fi'],
          ['ac', 'Air conditioning'],
          ['panel', 'Electronic info panel'],
          ['tv', 'Smart TV'],
          ['safe', 'In-room safe'],
          ['sparkle', 'Hairdryer, robes & toiletries'],
          ['bed', 'Separate bedroom + living room']
        ],
        layouts: null
      }
    }
  };

  if (!ROOMS[slug]) slug = 'family-suite';
  var room = ROOMS[slug];
  var lang = isEn ? 'en' : 'ru';
  var d = room[lang];
  var basePath = '../assets/photos/rooms/' + slug + '/';
  var pageFile = isEn ? 'room-en.html' : 'room.html';
  var altPageFile = isEn ? 'room.html' : 'room-en.html';

  // Keep RU/EN switcher on the same room category
  document.querySelectorAll('.hdr__lang a, .menu__lang a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href.indexOf('room') === 0) {
      var target = href.split('?')[0];
      a.setAttribute('href', target + '?cat=' + encodeURIComponent(slug));
    }
  });

  // Title, crumbs, heading
  document.title = d.name + (isEn ? ' — WELTON Hotel & Apartments' : ' — ВЭЛТОН');
  var crumb = document.querySelector('.crumbs > span:last-child');
  if (crumb) crumb.textContent = d.name;
  var h1 = document.querySelector('h1.rdetail__title');
  if (h1) h1.textContent = d.name;

  // Meta bar
  var metaItems = document.querySelectorAll('.rhero__meta li');
  if (metaItems[0]) metaItems[0].lastChild.textContent = d.area;
  if (metaItems[1]) metaItems[1].lastChild.textContent = d.guests;
  if (metaItems[2]) metaItems[2].lastChild.textContent = d.zone;

  // Params cards
  var paramItems = document.querySelectorAll('.rparams__item');
  if (paramItems[0]) paramItems[0].querySelector('b').textContent = d.area;
  if (paramItems[1]) paramItems[1].querySelector('b').textContent = d.guests;
  if (paramItems[2]) {
    paramItems[2].querySelector('span:not(.rparams__ico)').textContent = d.zoneLabel;
    paramItems[2].querySelector('b').textContent = d.zone;
  }

  // Gallery (desktop mosaic + mobile slider + lightbox data)
  var photos = room.photos.map(function (f) { return basePath + f; });
  var total = photos.length;

  var badgesHtml = d.badges.map(function (b) { return '<span class="rcard__badge">' + b + '</span>'; }).join('');
  var mainWrap = document.querySelector('.rgallery__main');
  if (mainWrap) {
    var mainImg = mainWrap.querySelector('img');
    if (mainImg) {
      mainImg.src = photos[0];
      mainImg.alt = d.name + (isEn ? ' at WELTON Hotel' : ' в отеле ВЭЛТОН');
    }
    var mainBadges = mainWrap.querySelector('.rgallery__badges');
    if (mainBadges) mainBadges.innerHTML = badgesHtml;
  }

  var sideWrap = document.querySelector('.rgallery__side');
  if (sideWrap) {
    var tiles = sideWrap.querySelectorAll('.rgallery__tile');
    tiles.forEach(function (tile, i) {
      var pIdx = (i + 1) < total ? (i + 1) : (total - 1);
      tile.setAttribute('data-lb-open', String(pIdx));
      var img = tile.querySelector('img');
      if (img) {
        img.src = photos[pIdx];
        img.alt = d.name + ' — ' + (isEn ? 'photo ' : 'фото ') + (pIdx + 1);
      }
      if (i === 3) {
        var lbl = tile.querySelector('.rgallery__more-lbl');
        if (lbl) {
          var extra = total - 4;
          if (extra > 1) {
            lbl.innerHTML = '+' + extra + (isEn ? ' photos<span>View all ' + total + '</span>' : ' фото<span>Смотреть все ' + total + '</span>');
          } else {
            lbl.innerHTML = isEn ? 'Gallery<span>View all ' + total + '</span>' : 'Галерея<span>Смотреть все ' + total + '</span>';
          }
        }
      }
    });
  }

  var mobSlider = document.querySelector('.rgallery__mob');
  if (mobSlider) {
    mobSlider.querySelectorAll('img.slide').forEach(function (el) { el.remove(); });
    var firstCtrl = mobSlider.querySelector('.rcard__nav');
    photos.forEach(function (src, idx) {
      var im = document.createElement('img');
      im.src = src;
      im.alt = d.name + ' — ' + (isEn ? 'photo ' : 'фото ') + (idx + 1);
      im.className = idx === 0 ? 'slide is-on' : 'slide';
      im.setAttribute('data-lb-open', String(idx));
      if (idx > 0) im.loading = 'lazy';
      mobSlider.insertBefore(im, firstCtrl);
    });
    var mobBadges = mobSlider.querySelector('.rgallery__badges');
    if (mobBadges) {
      mobBadges.innerHTML = d.badges.slice(0, 2).map(function (b) { return '<span class="rcard__badge">' + b + '</span>'; }).join('');
    }
  }

  var lbHolder = document.querySelector('.rhero [hidden]');
  if (lbHolder) {
    lbHolder.innerHTML = photos.map(function (src, idx) {
      var cap = d.name + ' · ' + (idx + 1) + ' / ' + total;
      return '<span data-lb-src="' + src + '" data-lb-cap="' + cap + '"></span>';
    }).join('');
  }

  // Description paragraphs
  var textBox = document.querySelector('.rdetail__text');
  if (textBox) {
    textBox.innerHTML = d.text.map(function (p) { return '<p>' + p + '</p>'; }).join('');
  }

  // Amenities grouped by category: Сон, Кухня, Ванная, Техника
  var amensBox = document.querySelector('.ramens');
  if (amensBox && d.amenities) {
    var GROUPS = [
      { id: 'sleep', ru: 'Сон и пространство', en: 'Sleep & Space', keys: ['bed', 'terrace', 'desk', 'iron'] },
      { id: 'kitchen', ru: 'Кухня', en: 'Kitchen', keys: ['kitchen', 'fridge', 'kettle'] },
      { id: 'bath', ru: 'Ванная', en: 'Bathroom', keys: ['bath', 'sparkle'] },
      { id: 'tech', ru: 'Техника', en: 'Tech', keys: ['wifi', 'ac', 'panel', 'tv', 'safe'] }
    ];
    var buckets = {};
    GROUPS.forEach(function (g) { buckets[g.id] = []; });
    d.amenities.forEach(function (item) {
      var placed = false;
      for (var gi = 0; gi < GROUPS.length; gi++) {
        if (GROUPS[gi].keys.indexOf(item[0]) !== -1) {
          buckets[GROUPS[gi].id].push(item);
          placed = true;
          break;
        }
      }
      if (!placed) buckets.tech.push(item);
    });
    amensBox.classList.add('ramens--grouped');
    amensBox.innerHTML = GROUPS.filter(function (g) { return buckets[g.id].length > 0; }).map(function (g) {
      var title = isEn ? g.en : g.ru;
      var itemsHtml = buckets[g.id].map(function (item) {
        return '<li><span class="ramens__ico" aria-hidden="true">' + (ICO[item[0]] || ICO.sparkle) + '</span><span>' + item[1] + '</span></li>';
      }).join('');
      return '<li class="ramens-group"><h3 class="ramens-group__title">' + title + '</h3><ul class="ramens-group__list">' + itemsHtml + '</ul></li>';
    }).join('');
  }

  // Layouts section
  var layoutsSec = document.getElementById('layouts');
  if (layoutsSec) {
    if (!d.layouts) {
      layoutsSec.style.display = 'none';
    } else {
      layoutsSec.style.display = '';
      var lGrid = layoutsSec.querySelector('.rlayouts');
      if (lGrid) {
        lGrid.innerHTML = d.layouts.map(function (lay) {
          return '<article class="rlayout">' +
            '<div class="rlayout__img"><img src="' + basePath + lay.img + '" alt="' + d.name + ' — ' + lay.title + '" loading="lazy"></div>' +
            '<div class="rlayout__body"><h3>' + lay.title + '</h3>' +
            '<div class="rlayout__specs">' + lay.specs.map(function (sp) { return '<span>' + sp + '</span>'; }).join('') + '</div>' +
            '<p>' + lay.desc + '</p></div></article>';
        }).join('');
      }
    }
  }

  // Other categories (3 rooms, excluding current)
  var ORDER = ['smart', 'standard', 'apartments', 'superior-apartments', 'comfort-terrace', 'premium-terrace', 'family-suite', 'suite', 'suite-terrace', 'panoramic-terrace'];
  var curIdx = ORDER.indexOf(slug);
  var picks = [];
  for (var step = 1; step < ORDER.length && picks.length < 3; step++) {
    picks.push(ORDER[(curIdx + step) % ORDER.length]);
  }
  var otherWrap = document.querySelector('.rother');
  if (otherWrap) {
    var icoArea = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    var icoGuests = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/></svg>';
    otherWrap.innerHTML = picks.map(function (oslug) {
      var oroom = ROOMS[oslug];
      var od = oroom[lang];
      return '<article class="rocard">' +
        '<div class="rocard__img">' +
          '<img src="../assets/photos/rooms/' + oslug + '/' + oroom.photos[0] + '" alt="' + od.name + '" loading="lazy">' +
          '<ul class="specs specs--ico">' +
            '<li>' + icoArea + '<span>' + od.area + '</span></li>' +
            '<li>' + icoGuests + '<span>' + od.guests + '</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="rocard__body">' +
          '<h3>' + od.name + '</h3>' +
          '<p>' + od.short + '</p>' +
          '<div class="rocard__foot">' +
            '<a href="' + pageFile + '?cat=' + oslug + '" class="link">' + (isEn ? 'Details' : 'Подробнее') + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }
})();
