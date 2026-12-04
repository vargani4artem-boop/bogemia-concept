window.BOGEMIA_DATA = {
  flagshipSeries: [
    {
      id: "ferroli-twin",
      brand: "Ferroli · Італія",
      name: "Ferroli Titano Twin",
      distinction: "Ультраплоский двобаковий корпус глибиною від 24,8 см для монтажу в нішу або меблеву шафу з Wi-Fi керуванням.",
      volumesText: "30 · 50 · 80 · 100 л",
      priceFrom: 9996,
      image: "./assets/img/ferroli-twin.webp",
      imageSm: "./assets/img/ferroli-twin-sm.webp",
      url: "./ferroli-titano-twin.html",
      ctaLabel: "Переглянути серію"
    },
    {
      id: "drazice-one",
      brand: "Dražice · Чехія",
      name: "Dražice OKHE ONE",
      distinction: "Плоский чеський бойлер глибиною 30 см із сухим керамічним ТЕНом у сталевій гільзі без контакту з водою.",
      volumesText: "30 · 50 · 80 · 100 · 120 л",
      priceFrom: 19850,
      image: "./assets/img/drazice-one.webp",
      imageSm: "./assets/img/drazice-one-sm.webp",
      url: "#preview-drazice-one",
      isPreviewSeries: true,
      ctaLabel: "Сторінка серії (прев'ю)"
    },
    {
      id: "drazice-okce",
      brand: "Dražice · Чехія",
      name: "Dražice OKCE 50–200",
      distinction: "Класична лінійка з сухим керамічним ТЕНом 2,2 кВт, теплоізоляцією 42 мм та 5-річною гарантією на бак.",
      volumesText: "50 · 80 · 100 · 125 · 160 · 200 л",
      priceFrom: 15606,
      image: "./assets/img/drazice-okce.webp",
      imageSm: "./assets/img/drazice-okce-sm.webp",
      url: "#preview-drazice-okce",
      isPreviewSeries: true,
      ctaLabel: "Сторінка серії (прев'ю)"
    }
  ],

  categories: [
    {
      id: "boilers-water",
      name: "Бойлери та водонагрівачі",
      summary: "Ультраплоскі моделі для ніш, бойлери з сухим керамічним ТЕНом, непрямого та комбінованого нагріву.",
      seriesLinks: ["Ferroli Titano Twin", "Dražice OKHE ONE", "Dražice OKCE", "Dražice OKC NTR"],
      image: "./assets/img/ferroli-twin-sm.webp",
      href: "#preview-cat-boilers",
      isPreviewCategory: true
    },
    {
      id: "solid-boilers",
      name: "Твердопаливні та пелетні котли",
      summary: "Піролізні дров'яні, автоматичні пелетні та чавунні котли з Чехії та Словаччини потужністю 15–100 кВт.",
      seriesLinks: ["Atmos DC S", "Atmos D PX", "Attack DP Profi", "Attack FD"],
      image: "./assets/img/atmos-boiler-sm.webp",
      href: "#preview-cat-solid",
      isPreviewCategory: true
    },
    {
      id: "electric-gas",
      name: "Електричні та газові котли",
      summary: "Тихі чеські й італійські електрокотли з плавною модуляцією та чавунні газові системи.",
      seriesLinks: ["Mora-Top Electra", "Ferroli LEB", "Attack EZ / EKO"],
      image: "./assets/img/drazice-one-sm.webp",
      href: "#preview-cat-elec",
      isPreviewCategory: true
    },
    {
      id: "buffer-tanks",
      name: "Акумулюючі баки",
      summary: "Буферні ємності Dražice 300–2000 л для економії палива до 35% та роботи за нічним тарифом.",
      seriesLinks: ["Dražice NAD", "Dražice NADO", "Ізоляція Symbio"],
      image: "./assets/img/atmos-boiler-sm.webp",
      href: "#preview-cat-buffers",
      isPreviewCategory: true
    },
    {
      id: "parts",
      name: "Комплектуючі та запчастини",
      summary: "Оригінальні керамічні й фланцеві ТЕНи, магнієві аноди, групи безпеки, плати керування.",
      seriesLinks: ["Сухі ТЕНи TPK", "Групи безпеки", "Оригінальні плати"],
      image: "./assets/img/drazice-okce-sm.webp",
      href: "./service.html#service-request"
    }
  ],

  manufacturers: [
    {
      id: "drazice",
      name: "Dražice",
      country: "Чехія",
      status: "Офіційний імпортер та сервісний партнер",
      desc: "Завод №1 у Чехії з 1956 року. Запатентована система сухого керамічного ТЕНа в сталевій гільзі та емаль без нікелю.",
      lines: "OKCE · OKHE ONE · OKC NTR · NAD"
    },
    {
      id: "ferroli",
      name: "Ferroli",
      country: "Італія",
      status: "Прямий імпорт та сервісна підтримка",
      desc: "Італійський виробник кліматичної та опалювальної техніки з 1955 року. Ультраплоскі двобакові бойлери та котли.",
      lines: "Titano Twin EWH · LEB · Tor",
      featuredHref: "./ferroli-titano-twin.html"
    },
    {
      id: "atmos",
      name: "Atmos",
      country: "Чехія",
      status: "Офіційний постачальник котельного обладнання",
      desc: "Сімейний чеський завод піролізних та пелетних котлів із керамічною камерою згоряння та ККД до 92%.",
      lines: "DC S · DC GS · D PX"
    },
    {
      id: "attack",
      name: "Attack",
      country: "Словаччина",
      status: "Прямі заводські поставки",
      desc: "Словацький виробник сталевих піролізних котлів (котлова сталь 6 мм) та чавунних опалювальних систем.",
      lines: "DP Standard · DP Profi · FD"
    },
    {
      id: "moratop",
      name: "Mora-Top",
      country: "Чехія",
      status: "Офіційний дистриб'ютор в Україні",
      desc: "Чеська інженерна школа з 1825 року. Настінні малошумні електричні котли з інтелектуальною ротацією ТЕНів.",
      lines: "Electra Comfort · Electra Light"
    }
  ],

  blogPosts: [
    {
      tag: "Вибір об'єму та монтаж",
      title: "Як вибрати плоский бойлер у нішу санвузла: реальна глибина, кріплення та доступ для сервісу",
      excerpt: "Розбираємо монтажні відступи, різницю між фактичним літражем і виходом теплої води V40 та вимоги до редуктора тиску.",
      modelLabel: "До моделі Ferroli Titano Twin →",
      modelHref: "./ferroli-titano-twin.html?sku=FT-TWIN-50"
    },
    {
      tag: "Жорстка вода і ресурс",
      title: "Сухий керамічний ТЕН проти зануреного мідного: що відбувається всередині бака через 3 роки",
      excerpt: "Чому сталева гільза усуває гальванічну корозію і дозволяє обслуговувати водонагрівач без зливу води з системи.",
      links: [
        { label: "Dražice OKHE ONE →", href: "#preview-drazice-one", previewSeries: "Dražice OKHE ONE", previewDetails: "Плоский чеський бойлер глибиною 30 см (об'єми 30, 50, 80, 100, 120 л) із сухим керамічним ТЕНом у сталевій гільзі — від 19 850 ₴." },
        { label: "Dražice OKCE 50–200 →", href: "#preview-drazice-okce", previewSeries: "Dražice OKCE 50–200", previewDetails: "Класична чеська лінійка (50, 80, 100, 125, 160, 200 л) із сухим керамічним ТЕНом 2,2 кВт, ізоляцією 42 мм та 5-річною гарантією на бак — від 15 606 ₴." }
      ]
    },
    {
      tag: "Інженерія котельні",
      title: "Навіщо твердопаливному котлу акумулюючий бак і як він економить до 35% дров за сезон",
      excerpt: "Практична схема безпечної обв'язки піролізного котла з буферною ємністю та захистом зворотної лінії.",
      modelLabel: "Консультація інженера по котельнях →",
      modelHref: "#installers"
    }
  ],

  // Full verified specification dataset for Ferroli Titano Twin Product Template
  ferroliProduct: {
    brand: "Ferroli",
    country: "Італія",
    seriesName: "Ferroli Titano Twin",
    mainDistinction: "Ультраплоский двобаковий корпус глибиною від 24,8 см для монтажу в нішу або шафу — швидкий нагрів першого душу, стабільна температура та керування по Wi-Fi.",
    warrantySummary: "Баки (Blue Forever) — 5 років гарантії виробника; електрична частина та Wi-Fi модуль — 2 роки офіційної гарантії ТМ «Богемія».",
    deliverySummary: "Відправка зі складів Львів, Київ, Дніпро за 24 години (Нова Пошта або безкоштовний самовивіз). Повернення та обмін протягом 14 днів.",
    paymentSummary: "Карткою онлайн (Apple Pay / Google Pay), Оплата частинами (Monobank, ПриватБанк, Абанк), безготівковий рахунок із ПДВ.",
    variants: [
      {
        sku: "FT-TWIN-30",
        volLabel: "30 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 30 EWH",
        price: 9996,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "30 л",
        v40: "52 л теплої води (40 °C)",
        dims: "569 × 490 × 248 мм",
        depthMm: "248 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "26 хв (перший бак)",
        weightEmpty: "17,5 кг",
        weightFull: "47,5 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "1 особа, студія, гостьовий санвузол або комерційний кабінет"
      },
      {
        sku: "FT-TWIN-50",
        volLabel: "50 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 50 EWH",
        price: 12240,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "50 л",
        v40: "86 л теплої води (40 °C)",
        dims: "819 × 490 × 248 мм",
        depthMm: "248 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "35 хв (перший бак)",
        weightEmpty: "23,0 кг",
        weightFull: "73,0 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "1–2 особи, квартира з душовою та кухнею",
        default: true
      },
      {
        sku: "FT-TWIN-80",
        volLabel: "80 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 80 EWH",
        price: 15198,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "80 л",
        v40: "125 л теплої води (40 °C)",
        dims: "1050 × 540 × 288 мм",
        depthMm: "288 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "48 хв (перший бак)",
        weightEmpty: "30,5 кг",
        weightFull: "110,5 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "Сім'я 2–3 особи, повноцінний душ + кухня"
      },
      {
        sku: "FT-TWIN-100",
        volLabel: "100 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 100 EWH",
        price: 16626,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "90 л (серія 100 EWH)",
        v40: "145 л теплої води (40 °C)",
        dims: "1209 × 540 × 288 мм",
        depthMm: "288 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "54 хв (перший бак)",
        weightEmpty: "34,0 кг",
        weightFull: "124,0 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "Сім'я 3–4 особи, ванна кімната + кухня"
      }
    ]
  },

  // Searchable catalog index (model + SKU)
  searchItems: [
    { sku: "FT-TWIN-30", name: "Ferroli Titano Twin 30 EWH (30 л)", price: 9996, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-30" },
    { sku: "FT-TWIN-50", name: "Ferroli Titano Twin 50 EWH (50 л)", price: 12240, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-50" },
    { sku: "FT-TWIN-80", name: "Ferroli Titano Twin 80 EWH (80 л)", price: 15198, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-80" },
    { sku: "FT-TWIN-100", name: "Ferroli Titano Twin 100 EWH (100 л)", price: 16626, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-100" },
    { sku: "110711101", name: "Dražice OKHE ONE 80 (плоский, сухий ТЕН)", price: 24360, img: "./assets/img/drazice-one-sm.webp", url: "./index.html#flagship-series" },
    { sku: "1108108101", name: "Dražice OKCE 100 (сухий керамічний ТЕН)", price: 17940, img: "./assets/img/drazice-okce-sm.webp", url: "./index.html#flagship-series" },
    { sku: "25DPPROFI", name: "Піролізний котел Attack DP 25 Profi", price: 92499, img: "./assets/img/atmos-boiler-sm.webp", url: "./index.html#categories" },
    { sku: "ATMOS-D25PX", name: "Пелетний котел Atmos D 25 PX", price: 216199, img: "./assets/img/atmos-boiler-sm.webp", url: "./index.html#categories" }
  ]
};
