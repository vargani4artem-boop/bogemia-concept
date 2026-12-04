(function () {
  const D = window.BOGEMIA_DATA;
  if (!D) return;

  const fmt = (n) => Number(n).toLocaleString("uk-UA") + " ₴";
  window.dataLayer = window.dataLayer || [];

  function trackEvent(eventName, payload) {
    window.dataLayer.push({ event: eventName, ...payload });
  }

  // Persistent cart across Homepage & Product Page
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("bogemia_demo_cart") || "[]");
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem("bogemia_demo_cart", JSON.stringify(cart));
    } catch (e) {}
  }

  // ==================== HEADER: CATALOG DROPDOWN & SEARCH ====================
  function renderHeaderDropdown() {
    const catEl = document.getElementById("headerDropCategories");
    const brEl = document.getElementById("headerDropBrands");
    if (catEl) {
      catEl.innerHTML = D.categories
        .map(
          (c) => `
        <a href="${c.href}" class="drop-cat-link" data-close-drop="1" ${c.isPreviewCategory ? `data-cat-preview="${c.id}"` : ""}>
          <strong style="font-size:14.5px;color:var(--ink);display:block;margin-bottom:4px;">${c.name} ${c.isPreviewCategory ? '<span style="font-size:11px;font-weight:600;color:var(--muted);">(прев\'ю)</span>' : ""}</strong>
          <span style="font-size:12px;color:var(--muted);">${c.seriesLinks.join(" · ")}</span>
        </a>`
        )
        .join("");
    }
    if (brEl) {
      brEl.innerHTML = D.manufacturers
        .map(
          (m) => `
        <li>
          <a href="${m.featuredHref || "./index.html#manufacturers"}" style="display:flex;justify-content:space-between;font-size:14px;" data-close-drop="1">
            <strong style="color:var(--ink);">${m.name}</strong>
            <span style="color:var(--muted);font-size:12.5px;">${m.country} →</span>
          </a>
        </li>`
        )
        .join("");
    }

    const btn = document.getElementById("catalogMenuBtn");
    const drop = document.getElementById("catalogDropdown");
    if (btn && drop) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = drop.classList.toggle("open");
        btn.classList.toggle("active", isOpen);
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest("#catalogDropdown") && !e.target.closest("#catalogMenuBtn") || e.target.closest("[data-close-drop]")) {
          drop.classList.remove("open");
          btn.classList.remove("active");
        }
      });
    }
  }

  function setupSearch() {
    const input = document.getElementById("siteSearchInput");
    const res = document.getElementById("siteSearchResults");
    if (!input || !res) return;

    function updateSearch(val) {
      const q = val.trim().toLowerCase();
      const items = q
        ? D.searchItems.filter((x) => x.name.toLowerCase().includes(q) || x.sku.toLowerCase().includes(q))
        : D.searchItems.slice(0, 5);

      if (!items.length) {
        res.innerHTML = `<div style="padding:14px;font-size:13px;color:var(--muted);">Нічого не знайдено. Спробуйте «Titano», «FT-TWIN-80» або «OKCE».</div>`;
      } else {
        res.innerHTML = items
          .slice(0, 6)
          .map(
            (it) => `
          <a href="${it.url}" class="search-row">
            <img src="${it.img}" alt="${it.name}" width="46" height="46">
            <div style="flex:1;min-width:0;">
              <div style="font-size:13.5px;font-weight:700;color:var(--ink);">${it.name}</div>
              <div style="font-size:11.5px;color:var(--muted);font-family:var(--font-mono);">Артикул: ${it.sku}</div>
            </div>
            <strong style="font-size:13.5px;color:var(--ink);white-space:nowrap;">${fmt(it.price)}</strong>
          </a>`
          )
          .join("");
      }
      res.classList.add("open");
    }

    input.addEventListener("focus", () => updateSearch(input.value));
    input.addEventListener("input", () => updateSearch(input.value));
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) res.classList.remove("open");
    });
  }

  // ==================== HOMEPAGE RENDERING ====================
  function renderHomepage() {
    const seriesWrap = document.getElementById("homeSeriesGrid");
    if (seriesWrap) {
      seriesWrap.innerHTML = D.flagshipSeries
        .map(
          (s) => `
        <a href="${s.url}" class="series-card" ${s.isPreviewSeries ? `data-series-notice="${s.name}"` : ""}>
          <div class="series-photo">
            <img
              src="${s.image}"
              srcset="${s.imageSm} 480w, ${s.image} 800w"
              sizes="(max-width: 768px) 94vw, 31vw"
              alt="${s.name}"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="series-content">
            <span class="series-brand">${s.brand} · Об'єми: ${s.volumesText}</span>
            <h3 class="series-name">${s.name}</h3>
            <p class="series-distinction">${s.distinction}</p>
            <div class="series-foot">
              <span class="series-price">від ${fmt(s.priceFrom)}</span>
              <span class="series-arrow">${s.ctaLabel} →</span>
            </div>
          </div>
        </a>`
        )
        .join("");

      seriesWrap.querySelectorAll("[data-series-notice]").forEach((card) => {
        card.addEventListener("click", (e) => {
          e.preventDefault();
          const sName = card.getAttribute("data-series-notice");
          openSeriesPreviewModal(sName);
        });
      });
    }

    const catsWrap = document.getElementById("homeCategoriesGrid");
    if (catsWrap) {
      catsWrap.innerHTML = D.categories
        .map(
          (c) => `
        <a href="${c.href}" class="cat-card" ${c.isPreviewCategory ? `data-cat-preview="${c.id}"` : ""}>
          <img src="${c.image}" alt="${c.name}" width="400" height="240" loading="lazy" decoding="async">
          <div class="cat-card-body">
            <h3 class="cat-card-title">${c.name}</h3>
            <p class="cat-card-desc">${c.summary}</p>
            <span style="margin-top:auto;font-size:13px;font-weight:700;color:var(--ink);">${c.isPreviewCategory ? "Прев'ю розділу →" : "Перейти →"}</span>
          </div>
        </a>`
        )
        .join("");
    }

    const mfgWrap = document.getElementById("homeManufacturersGrid");
    if (mfgWrap) {
      mfgWrap.innerHTML = D.manufacturers
        .map(
          (m) => `
        <article class="mfg-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
              <span class="mfg-logo">${m.name}</span>
              <span style="font-size:12px;color:var(--accent);font-weight:700;">${m.country}</span>
            </div>
            <div style="font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;">${m.status}</div>
            <p style="font-size:13.5px;color:var(--muted);">${m.desc}</p>
          </div>
          <div style="padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--muted);">${m.lines}</span>
            <a href="${m.featuredHref || "#flagship-series"}" style="font-weight:700;color:var(--ink);">Серії →</a>
          </div>
        </article>`
        )
        .join("");
    }

    const blogWrap = document.getElementById("homeBlogGrid");
    if (blogWrap) {
      blogWrap.innerHTML = D.blogPosts
        .map((p) => {
          const linksHtml = p.links
            ? `<div style="display:flex;flex-wrap:wrap;gap:14px;">` +
              p.links
                .map(
                  (l) =>
                    `<a href="${l.href}" data-preview-series="${l.previewSeries}" style="font-size:13.5px;font-weight:700;color:var(--ink);border-bottom:1px solid var(--ink);padding-bottom:2px;">${l.label}</a>`
                )
                .join("") +
              `</div>`
            : `<a href="${p.modelHref}" style="font-size:13.5px;font-weight:700;color:var(--ink);border-bottom:1px solid var(--ink);align-self:flex-start;padding-bottom:2px;">${p.modelLabel}</a>`;

          return `
        <article class="blog-card">
          <div>
            <span class="kicker" style="margin-bottom:8px;">${p.tag}</span>
            <h3 style="font-size:18.5px;font-weight:700;color:var(--ink);line-height:1.3;margin-bottom:10px;">${p.title}</h3>
            <p style="font-size:14px;color:var(--muted);">${p.excerpt}</p>
          </div>
          ${linksHtml}
        </article>`;
        })
        .join("");

      blogWrap.querySelectorAll("[data-preview-series]").forEach((lnk) => {
        lnk.addEventListener("click", (e) => {
          e.preventDefault();
          openSeriesPreviewModal(lnk.getAttribute("data-preview-series"));
        });
      });
    }
  }

  // ==================== PRODUCT PAGE (FERROLI TITANO TWIN) ====================
  function initProductPage() {
    const titleEl = document.getElementById("pdpTitle");
    if (!titleEl) return;

    const prod = D.ferroliProduct;
    const params = new URLSearchParams(window.location.search);
    const urlSku = params.get("sku");
    const campaignSource = params.get("utm_source") || document.referrer || "direct";

    let currentIdx = prod.variants.findIndex((v) => v.sku.toLowerCase() === (urlSku || "").toLowerCase());
    if (currentIdx < 0) {
      currentIdx = prod.variants.findIndex((v) => v.default);
      if (currentIdx < 0) currentIdx = 1;
    }

    function applyVariant(idx, pushUrl) {
      currentIdx = idx;
      const v = prod.variants[idx];

      // Update URL for Merchant feed & direct sharing without page jump
      if (pushUrl && window.history && window.history.replaceState) {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("sku", v.sku);
        window.history.replaceState({}, "", nextUrl.toString());
      }

      document.title = `${v.fullName} — ТМ «Богемія»`;
      const bc = document.getElementById("pdpBreadcrumbName");
      if (bc) bc.textContent = v.fullName;

      titleEl.textContent = v.fullName;
      document.getElementById("pdpSkuText").textContent = v.sku;
      document.getElementById("pdpVolInline").textContent = v.volLabel;
      document.getElementById("pdpPrice").textContent = fmt(v.price);
      document.getElementById("pdpInstallment").textContent = `Оплата частинами: 3 × ${fmt(Math.round(v.price / 3))}`;
      document.getElementById("pdpStockDispatch").textContent = `${v.stockStatus} · ${v.dispatchText}`;
      document.getElementById("pdpB2bInlineSku").textContent = v.sku;
      document.getElementById("pdpWeightNote").textContent = v.weightFull;
      document.getElementById("specSectionSku").textContent = v.sku;

      // Mobile sticky bar
      const mbPrice = document.getElementById("mobBarPrice");
      const mbSku = document.getElementById("mobBarSku");
      if (mbPrice) mbPrice.textContent = fmt(v.price);
      if (mbSku) mbSku.textContent = `${v.volLabel} · ${v.sku}`;

      // SVG Blueprint labels
      const parts = v.dims.split("×").map((s) => s.trim());
      const svgCap = document.getElementById("svgModelCaption");
      const svgH = document.getElementById("svgHeightLabel");
      const svgW = document.getElementById("svgWidthLabel");
      const svgD = document.getElementById("svgDepthLabel");
      if (svgCap) svgCap.textContent = `${v.sku} (${v.dims})`;
      if (svgH && parts[0]) svgH.textContent = `В: ${parts[0]}`;
      if (svgW && parts[1]) svgW.textContent = `Ш: ${parts[1]} мм`;
      if (svgD) svgD.textContent = `Г: ${v.depthMm}`;

      // Auto-substitute B2B form
      const b2bAuto = document.getElementById("b2bAutoModelText");
      const b2bRo = document.getElementById("b2bReadonlyModel");
      const b2bHidSku = document.getElementById("b2bHiddenSku");
      const b2bHidSrc = document.getElementById("b2bHiddenSource");
      if (b2bAuto) b2bAuto.textContent = `${v.fullName} (Артикул: ${v.sku})`;
      if (b2bRo) b2bRo.value = `${v.fullName} · Артикул: ${v.sku}`;
      if (b2bHidSku) b2bHidSku.value = v.sku;
      if (b2bHidSrc) b2bHidSrc.value = campaignSource;

      // Volume Pills
      const volWrap = document.getElementById("pdpVolButtons");
      if (volWrap) {
        volWrap.innerHTML = prod.variants
          .map(
            (item, i) => `
          <button type="button" class="vol-pill ${i === idx ? "active" : ""}" data-vselect="${i}">
            ${item.volLabel}
          </button>`
          )
          .join("");
        volWrap.querySelectorAll("[data-vselect]").forEach((b) => {
          b.addEventListener("click", () => {
            const nextI = parseInt(b.getAttribute("data-vselect"), 10);
            applyVariant(nextI, true);
            trackEvent("select_variant", { sku: prod.variants[nextI].sku, volume: prod.variants[nextI].volLabel });
          });
        });
      }

      // Comparison Table
      const compBody = document.getElementById("pdpComparisonBody");
      if (compBody) {
        compBody.innerHTML = prod.variants
          .map(
            (item, i) => `
          <tr class="${i === idx ? "selected-row" : ""}" style="cursor:pointer;" data-comp-select="${i}">
            <td><strong>${item.volLabel}</strong> ${i === idx ? '<span style="font-size:11px;color:var(--accent);margin-left:6px;">(Обрано)</span>' : ""}</td>
            <td style="font-family:var(--font-mono);font-size:13px;">${item.sku}</td>
            <td>${item.v40}</td>
            <td style="font-family:var(--font-mono);font-size:13px;">${item.dims}</td>
            <td>${item.weightFull}</td>
            <td>${item.recommendedFor}</td>
            <td><strong>${fmt(item.price)}</strong></td>
          </tr>`
          )
          .join("");
        compBody.querySelectorAll("[data-comp-select]").forEach((row) => {
          row.addEventListener("click", () => {
            const nextI = parseInt(row.getAttribute("data-comp-select"), 10);
            applyVariant(nextI, true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        });
      }

      // Semantic HTML Spec Table
      const specsBody = document.getElementById("pdpSpecsTableBody");
      if (specsBody) {
        const rows = [
          ["Виробник / Походження бренду", "Ferroli (Італія) · Офіційний імпортер ТМ «Богемія»"],
          ["Артикул (SKU)", v.sku],
          ["Номінальний об'єм", v.nominalVol],
          ["Вихід змішаної води 40 °C (V40)", v.v40],
          ["Габаритні розміри (В × Ш × Г)", v.dims],
          ["Глибина корпусу", v.depthMm],
          ["Внутрішня конструкція", "2 сталеві баки зі склокерамічним покриттям Blue Forever"],
          ["Електрична потужність і мережа", v.power],
          ["Час нагріву першого душу", v.heatTimeFirst],
          ["Керування та Smart-функції", "Сенсорна панель + вбудований Wi-Fi модуль (додаток EGEA Smart)"],
          ["Орієнтація монтажу", v.mounting],
          ["Маса порожнього / заповненого водою", `${v.weightEmpty} / ${v.weightFull}`],
          ["Макс. робочий тиск / Клас захисту", "8 бар / IPX4"],
          ["Офіційна гарантія та сервіс", prod.warrantySummary]
        ];
        specsBody.innerHTML = rows
          .map(
            ([k, val]) => `
          <tr>
            <th scope="row" style="width:38%;color:var(--muted);font-weight:600;">${k}</th>
            <td style="font-weight:600;color:var(--ink);">${val}</td>
          </tr>`
          )
          .join("");
      }

      // Sync JSON-LD Product Schema in DOM
      const schemaEl = document.getElementById("pdpSchemaJson");
      if (schemaEl) {
        schemaEl.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: v.fullName,
          sku: v.sku,
          brand: { "@type": "Brand", name: "Ferroli" },
          description: prod.mainDistinction,
          offers: {
            "@type": "Offer",
            priceCurrency: "UAH",
            price: String(v.price),
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: "ТМ «Богемія»" }
          }
        });
      }
    }

    applyVariant(currentIdx, false);
    trackEvent("view_item", { sku: prod.variants[currentIdx].sku, source: campaignSource });

    // Gallery view switcher
    const mediaBox = document.getElementById("pdpMainMedia");
    document.querySelectorAll("[data-gallery-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-gallery-view]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-gallery-view");
        const v = prod.variants[currentIdx];
        if (mode === "photo1") {
          mediaBox.innerHTML = `<img src="./assets/img/ferroli-twin.webp" alt="${v.fullName}" width="800" height="600">`;
        } else if (mode === "photo2") {
          mediaBox.innerHTML = `<img src="./assets/img/hero-showroom.webp" alt="${v.fullName} у санвузлі" width="800" height="600">`;
        } else if (mode === "dims") {
          mediaBox.innerHTML = `
            <div style="aspect-ratio:4/3.1;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px;background:var(--sand);text-align:center;">
              <span class="kicker">Габарити обраного артикула ${v.sku}</span>
              <strong style="font-size:28px;color:var(--ink);font-family:var(--font-mono);margin:8px 0;">${v.dims}</strong>
              <p style="font-size:14.5px;color:var(--muted);max-width:420px;">Глибина корпусу лише <strong>${v.depthMm}</strong> — поміщається у стандартну сантехнічну шафу глибиною 30 см над інсталяцією.</p>
            </div>`;
        } else {
          mediaBox.innerHTML = `
            <div style="aspect-ratio:4/3.1;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px;background:var(--sand);text-align:center;">
              <span class="kicker">Двобакова архітектура Twin Tank</span>
              <strong style="font-size:22px;color:var(--ink);margin:8px 0;">Два баки з емаллю Blue Forever + 2 незалежні ТЕНи</strong>
              <p style="font-size:14.5px;color:var(--muted);max-width:440px;">Перший бак виходить на робочу температуру вже від ${v.heatTimeFirst}, забезпечуючи стабільний потік теплої води (${v.v40}) без змішування з холодною струминою.</p>
            </div>`;
        }
      });
    });

    // Buy buttons (Desktop + Mobile bar)
    function buySelected() {
      const v = prod.variants[currentIdx];
      addItemToCart({
        sku: v.sku,
        name: v.fullName,
        price: v.price,
        img: "./assets/img/ferroli-twin-sm.webp"
      });
    }
    document.getElementById("pdpBuyBtn")?.addEventListener("click", buySelected);
    document.getElementById("mobBarBuyBtn")?.addEventListener("click", buySelected);

    // Consult with auto-substituted model (Trigger «Проконсультуємо»)
    function openModelConsult(reasonPrefix) {
      const v = prod.variants[currentIdx];
      openModal(`
        <span class="kicker">${reasonPrefix}</span>
        <h3 style="font-size:21px;font-weight:700;color:var(--ink);margin-bottom:8px;">${v.fullName}</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">Артикул <strong>${v.sku}</strong> підставлено у звернення автоматично — інженер одразу відповість по розмірах ніші, підключенню та наявності.</p>
        <form data-lead-modal="consult" style="display:flex;flex-direction:column;gap:10px;">
          <input type="text" required placeholder="Ваше ім'я *" class="search-field" style="height:44px;">
          <input type="tel" required placeholder="Телефон (Telegram / Viber) *" class="search-field" style="height:44px;">
          <button type="submit" class="btn-dark" style="min-height:46px;margin-top:4px;">Запитати консультацію</button>
        </form>
      `);
    }

    document.getElementById("pdpConsultBtn")?.addEventListener("click", () => openModelConsult("Консультація по обраній моделі"));
    document.getElementById("requestSizingHelpBtn")?.addEventListener("click", () => openModelConsult("Підбір об'єму під ваш об'єкт"));
    document.getElementById("askMountingEngineerBtn")?.addEventListener("click", () => openModelConsult("Питання інженеру з підключення"));

    // On-demand video load (Zero initial network cost)
    const videoBox = document.getElementById("videoOnDemandBox");
    videoBox?.addEventListener("click", () => {
      const v = prod.variants[currentIdx];
      videoBox.innerHTML = `
        <div style="width:100%;height:100%;background:#111;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;">
          <span style="font-size:12px;color:#E7C3A0;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:8px;">Відеоплеєр завантажено за запитом</span>
          <strong style="font-size:18px;margin-bottom:10px;">Сюжет серії Ferroli Titano Twin (${v.volLabel})</strong>
          <p style="font-size:13.5px;color:#D6D3CD;max-width:440px;">Сюди підключається затверджений відеоролик у реальній ніші: демонстрація глибини ${v.depthMm}, навішування на планку та доступу знизу для сервісу.</p>
        </div>
      `;
    });

    // B2B Inline Form Submit
    const b2bForm = document.getElementById("pdpB2bForm");
    const b2bSuccess = document.getElementById("pdpB2bSuccess");
    if (b2bForm && b2bSuccess) {
      b2bForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const v = prod.variants[currentIdx];
        trackEvent("generate_lead_b2b", { sku: v.sku, source: campaignSource });
        b2bForm.style.display = "none";
        b2bSuccess.style.display = "block";
        b2bSuccess.innerHTML = `
          <strong style="display:block;font-size:16px;color:var(--ink);margin-bottom:6px;">Заявку монтажника відправлено</strong>
          Партнерський запит по <strong>${v.fullName} (Артикул: ${v.sku})</strong> передано відповідальному менеджеру B2B із джерелом переходу (<code>${campaignSource}</code>).
        `;
      });
    }
  }

  // ==================== CART & DIALOG MODALS ====================
  function addItemToCart(item) {
    const found = cart.find((x) => x.sku === item.sku);
    if (found) found.qty += 1;
    else cart.push({ ...item, qty: 1 });
    saveCart();
    renderCart();
    trackEvent("add_to_cart", { sku: item.sku, price: item.price });
    openCart();
  }

  function renderCart() {
    const totalQty = cart.reduce((s, x) => s + x.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = totalQty;
    });

    const box = document.getElementById("cartItemsContainer");
    const foot = document.getElementById("cartSummaryFooter");
    if (!box || !foot) return;

    if (!cart.length) {
      box.innerHTML = `<p style="padding:32px 0;text-align:center;color:var(--muted);font-size:14.5px;">Кошик порожній.</p>`;
      foot.innerHTML = "";
      return;
    }

    const sum = cart.reduce((s, x) => s + x.price * x.qty, 0);
    box.innerHTML = cart
      .map(
        (it) => `
      <div style="display:flex;gap:12px;align-items:center;padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid var(--border);">
        <img src="${it.img}" alt="${it.name}" width="56" height="56" style="width:56px;height:56px;object-fit:cover;border:1px solid var(--border);">
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:700;color:var(--ink);">${it.name}</div>
          <div style="font-size:11.5px;color:var(--muted);font-family:var(--font-mono);">Артикул: ${it.sku}</div>
          <div style="font-size:14px;font-weight:700;margin-top:4px;">${fmt(it.price)} × ${it.qty}</div>
        </div>
        <button type="button" data-del-sku="${it.sku}" style="font-size:20px;color:var(--muted);padding:4px 8px;">×</button>
      </div>`
      )
      .join("");

    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
        <span style="font-size:13.5px;color:var(--muted);">Разом з ПДВ:</span>
        <strong style="font-size:22px;color:var(--ink);">${fmt(sum)}</strong>
      </div>
      <button type="button" id="cartCheckoutBtn" class="btn-dark" style="width:100%;min-height:48px;">Оформити замовлення</button>
    `;

    box.querySelectorAll("[data-del-sku]").forEach((b) => {
      b.addEventListener("click", () => {
        const sku = b.getAttribute("data-del-sku");
        cart = cart.filter((x) => x.sku !== sku);
        saveCart();
        renderCart();
      });
    });

    document.getElementById("cartCheckoutBtn")?.addEventListener("click", () => {
      openModal(`
        <span class="kicker">Оформлення покупки</span>
        <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Замовлення на суму ${fmt(sum)}</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">Оберіть зручний спосіб доставки й оплати (Карткою онлайн, Оплата частинами або рахунок із ПДВ).</p>
        <form data-lead-modal="purchase" style="display:flex;flex-direction:column;gap:10px;">
          <input type="text" required placeholder="Ім'я та прізвище отримувача *" class="search-field" style="height:44px;">
          <input type="tel" required placeholder="Телефон *" class="search-field" style="height:44px;">
          <select class="search-field" style="height:44px;">
            <option>Нова Пошта (відділення або кур'єр)</option>
            <option>Самовивіз зі складу: Львів / Київ / Дніпро</option>
          </select>
          <select class="search-field" style="height:44px;">
            <option>Карткою онлайн (Apple Pay / Google Pay)</option>
            <option>Оплата частинами (Monobank / ПриватБанк / Абанк)</option>
            <option>Безготівковий рахунок із ПДВ</option>
          </select>
          <button type="submit" class="btn-dark" style="min-height:48px;margin-top:6px;">Підтвердити замовлення</button>
        </form>
      `);
    });
  }

  function openSeriesPreviewModal(seriesName) {
    const s = D.flagshipSeries.find((x) => x.name === seriesName) || D.flagshipSeries[1];
    openModal(`
      <span class="kicker">Прев'ю сторінки серії · ${s.brand}</span>
      <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">${s.name}</h3>
      <p style="font-size:14.5px;color:#2F2D2A;margin-bottom:10px;">${s.distinction}</p>
      <p style="font-size:13.5px;color:var(--muted);margin-bottom:18px;">
        Доступні об'єми: <strong>${s.volumesText}</strong> · Роздрібна ціна з ПДВ: <strong>від ${fmt(s.priceFrom)}</strong>.<br>
        Повноцінна окрема сторінка серії запускається за єдиним шаблоном товарної сторінки після погодження концепту.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn-dark" data-open-b2b-modal="Запит по серії ${s.name}" style="min-height:46px;">Запитати наявність / ОПТ по ${s.name}</button>
        <button type="button" class="btn-ghost" data-close-all="1" style="min-height:46px;">Закрити прев'ю</button>
      </div>
    `);
  }

  function closeAll() {
    document.getElementById("backdrop")?.classList.remove("open");
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("mobNavDrawer")?.classList.remove("open");
    document.getElementById("dialogModal")?.classList.remove("open");
  }

  function openCart() {
    closeAll();
    document.getElementById("backdrop")?.classList.add("open");
    document.getElementById("cartDrawer")?.classList.add("open");
  }

  function openModal(html) {
    closeAll();
    const modal = document.getElementById("dialogModal");
    const body = document.getElementById("dialogModalBody");
    if (!modal || !body) return;
    body.innerHTML = html;
    document.getElementById("backdrop")?.classList.add("open");
    modal.classList.add("open");

    const form = body.querySelector("form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const kind = form.getAttribute("data-lead-modal");
        if (kind === "purchase") {
          trackEvent("purchase", { items: cart.map((c) => c.sku) });
          cart = [];
          saveCart();
          renderCart();
        }
        body.innerHTML = `
          <div style="padding:18px 0;text-align:center;">
            <span class="kicker" style="color:var(--ok);">Підтверджено</span>
            <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Дякуємо! Ваше звернення прийнято</h3>
            <p style="font-size:14px;color:var(--muted);margin-bottom:18px;">Відповідальний менеджер ТМ «Богемія» отримав вибраний артикул, ціну та контактні дані.</p>
            <button type="button" class="btn-dark" data-close-all="1" style="min-height:44px;">Закрити</button>
          </div>
        `;
      });
    }
  }

  // Global Listeners
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-cart]")) openCart();
    if (e.target.closest("[data-open-mob-nav]")) {
      closeAll();
      document.getElementById("backdrop")?.classList.add("open");
      document.getElementById("mobNavDrawer")?.classList.add("open");
    }
    if (e.target.closest("[data-close-all]") || e.target.id === "backdrop") closeAll();

    const catPrev = e.target.closest("[data-cat-preview]");
    if (catPrev) {
      e.preventDefault();
      const cid = catPrev.getAttribute("data-cat-preview");
      const cat = D.categories.find((x) => x.id === cid);
      if (cat) {
        openModal(`
          <span class="kicker">Прев'ю сторінки категорії</span>
          <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">${cat.name}</h3>
          <p style="font-size:14px;color:var(--muted);margin-bottom:14px;">У повному запуску цей розділ відкриває сторінку категорії з фільтрами за параметрами та швидким переходом до серій: <strong>${cat.seriesLinks.join(" · ")}</strong>.</p>
          <a href="./ferroli-titano-twin.html" class="btn-dark" style="min-height:46px;">Переглянути готову товарну сторінку (Ferroli Titano Twin) →</a>
        `);
      }
      return;
    }

    const b2bBtn = e.target.closest("[data-open-b2b-modal]");
    if (b2bBtn) {
      const ctx = b2bBtn.getAttribute("data-open-b2b-modal");
      openModal(`
        <span class="kicker">Партнерський відділ B2B</span>
        <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Умови співпраці та оптовий прайс</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">Залиште контакт для отримання закритого оптового прайсу та монтажної документації ТМ «Богемія».</p>
        <form data-lead-modal="b2b" style="display:flex;flex-direction:column;gap:10px;">
          <input type="hidden" value="${ctx}">
          <input type="text" required placeholder="Ваше ім'я та місто *" class="search-field" style="height:44px;">
          <input type="tel" required placeholder="Телефон (Telegram / Viber) *" class="search-field" style="height:44px;">
          <button type="submit" class="btn-dark" style="min-height:46px;margin-top:4px;">Відправити запит</button>
        </form>
      `);
    }

    const svcBtn = e.target.closest("[data-service-modal]");
    if (svcBtn) {
      const mode = svcBtn.getAttribute("data-service-modal");
      if (mode === "delivery") {
        openModal(`
          <span class="kicker">Службова інформація</span>
          <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:10px;">Доставка й оплата</h3>
          <p style="font-size:14px;color:var(--muted);margin-bottom:10px;"><strong>Відвантаження:</strong> зі складів у м. Львів, м. Київ та м. Дніпро перевізником Нова Пошта або безкоштовним самовивозом.</p>
          <p style="font-size:14px;color:var(--muted);"><strong>Оплата:</strong> карткою онлайн (Apple Pay / Google Pay), Оплата частинами (Monobank, ПриватБанк, Абанк), безготівковий рахунок із ПДВ.</p>
        `);
      } else {
        openModal(`
          <span class="kicker">Службова інформація</span>
          <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:10px;">Повернення та обмін</h3>
          <p style="font-size:14px;color:var(--muted);">Повернення або обмін товару належної якості здійснюється протягом <strong>14 календарних днів</strong> згідно із Законом України «Про захист прав споживачів» за умови збереження товарного вигляду, пломб та розрахункового документа.</p>
        `);
      }
    }

    const docBtn = e.target.closest("[data-doc-modal]");
    if (docBtn) {
      openModal(`
        <span class="kicker">Технічна документація</span>
        <h3 style="font-size:21px;font-weight:700;color:var(--ink);margin-bottom:10px;">Паспорт та монтажна схема Ferroli Titano Twin</h3>
        <p style="font-size:14px;color:var(--muted);margin-bottom:14px;">У робочій версії тут прикріплюється перевірений офіційний PDF-паспорт серії та шаблон розмітки кріплень у масштабі 1:1.</p>
        <button type="button" class="btn-dark" data-close-all="1" style="min-height:44px;">Зрозуміло</button>
      `);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  renderHeaderDropdown();
  setupSearch();
  renderHomepage();
  initProductPage();
  renderCart();
})();
