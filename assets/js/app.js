(function () {
  const D = window.BOGEMIA_DATA;
  if (!D) return;

  const fmt = (n) => Number(n).toLocaleString("uk-UA") + " ₴";

  // State
  const state = {
    segment: "home",
    openMega: null,
    activeMegaCat: D.megaCategories[0].id,
    activeArch: D.architectureLevels[0].key,
    selectedVariants: {},
    cart: [],
    bundleAdded: false,
    quizStep: 0,
    quizAnswers: {},
    activeAiIdx: 0
  };

  D.flagships.forEach((f) => {
    const defIdx = f.variants.findIndex((v) => v.default);
    state.selectedVariants[f.id] = defIdx >= 0 ? defIdx : 0;
  });

  // Build flat search index
  const searchIndex = [];
  D.flagships.forEach((f) => {
    f.variants.forEach((v, idx) => {
      searchIndex.push({
        title: `${f.name} (${v.label})`,
        sku: v.sku,
        brand: f.brand,
        price: v.price,
        image: f.imageSm,
        flagshipId: f.id,
        variantIdx: idx
      });
    });
  });
  D.boilerShowcases.forEach((b) => {
    searchIndex.push({
      title: b.name,
      sku: b.sku,
      brand: b.brand,
      price: b.price,
      image: b.image,
      boilerId: b.id
    });
  });

  // ==================== 1. SEGMENT TABS ====================
  function renderSegment(segKey) {
    const seg = D.segments[segKey];
    if (!seg) return;
    state.segment = segKey;

    document.querySelectorAll("[data-seg]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-seg") === segKey);
    });

    const elEyebrow = document.getElementById("heroEyebrow");
    const elTitle = document.getElementById("heroTitle");
    const elSub = document.getElementById("heroSubtitle");
    const elCta1 = document.getElementById("heroCtaPrimary");
    const elCta2 = document.getElementById("heroCtaSecondary");
    const elBadgeL = document.getElementById("heroBadgeLeft");
    const elBadgeR = document.getElementById("heroBadgeRight");

    if (elEyebrow) elEyebrow.textContent = seg.eyebrow;
    if (elTitle) elTitle.textContent = seg.title;
    if (elSub) elSub.textContent = seg.subtitle;
    if (elCta1) {
      elCta1.textContent = seg.ctaPrimary;
      elCta1.setAttribute("href", seg.ctaPrimaryHref);
    }
    if (elCta2) elCta2.textContent = seg.ctaSecondary;
    if (elBadgeL) elBadgeL.textContent = seg.badgeLeft;
    if (elBadgeR) elBadgeR.textContent = seg.badgeRight;
  }

  // ==================== 2. MEGA MENU ====================
  function renderMegaCatalog() {
    const catsWrap = document.getElementById("megaCatsList");
    const seriesWrap = document.getElementById("megaSeriesContent");
    const asideWrap = document.getElementById("megaAsideContent");
    if (!catsWrap || !seriesWrap || !asideWrap) return;

    const activeCat = D.megaCategories.find((c) => c.id === state.activeMegaCat) || D.megaCategories[0];

    catsWrap.innerHTML = D.megaCategories
      .map(
        (c) => `
      <button type="button" class="mega-cat-btn ${c.id === activeCat.id ? "active" : ""}" data-megacat="${c.id}">
        <span>${c.name}</span>
        <span class="mega-cat-count">→</span>
      </button>`
      )
      .join("");

    seriesWrap.innerHTML = `
      <div class="mega-series-head">
        <div>
          <span style="font-size:10px;font-weight:800;letter-spacing:0.1em;color:var(--bronze);text-transform:uppercase;">РІВЕНЬ КАТЕГОРІЇ → СЕРІЇ → МОДЕЛІ</span>
          <h3 style="font-size:18px;font-weight:800;color:var(--ink);margin-top:2px;">${activeCat.name}</h3>
        </div>
        <span style="font-size:12px;color:var(--muted);font-weight:700;">${activeCat.count}</span>
      </div>
      <div class="mega-series-grid">
        ${activeCat.series
          .map(
            (s) => `
          <a href="#flagships" class="mega-series-card" data-close-mega="1">
            <div class="mega-series-top">
              <span class="mega-series-name">${s.name}</span>
              <span class="mega-series-badge">${s.badge}</span>
            </div>
            <p class="mega-series-desc">${s.desc}</p>
            <div class="mega-models-chips">
              ${s.models.map((m) => `<span class="mega-chip">${m}</span>`).join("")}
            </div>
          </a>`
          )
          .join("")}
      </div>
    `;

    asideWrap.innerHTML = `
      <div>
        <img src="${activeCat.image}" alt="${activeCat.name}" class="mega-aside-img" width="240" height="150" loading="lazy" decoding="async">
        <span style="font-size:10px;font-weight:800;letter-spacing:0.1em;color:var(--bronze);text-transform:uppercase;">СТРУКТУРА ЛЕНДІНГІВ</span>
        <p style="font-size:12.5px;color:var(--ink-soft);margin-top:6px;">${activeCat.description}</p>
      </div>
      <a href="#quiz-section" class="btn-primary" style="width:100%;min-height:42px;font-size:11px;" data-close-mega="1">Підібрати під об'єкт →</a>
    `;

    catsWrap.querySelectorAll("[data-megacat]").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        state.activeMegaCat = btn.getAttribute("data-megacat");
        renderMegaCatalog();
      });
      btn.addEventListener("click", () => {
        state.activeMegaCat = btn.getAttribute("data-megacat");
        renderMegaCatalog();
      });
    });
  }

  function renderMegaBrands() {
    const el = document.getElementById("megaBrandsGrid");
    if (!el) return;
    el.innerHTML = D.brands
      .map(
        (b) => `
      <a href="#brands-showcase" class="mega-brand-card" data-close-mega="1">
        <div>
          <span style="font-size:10px;font-weight:800;color:var(--bronze);letter-spacing:0.1em;text-transform:uppercase;">${b.country}</span>
          <h4 style="font-size:18px;font-weight:800;color:var(--ink);letter-spacing:0.06em;margin:4px 0;">${b.name}</h4>
          <p style="font-size:11.5px;color:var(--muted);">${b.summary}</p>
        </div>
        <span style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--ink);">Серії бренду →</span>
      </a>`
      )
      .join("");
  }

  function renderMegaPilots() {
    const el = document.getElementById("megaPilotsGrid");
    if (!el) return;
    el.innerHTML = D.flagships
      .map(
        (f, i) => `
      <div class="mega-brand-card">
        <div>
          <span style="font-size:10px;font-weight:800;background:var(--ink);color:#fff;padding:3px 7px;text-transform:uppercase;">Пілот №${i + 1}</span>
          <h4 style="font-size:17px;font-weight:800;color:var(--ink);margin:8px 0 4px;">${f.name}</h4>
          <p style="font-size:12px;color:var(--muted);">${f.tagline}</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);">
          <strong style="font-size:14px;color:var(--ink);">від ${fmt(f.variants[0].price)}</strong>
          <button type="button" class="card-b2b-btn" data-open-landing="${f.id}">Відкрити прев'ю лендінгу →</button>
        </div>
      </div>`
      )
      .join("");
  }

  function setMega(panelId) {
    state.openMega = panelId;
    document.querySelectorAll(".mega-panel").forEach((p) => {
      p.classList.toggle("open", p.id === panelId);
    });
    document.querySelectorAll("[data-mega-target]").forEach((t) => {
      t.classList.toggle("active", t.getAttribute("data-mega-target") === panelId);
    });
  }

  // ==================== 3. ARCHITECTURE EXPLORER ====================
  function renderArch() {
    const tabsEl = document.getElementById("archTabs");
    const stageEl = document.getElementById("archStage");
    if (!tabsEl || !stageEl) return;

    const current = D.architectureLevels.find((a) => a.key === state.activeArch) || D.architectureLevels[0];

    tabsEl.innerHTML = D.architectureLevels
      .map(
        (a) => `
      <button type="button" class="arch-tab ${a.key === current.key ? "active" : ""}" data-arch="${a.key}">
        <span class="arch-step">РІВЕНЬ ${a.step}</span>
        <span class="arch-label">${a.label}</span>
      </button>`
      )
      .join("");

    stageEl.innerHTML = `
      <div>
        <span class="eyebrow" style="margin-bottom:8px;">ЛОГІКА ПОСАДКОВОЇ СТОРІНКИ • РІВЕНЬ ${current.step}</span>
        <h3 class="arch-stage-title">${current.headline}</h3>
        <ul class="arch-points">
          ${current.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </div>
      <div class="arch-meta-card">
        <div class="arch-meta-item">
          <div class="arch-meta-kicker">SEO / Google Merchant / AI</div>
          <strong style="color:var(--ink);font-family:var(--font-mono);font-size:12px;">${current.seoTag}</strong>
        </div>
        <div class="arch-meta-item">
          <div class="arch-meta-kicker">Швидкість та адміністрування</div>
          <strong style="color:var(--emerald);font-size:13px;">${current.speedTag}</strong>
        </div>
        <div class="arch-meta-item" style="padding-top:10px;border-top:1px solid var(--border);">
          <span style="font-size:12px;color:var(--muted);">Кожен рівень працює автономно: на будь-яку сторінку можна одразу запускати відеокреативи Meta та пошук Google Ads.</span>
        </div>
      </div>
    `;

    tabsEl.querySelectorAll("[data-arch]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeArch = b.getAttribute("data-arch");
        renderArch();
      });
    });
  }

  // ==================== 4. THREE FLAGSHIP PRODUCT-LANDINGS ====================
  function renderFlagships() {
    const wrap = document.getElementById("flagshipsGrid");
    if (!wrap) return;

    wrap.innerHTML = D.flagships
      .map((f) => {
        const vIdx = state.selectedVariants[f.id] || 0;
        const v = f.variants[vIdx];
        const partPay = Math.round(v.price / 3);
        return `
      <article class="flagship-card">
        <div class="flagship-media">
          <img
            src="${f.image}"
            srcset="${f.imageSm} 480w, ${f.image} 800w"
            sizes="(max-width: 768px) 92vw, 31vw"
            alt="${f.name} ${v.label}"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          >
          <span class="pilot-ribbon">${f.pilotBadge}</span>
          <span class="stock-pill">● В наявності • Львів, Київ, Дніпро</span>
        </div>
        <div class="flagship-body">
          <div class="flagship-brand">${f.brand} • SKU: ${v.sku}</div>
          <h3 class="flagship-title">${f.name}</h3>
          <p class="flagship-tagline">${f.tagline}</p>

          <div class="variant-label">Оберіть об'єм (миттєвий перерахунок):</div>
          <div class="variant-pills">
            ${f.variants
              .map(
                (item, idx) => `
              <button type="button" class="var-btn ${idx === vIdx ? "active" : ""}" data-flagship="${f.id}" data-vidx="${idx}">
                ${item.label}
              </button>`
              )
              .join("")}
          </div>

          <div class="specs-mini-grid">
            <div class="spec-cell"><span>Вихід води 40°C (V40)</span><strong>${v.v40}</strong></div>
            <div class="spec-cell"><span>Габарити (В×Ш×Г)</span><strong>${v.dims}</strong></div>
            <div class="spec-cell"><span>Нагрівач / Мережа</span><strong>${v.power}</strong></div>
            <div class="spec-cell"><span>Рекомендовано</span><strong>${v.users}</strong></div>
          </div>

          <ul class="why-list">
            ${f.whyHere.map((w) => `<li>${w}</li>`).join("")}
          </ul>

          <div class="price-row">
            <div>
              ${v.oldPrice ? `<span style="font-size:12px;color:var(--muted);text-decoration:line-through;display:block;">${fmt(v.oldPrice)}</span>` : ""}
              <span class="price-current">${fmt(v.price)}</span>
              <span class="price-vat">з ПДВ</span>
            </div>
            <div class="price-parts">Оплата частинами: 3 × ${fmt(partPay)}</div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn-card-buy" data-add-flagship="${f.id}">Додати в кошик</button>
            <button type="button" class="btn-card-preview" data-open-landing="${f.id}">Картка-лендінг ↗</button>
          </div>

          <div class="card-b2b-box">
            <span><strong>🔧 B2B / Монтажникам:</strong> ${f.b2bHook}</span>
            <button type="button" class="card-b2b-btn" data-open-b2b="${f.name} (${v.label})">Отримати партнерську ОПТ-ціну та PDF-схему →</button>
          </div>
        </div>
      </article>`;
      })
      .join("");

    wrap.querySelectorAll("[data-flagship]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fid = btn.getAttribute("data-flagship");
        const idx = parseInt(btn.getAttribute("data-vidx"), 10);
        state.selectedVariants[fid] = idx;
        renderFlagships();
      });
    });
  }

  function renderHighTicketBoilers() {
    const wrap = document.getElementById("highTicketGrid");
    if (!wrap) return;
    wrap.innerHTML = D.boilerShowcases
      .map(
        (b) => `
      <div class="ht-item">
        <img src="${b.image}" alt="${b.name}" width="78" height="78" loading="lazy" decoding="async">
        <div style="flex:1;min-width:0;">
          <span style="font-size:10px;font-weight:800;color:var(--bronze);text-transform:uppercase;">${b.brand}</span>
          <h4 style="font-size:14.5px;font-weight:800;color:var(--ink);margin:2px 0;">${b.name}</h4>
          <p style="font-size:11.5px;color:var(--muted);margin-bottom:6px;">${b.specs}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="font-size:15px;color:var(--ink);">${fmt(b.price)} <small style="font-weight:600;color:var(--muted);font-size:10px;">з ПДВ</small></strong>
            <button type="button" class="card-b2b-btn" data-add-boiler="${b.id}">У кошик / Рахунок з ПДВ →</button>
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  // ==================== 5. BRANDS SHOWCASE ====================
  function renderBrandsShowcase() {
    const wrap = document.getElementById("brandsShowcaseGrid");
    if (!wrap) return;
    wrap.innerHTML = D.brands
      .map(
        (b) => `
      <article class="brand-house-card">
        <div>
          <div class="bh-origin">${b.country} • ${b.founded}</div>
          <h3 class="bh-name" style="margin:6px 0 4px;">${b.name}</h3>
          <div style="font-size:11px;font-weight:700;color:var(--ink);margin-bottom:10px;">${b.role}</div>
          <p class="bh-summary">${b.summary}</p>
        </div>
        <div>
          <ul class="bh-list">
            ${b.metrics.map((m) => `<li>• ${m}</li>`).join("")}
          </ul>
          <button type="button" class="card-b2b-btn" style="margin-top:12px;" data-open-b2b="Каталог та умови по бренду ${b.name}">Запитати каталог та прайс ${b.name} →</button>
        </div>
      </article>`
      )
      .join("");
  }

  // ==================== 6. SMART ENGINEERING QUIZ (ALL 5 STEPS) ====================
  const quizQuestions = [
    {
      key: "role",
      title: "Крок 1 із 5. Для кого підбираємо обладнання?",
      options: [
        { val: "b2c", label: "Для власної квартири або будинку (Власник)" },
        { val: "b2b", label: "Для об'єкта клієнта (Монтажник / Інженер / Дизайнер)" }
      ]
    },
    {
      key: "goal",
      title: "Крок 2 із 5. Яке головне завдання потрібно закрити?",
      options: [
        { val: "flat-water", label: "Гаряча вода у вузьку нішу / меблеву шафу (Плоский бойлер)" },
        { val: "classic-water", label: "Надійний запас гарячої води для жорсткої води (Сухий ТЕН)" },
        { val: "heating-elec", label: "Електричне опалення (основне або резервне на нічний тариф)" },
        { val: "heating-solid", label: "Автономна твердопаливна / пелетна котельня + буферний бак" }
      ]
    },
    {
      key: "scale",
      title: "Крок 3 із 5. Кількість користувачів або площа об'єкта?",
      options: [
        { val: "small", label: "1–2 особи / Квартира до 65 м² (1 санвузол + кухня)" },
        { val: "medium", label: "3–4 особи / Будинок або квартира 70–160 м² (2 точки розбору)" },
        { val: "large", label: "4–6+ осіб / Приватний будинок 170–350 м² (ванна + 2 душові)" },
        { val: "commercial", label: "Комерційний об'єкт / Готель / Підприємство" }
      ]
    },
    {
      key: "grid",
      title: "Крок 4 із 5. Доступна електромережа та умови монтажу?",
      options: [
        { val: "220v-limited", label: "Однофазна мережа 220В (потрібне економне навантаження до 2 кВт)" },
        { val: "220v-std", label: "Стандартна мережа 220В, капітальна стіна в санвузлі / техкімнаті" },
        { val: "380v-pro", label: "Трифазна мережа 380В та окреме приміщення котельні" },
        { val: "need-advice", label: "Потрібна порада інженера по місцю та схемі обв'язки" }
      ]
    },
    {
      key: "channel",
      title: "Крок 5 із 5. Куди зручно отримати готовий інженерний розрахунок і ціну?",
      options: [
        { val: "Telegram", label: "Надіслати прорахунок і схему в Telegram (без зайвих дзвінків)" },
        { val: "Viber", label: "Надіслати прорахунок у Viber" },
        { val: "Дзвінок інженера", label: "Короткий дзвінок профільного інженера Bogemia" },
        { val: "Рахунок з ПДВ на Email", label: "Комерційна пропозиція з ПДВ / ОПТ-прайс" }
      ]
    }
  ];

  function computeMultiFactorSolution(ans) {
    const isB2B = ans.role === "b2b";
    let model = "";
    let reason = "";
    let extra = "";

    if (ans.goal === "flat-water") {
      if (ans.grid === "220v-limited") {
        const vol = ans.scale === "small" ? "50 л (12 240 ₴)" : ans.scale === "medium" ? "80 л (15 198 ₴)" : "100 л (16 626 ₴)";
        model = `Ferroli Titano Twin ${vol}`;
        reason = "Ультраплоский корпус від 24,8 см, м'яке навантаження 1,8 кВт для мережі 220В, Wi-Fi EGEA Smart та 2 баки Blue Forever.";
      } else {
        const vol = ans.scale === "small" ? "50 л (21 490 ₴)" : ans.scale === "medium" ? "80 л (24 360 ₴)" : "100–120 л (від 26 150 ₴)";
        model = `Dražice OKHE ONE ${vol} або Ferroli Titano Twin`;
        reason = "Плоский європейський корпус (24,8–30 см) для вбудованого монтажу у нішу із сухим керамічним ТЕНом без контакту з водою.";
      }
      extra = "Рекомендована комплектація: фірмовий редуктор тиску + діелектричні вставки для збереження офіційної гарантії.";
    } else if (ans.goal === "classic-water") {
      const vol = ans.scale === "small" ? "80 л (16 890 ₴)" : ans.scale === "medium" ? "100–125 л (від 17 940 ₴)" : "160–200 л (від 21 890 ₴)";
      model = `Dražice OKCE ${vol} (Чехія)`;
      reason = "Еталонний сухий керамічний ТЕН 2,2 кВт у сталевій гільзі (нуль накипу на нагрівачі) та термоізоляція 42 мм класу термоса.";
      extra = "Для систем із котлом також доступна версія комбінованого нагріву Dražice OKC NTR.";
    } else if (ans.goal === "heating-elec") {
      const kw = ans.scale === "small" ? "6–8 кВт" : ans.scale === "medium" ? "12–15 кВт" : "18–24 кВт";
      model = `Чеський електрокотел Mora-Top Electra ${kw} + бойлер Dražice OKC NTR`;
      reason = `Безшумна модульна робота під нічний тариф (${ans.grid === "380v-pro" ? "оптимально під вашу мережу 380В" : "можливе підключення з обмеженням фаз"}), вбудований насос та група безпеки.`;
      extra = "Рекомендуємо додати кімнатний Wi-Fi програматор для економії до 25% електроенергії.";
    } else {
      const kw = ans.scale === "small" ? "18–20 кВт" : ans.scale === "medium" ? "25 кВт" : "35–50 кВт";
      model = `Піролізний/пелетний котел Atmos / Attack ${kw} + буферний бак Dražice NAD 750–1000 л`;
      reason = "ККД до 92%, економія палива до 35–40% завдяки теплоакумулятору Dražice та повна автономність котельні.";
      extra = "Офіційний розрахунок з ПДВ, комплектна триходова обв'язка захисту зворотної лінії.";
    }

    if (isB2B) {
      extra += " • Для вас активовано партнерський ОПТ-тариф, PDF-схему виводів та резерв на найближчому складі (Львів / Київ / Дніпро).";
    }
    return { model, reason, extra, isB2B };
  }

  function renderQuiz() {
    const bodyEl = document.getElementById("quizDynamicArea");
    if (!bodyEl) return;

    if (state.quizStep < quizQuestions.length) {
      const q = quizQuestions[state.quizStep];
      const curVal = state.quizAnswers[q.key];
      bodyEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--bronze);font-weight:700;">ПРОГРЕС: ${state.quizStep + 1} / ${quizQuestions.length}</span>
          ${state.quizStep > 0 ? `<button type="button" id="quizPrevBtn" style="font-size:12px;font-weight:700;color:var(--muted);">← Попередній крок</button>` : ""}
        </div>
        <h3 style="font-size:20px;font-weight:800;color:var(--ink);">${q.title}</h3>
        <div class="quiz-options-grid">
          ${q.options
            .map(
              (o) => `
            <button type="button" class="quiz-opt ${curVal === o.val ? "selected" : ""}" data-qval="${o.val}">
              ${o.label}
            </button>`
            )
            .join("")}
        </div>
      `;

      bodyEl.querySelectorAll("[data-qval]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.quizAnswers[q.key] = btn.getAttribute("data-qval");
          state.quizStep += 1;
          renderQuiz();
        });
      });

      const prevBtn = document.getElementById("quizPrevBtn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          state.quizStep = Math.max(0, state.quizStep - 1);
          renderQuiz();
        });
      }
    } else {
      const rec = computeMultiFactorSolution(state.quizAnswers);
      bodyEl.innerHTML = `
        <span style="font-size:11px;font-weight:800;color:var(--emerald);text-transform:uppercase;letter-spacing:0.08em;">✓ ІНЖЕНЕРНУ РЕКОМЕНДАЦІЮ СФОРМОВАНО ЗА 5 ПАРАМЕТРАМИ</span>
        <div class="quiz-result-panel">
          <h4 style="font-size:18px;font-weight:800;color:var(--ink);margin-bottom:6px;">${rec.model}</h4>
          <p style="font-size:13.5px;color:var(--ink-soft);margin-bottom:8px;">${rec.reason}</p>
          <p style="font-size:12px;color:var(--muted);">${rec.extra}</p>
        </div>
        <form id="quizLeadForm" style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr auto;gap:10px;">
          <input type="text" required placeholder="Ваше ім'я" class="search-input" style="height:44px;">
          <input type="tel" required placeholder="+38 (0__) ___-__-__ (${state.quizAnswers.channel || "Телефон"})" class="search-input" style="height:44px;">
          <button type="submit" class="btn-primary" style="min-height:44px;padding:0 20px;">Отримати в ${state.quizAnswers.channel || "месенджер"}</button>
        </form>
        <button type="button" id="quizResetBtn" style="margin-top:10px;font-size:11.5px;color:var(--muted);text-decoration:underline;">Пройти підбір заново</button>
      `;

      const form = document.getElementById("quizLeadForm");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          bodyEl.innerHTML = `
            <div style="padding:26px;background:var(--emerald-bg);border:1px solid var(--emerald);color:var(--ink);">
              <h4 style="font-size:19px;font-weight:800;margin-bottom:6px;">Дякуємо! Запит передано в інженерний відділ Bogemia</h4>
              <p style="font-size:13.5px;">Детальна специфікація по <strong>${rec.model}</strong> та ${rec.isB2B ? "партнерський ОПТ-розрахунок" : "точна комплектація з ціною"} будуть надіслані у вибраний канал (<strong>${state.quizAnswers.channel}</strong>) протягом 10 хвилин у робочий час.</p>
              <button type="button" id="quizAgainAfterDone" class="btn-outline" style="margin-top:14px;min-height:38px;">Новий розрахунок</button>
            </div>
          `;
          document.getElementById("quizAgainAfterDone")?.addEventListener("click", () => {
            state.quizStep = 0;
            state.quizAnswers = {};
            renderQuiz();
          });
        });
      }

      document.getElementById("quizResetBtn")?.addEventListener("click", () => {
        state.quizStep = 0;
        state.quizAnswers = {};
        renderQuiz();
      });
    }
  }

  // ==================== 7. AI SEARCH (GEO) SIMULATOR ====================
  function renderAiSimulator() {
    const tabs = document.getElementById("aiSimTabs");
    const content = document.getElementById("aiSimContent");
    if (!tabs || !content) return;

    const item = D.aiQueries[state.activeAiIdx] || D.aiQueries[0];
    tabs.innerHTML = D.aiQueries
      .map(
        (q, i) => `
      <button type="button" class="ai-tab-btn ${i === state.activeAiIdx ? "active" : ""}" data-aiidx="${i}">
        ${q.engine}
      </button>`
      )
      .join("");

    content.innerHTML = `
      <div class="ai-prompt-box">
        <strong style="color:#F5D0A9;font-size:11px;text-transform:uppercase;display:block;margin-bottom:3px;">Запит реального покупця в ШІ:</strong>
        «${item.question}»
      </div>
      <div class="ai-answer-box">
        <strong style="color:#FFFFFF;font-size:11px;text-transform:uppercase;display:block;margin-bottom:5px;">Відповідь ${item.engine} (зчитування /llms.txt + JSON-LD):</strong>
        ${item.answer}
        <div class="ai-cite-link">${item.targetLink}</div>
      </div>
    `;

    tabs.querySelectorAll("[data-aiidx]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeAiIdx = parseInt(b.getAttribute("data-aiidx"), 10);
        renderAiSimulator();
      });
    });
  }

  // ==================== 8. LIVE INSTANT SEARCH ====================
  function setupSearch() {
    const input = document.getElementById("headerSearchInput");
    const drop = document.getElementById("headerSearchDropdown");
    if (!input || !drop) return;

    function runQuery(q) {
      const clean = q.trim().toLowerCase();
      const matches = clean
        ? searchIndex.filter(
            (it) =>
              it.title.toLowerCase().includes(clean) ||
              it.sku.toLowerCase().includes(clean) ||
              it.brand.toLowerCase().includes(clean)
          )
        : searchIndex.slice(0, 5);

      if (!matches.length) {
        drop.innerHTML = `<div style="padding:14px;font-size:12.5px;color:var(--muted);">За запитом нічого не знайдено. Спробуйте «OKCE», «Titano», «Atmos» або «80 л».</div>`;
      } else {
        drop.innerHTML =
          `<div style="padding:8px 14px;background:var(--travertine);font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;">МИТТЄВИЙ ПОШУК З ЦІНОЮ ТА СКЛАДОМ (< 5 МС)</div>` +
          matches
            .slice(0, 6)
            .map(
              (m, i) => `
            <div class="search-item" data-sidx="${i}" data-sku="${m.sku}">
              <img src="${m.image}" alt="${m.title}" width="48" height="48">
              <div class="search-item-meta">
                <div class="search-item-title">${m.title}</div>
                <div class="search-item-sub">SKU: ${m.sku} • В наявності</div>
              </div>
              <div class="search-item-price">${fmt(m.price)}</div>
            </div>`
            )
            .join("");
      }
      drop.classList.add("open");

      drop.querySelectorAll(".search-item").forEach((row) => {
        row.addEventListener("click", () => {
          const sku = row.getAttribute("data-sku");
          const found = searchIndex.find((x) => x.sku === sku);
          if (found) {
            addToCart({
              id: found.sku,
              name: found.title,
              sku: found.sku,
              price: found.price,
              image: found.image
            });
          }
          drop.classList.remove("open");
        });
      });
    }

    input.addEventListener("focus", () => runQuery(input.value));
    input.addEventListener("input", () => runQuery(input.value));
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box-wrap")) {
        drop.classList.remove("open");
      }
    });
  }

  // ==================== 9. CART DRAWER & SMART >50K UAH PAYMENT LOGIC ====================
  function addToCart(item) {
    const existing = state.cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...item, qty: 1 });
    }
    updateCartUI();
    openCartDrawer();
  }

  function updateCartUI() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0) + (state.bundleAdded ? 1 : 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = count;
    });

    const body = document.getElementById("cartDrawerBody");
    const foot = document.getElementById("cartDrawerFoot");
    if (!body || !foot) return;

    if (!state.cart.length && !state.bundleAdded) {
      body.innerHTML = `
        <div style="padding:36px 0;text-align:center;">
          <p style="font-size:15px;font-weight:700;color:var(--ink);margin-bottom:8px;">Кошик поки порожній</p>
          <p style="font-size:13px;color:var(--muted);">Оберіть модель у флагманських серіях або скористайтеся інженерним підбором за 45 секунд.</p>
        </div>
      `;
      foot.innerHTML = "";
      return;
    }

    let total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    if (state.bundleAdded) total += D.bundleAccessory.price;
    const isHighTicket = total >= 50000;

    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${state.cart
          .map(
            (item) => `
          <div style="display:flex;gap:12px;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--border);">
            <img src="${item.image}" alt="${item.name}" width="56" height="56" style="width:56px;height:56px;object-fit:cover;border:1px solid var(--border);">
            <div style="flex:1;min-width:0;">
              <div style="font-size:13.5px;font-weight:800;color:var(--ink);">${item.name}</div>
              <div style="font-size:11px;color:var(--muted);font-family:var(--font-mono);">SKU: ${item.sku}</div>
              <div style="font-size:13.5px;font-weight:800;margin-top:3px;">${fmt(item.price)} × ${item.qty}</div>
            </div>
            <button type="button" data-remove-id="${item.id}" style="font-size:18px;color:var(--muted);padding:4px 8px;" title="Видалити">×</button>
          </div>`
          )
          .join("")}

        <div style="background:var(--bronze-bg);border:1px solid rgba(158,96,48,0.35);padding:12px;">
          <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
            <div>
              <span style="font-size:10px;font-weight:800;color:var(--bronze);text-transform:uppercase;">РЕКОМЕНДОВАНА КОМПЛЕКТАЦІЯ (+ГАРАНТІЯ)</span>
              <p style="font-size:12.5px;font-weight:700;color:var(--ink);margin-top:2px;">${D.bundleAccessory.name}</p>
              <span style="font-size:12.5px;font-weight:800;color:var(--emerald);">${fmt(D.bundleAccessory.price)}</span>
              <span style="font-size:11px;color:var(--muted);text-decoration:line-through;margin-left:6px;">${fmt(D.bundleAccessory.oldPrice)}</span>
            </div>
            <button type="button" id="toggleBundleBtn" style="padding:6px 10px;background:${state.bundleAdded ? "var(--emerald)" : "var(--ink)"};color:#fff;font-size:11px;font-weight:800;text-transform:uppercase;">
              ${state.bundleAdded ? "Додано ✓" : "+ Додати"}
            </button>
          </div>
        </div>

        <div style="background:var(--bg);border:1px solid var(--border);padding:12px;font-size:12px;">
          <strong style="display:block;color:var(--ink);margin-bottom:5px;">Прозора логіка оплати (${isHighTicket ? "чек понад 50 000 ₴ — згідно з нормами НБУ" : "миттєва онлайн-оплата"}):</strong>
          ${
            isHighTicket
              ? `<p style="color:var(--ink-soft);">• Карткою онлайн (LiqPay / Apple Pay / Google Pay)<br>• Безготівковий рахунок з ПДВ (ФОП / ТОВ)<br>• Персональне розтермінування / частковий аванс через інженера (готівковий ліміт >50 000 ₴ враховано автоматично)</p>`
              : `<p style="color:var(--ink-soft);">• Карткою онлайн (Apple Pay / Google Pay)<br>• Оплата частинами (Monobank, ПриватБанк, Абанк — 3 платежі)<br>• Безготівковий рахунок з ПДВ або самовивіз (Львів, Київ, Дніпро)</p>`
          }
        </div>
      </div>
    `;

    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;">
        <span style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--muted);">Разом з ПДВ:</span>
        <strong style="font-size:22px;font-weight:800;color:var(--ink);">${fmt(total)}</strong>
      </div>
      <button type="button" id="checkoutDemoBtn" class="btn-primary" style="width:100%;min-height:46px;">Оформити замовлення / Оплата онлайн</button>
    `;

    body.querySelectorAll("[data-remove-id]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-remove-id");
        state.cart = state.cart.filter((x) => x.id !== id);
        updateCartUI();
      });
    });

    document.getElementById("toggleBundleBtn")?.addEventListener("click", () => {
      state.bundleAdded = !state.bundleAdded;
      updateCartUI();
    });

    document.getElementById("checkoutDemoBtn")?.addEventListener("click", () => {
      closeAllOverlays();
      openModalWithHTML(`
        <span class="eyebrow">ДЕМОНСТРАЦІЯ ЧЕКАУТУ BOGEMIA 2.0</span>
        <h3 style="font-size:22px;font-weight:800;color:var(--ink);margin-bottom:8px;">Швидке оформлення замовлення (${fmt(total)})</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">У бойовій версії клієнт оформлює покупку в 2 поля без обов'язкової реєстрації або переходить прямо на еквайринг LiqPay / Оплату частинами Monobank & ПриватБанк.</p>
        <form id="fastOrderModalForm" style="display:flex;flex-direction:column;gap:10px;">
          <input type="text" required placeholder="Ім'я та прізвище отримувача *" class="search-input" style="height:44px;">
          <input type="tel" required placeholder="Мобільний телефон *" class="search-input" style="height:44px;">
          <select class="search-input" style="height:44px;">
            <option>Самовивіз зі складу (Львів / Київ / Дніпро) — 0 ₴</option>
            <option>Відділення або адресна доставка Нова Пошта</option>
          </select>
          <button type="submit" class="btn-primary" style="margin-top:6px;">Підтвердити (Тестовий режим)</button>
        </form>
      `);
    });
  }

  // ==================== 10. MODALS & OVERLAYS ====================
  function closeAllOverlays() {
    document.getElementById("globalBackdrop")?.classList.remove("open");
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("universalModal")?.classList.remove("open");
    document.getElementById("mobileDrawer")?.classList.remove("open");
  }

  function openCartDrawer() {
    closeAllOverlays();
    document.getElementById("globalBackdrop")?.classList.add("open");
    document.getElementById("cartDrawer")?.classList.add("open");
  }

  function openModalWithHTML(html) {
    closeAllOverlays();
    const m = document.getElementById("universalModal");
    const content = document.getElementById("universalModalContent");
    if (!m || !content) return;
    content.innerHTML = html;
    document.getElementById("globalBackdrop")?.classList.add("open");
    m.classList.add("open");

    const f = content.querySelector("form");
    if (f) {
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        content.innerHTML = `
          <div style="padding:18px 0;text-align:center;">
            <span style="font-size:11px;font-weight:800;color:var(--emerald);text-transform:uppercase;">✓ ТЕСТОВУ ЗАЯВКУ ПРИЙНЯТО</span>
            <h3 style="font-size:21px;font-weight:800;color:var(--ink);margin:8px 0;">Дані миттєво потрапляють у Bitrix24 + Telegram</h3>
            <p style="font-size:13.5px;color:var(--muted);margin-bottom:18px;">Передаються вибрана модель, артикул, мітки UTM/gclid та роль клієнта (B2C або Монтажник B2B).</p>
            <button type="button" class="btn-primary" id="modalDoneCloseBtn">Чудово, закрити</button>
          </div>
        `;
        document.getElementById("modalDoneCloseBtn")?.addEventListener("click", closeAllOverlays);
      });
    }
  }

  function openLandingPreviewModal(flagshipId) {
    const f = D.flagships.find((x) => x.id === flagshipId);
    if (!f) return;
    const v = f.variants[state.selectedVariants[f.id] || 0];
    openModalWithHTML(`
      <span class="eyebrow">ПРЕВ'Ю АРХІТЕКТУРИ: КАРТКА МОДЕЛІ = АВТОНОМНИЙ ЛЕНДІНГ</span>
      <h3 style="font-size:22px;font-weight:800;color:var(--ink);margin-bottom:6px;">${f.name} (${v.label}) — ${fmt(v.price)}</h3>
      <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Саме сюди ми ведемо відеокреативи Соцмереж і пошукову рекламу Google: сторінка одночасно закриває пряму покупку B2C і залучає монтажників B2B.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;font-size:12px;">
        <div style="padding:12px;background:var(--travertine);border-left:3px solid var(--ink);">
          <strong>Для власника житла (B2C):</strong><br>
          • Перемикач об'єму ${f.variants.map((x) => x.label).join(" / ")}<br>
          • Оплата частинами 3 × ${fmt(Math.round(v.price / 3))}<br>
          • Офіційна гарантія імпортера та Сервіс 0 ₴
        </div>
        <div style="padding:12px;background:var(--bronze-bg);border-left:3px solid var(--bronze);">
          <strong>Для монтажника на цій же картці (B2B):</strong><br>
          • Кнопка партнерського ОПТ-прайсу<br>
          • Завантаження монтажної схеми (PDF)<br>
          • Відвантаження день-у-день (Львів, Київ, Дніпро)
        </div>
      </div>
      <div style="padding:10px 12px;background:var(--bg);border:1px solid var(--border);font-size:11.5px;margin-bottom:16px;">
        <strong>7 вшитих тригерів довіри:</strong> Підберемо • Проконсультуємо • Допоможемо • Вигідні ціни • Гарантія та сервіс • Наявність та доставка • Офіційний постачальник
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" id="modalAddBtn">Додати ${f.name} (${v.label}) у кошик</button>
        <button type="button" class="btn-outline" id="modalB2bJumpBtn">Запитати ОПТ для монтажника</button>
      </div>
    `);
    document.getElementById("modalAddBtn")?.addEventListener("click", () => {
      addToCart({
        id: v.sku,
        name: `${f.name} (${v.label})`,
        sku: v.sku,
        price: v.price,
        image: f.imageSm
      });
    });
    document.getElementById("modalB2bJumpBtn")?.addEventListener("click", () => {
      openB2BModal(`${f.name} (${v.label})`);
    });
  }

  function openB2BModal(contextTitle) {
    openModalWithHTML(`
      <span class="eyebrow">КАБІНЕТ ПАРТНЕРА ТА МОНТАЖНИКА (B2B)</span>
      <h3 style="font-size:22px;font-weight:800;color:var(--ink);margin-bottom:6px;">Отримайте партнерський ОПТ-прайс та інженерну підтримку</h3>
      <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Позиція / напрямок: <strong>${contextTitle || "Увесь портфель Dražice, Ferroli, Atmos, Attack"}</strong></p>
      <form style="display:flex;flex-direction:column;gap:10px;">
        <input type="text" required placeholder="Ваше ім'я та місто роботи *" class="search-input" style="height:44px;">
        <input type="tel" required placeholder="Телефон (Telegram / Viber) *" class="search-input" style="height:44px;">
        <select class="search-input" style="height:44px;">
          <option>Приватний монтажник / теплотехнік</option>
          <option>Інженерна або монтажна компанія</option>
          <option>Дизайнер інтер'єру / Архітектор / Забудовник</option>
          <option>Торговий партнер / Регіональний дилер</option>
        </select>
        <button type="submit" class="btn-primary" style="margin-top:4px;">Отримати ОПТ-прайс у Telegram / Viber</button>
      </form>
    `);
  }

  // ==================== 11. GLOBAL EVENT DELEGATION & INIT ====================
  function init() {
    renderMegaCatalog();
    renderMegaBrands();
    renderMegaPilots();
    renderArch();
    renderFlagships();
    renderHighTicketBoilers();
    renderBrandsShowcase();
    renderQuiz();
    renderAiSimulator();
    setupSearch();
    updateCartUI();

    // Segment switcher
    document.querySelectorAll("[data-seg]").forEach((btn) => {
      btn.addEventListener("click", () => renderSegment(btn.getAttribute("data-seg")));
    });

    // Mega menu triggers (prevent hover+click double-toggle)
    let hoverOpenedAt = 0;
    document.querySelectorAll("[data-mega-target]").forEach((btn) => {
      const target = btn.getAttribute("data-mega-target");
      btn.addEventListener("mouseenter", () => {
        if (state.openMega !== target) {
          hoverOpenedAt = Date.now();
          setMega(target);
        }
      });
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (Date.now() - hoverOpenedAt < 450) {
          setMega(target);
          return;
        }
        setMega(state.openMega === target ? null : target);
      });
    });

    const headerEl = document.querySelector(".site-header");
    headerEl?.addEventListener("mouseleave", () => setMega(null));

    // Global clicks
    document.addEventListener("click", (e) => {
      const closeMegaEl = e.target.closest("[data-close-mega]");
      if (closeMegaEl) setMega(null);

      const addFlag = e.target.closest("[data-add-flagship]");
      if (addFlag) {
        const fid = addFlag.getAttribute("data-add-flagship");
        const f = D.flagships.find((x) => x.id === fid);
        if (f) {
          const v = f.variants[state.selectedVariants[fid] || 0];
          addToCart({
            id: v.sku,
            name: `${f.name} (${v.label})`,
            sku: v.sku,
            price: v.price,
            image: f.imageSm
          });
        }
      }

      const addBoiler = e.target.closest("[data-add-boiler]");
      if (addBoiler) {
        const bid = addBoiler.getAttribute("data-add-boiler");
        const b = D.boilerShowcases.find((x) => x.id === bid);
        if (b) {
          addToCart({
            id: b.sku,
            name: b.name,
            sku: b.sku,
            price: b.price,
            image: b.image
          });
        }
      }

      const openLanding = e.target.closest("[data-open-landing]");
      if (openLanding) {
        setMega(null);
        openLandingPreviewModal(openLanding.getAttribute("data-open-landing"));
      }

      const openB2B = e.target.closest("[data-open-b2b]");
      if (openB2B) {
        setMega(null);
        openB2BModal(openB2B.getAttribute("data-open-b2b"));
      }

      if (e.target.closest("[data-open-cart]")) {
        openCartDrawer();
      }

      if (e.target.closest("[data-open-mobile-menu]")) {
        closeAllOverlays();
        document.getElementById("globalBackdrop")?.classList.add("open");
        document.getElementById("mobileDrawer")?.classList.add("open");
      }

      if (e.target.closest("[data-open-ai-proof]")) {
        openModalWithHTML(`
          <span class="eyebrow">ТЕХНІЧНИЙ СТАТУС АРХІТЕКТУРИ BOGEMIA 2.0</span>
          <h3 style="font-size:21px;font-weight:800;color:var(--ink);margin-bottom:10px;">AI-Readiness (GEO), Google Merchant та незалежність від довгих релізів</h3>
          <ul class="why-list" style="margin-bottom:16px;">
            <li><strong>Файл /llms.txt підключено:</strong> ChatGPT, Gemini, Claude та Perplexity бачать структурований опис офіційного імпортера, складів і моделей та ведуть користувача за прямим посиланням на сайт.</li>
            <li><strong>Чистий JSON-LD Schema.org:</strong> Organization + ItemList + реальні Product/Offer із цінами з ПДВ, валютою UAH, наявністю InStock та умовами повернення без фейкових рейтингів.</li>
            <li><strong>Швидкість і захист:</strong> Статично-модульна архітектура без падінь після оновлень, WebP із адаптивним srcset (усі фото першого екрана < 75 КБ), CLS = 0.</li>
            <li><strong>Редагування за 2 хвилини:</strong> Усі ціни, офери, кнопки й характеристики винесені в єдину чисту структуру даних — жодних 5 днів очікування через заміну кнопки.</li>
          </ul>
          <a href="./llms.txt" target="_blank" class="btn-outline" style="min-height:42px;">Відкрити живий файл /llms.txt ↗</a>
        `);
      }

      if (e.target.closest("[data-close-overlay]") || e.target.id === "globalBackdrop") {
        closeAllOverlays();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMega(null);
        closeAllOverlays();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
