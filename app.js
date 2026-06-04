/* ============================================================
   AiLip — интерактив лендинга
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- ДАННЫЕ ---------------- */
  const ROLES = [
    { tag: "CEO",      name: "Руководитель",                          desc: "Стратегия, финальные решения, связи, поиск денег." },
    { tag: "CFO",      name: "Финансовый директор / Бухгалтер",       desc: "Учёт, налоги, касса, зарплата, контроль расходов." },
    { tag: "Sales",    name: "Коммерческий директор / Head of Sales", desc: "Поиск первых клиентов, переговоры, закрытие сделок." },
    { tag: "Product",  name: "Продакт-менеджер",                      desc: "Контроль разработки MVP, требования, приоритеты фич." },
    { tag: "CTO",      name: "Технический директор / Гл. инженер",    desc: "Технология и производство, выбор стека." },
    { tag: "CMO",      name: "Маркетолог",                            desc: "Привлечение трафика, лидогенерация, недорогие каналы." },
    { tag: "CX",       name: "Клиентский сервис / Онбордер",          desc: "Внедрение клиентов, техподдержка, обратная связь." },
    { tag: "HR",       name: "HR / Офис-менеджер",                    desc: "Подбор персонала, оргвопросы, адаптация новичков." }
  ];
  const ROLE_PRICE = 2000;
  const PACKAGE_PRICE = 8000;

  const PROGRAM = [
    ["10:00–11:00", "Бирюзовое управление по-русски"],
    ["11:00–12:00", "Искусственный интеллект для предпринимателя"],
    ["12:00–13:00", "Клиентократия: клиент — единственный босс"],
    ["13:00–14:30", "Обед + нетворкинг", "break"],
    ["14:30–15:30", "Стратегическое мышление в эпоху хаоса"],
    ["15:30–16:30", "Семейный бизнес и франчайзинг"],
    ["16:30–17:00", "Призовой розыгрыш на сцене", "prize"]
  ];

  const SPEAKERS = [
    ["Максим Бабаев", "Бирюзовое управление"],
    ["Александр Роздин", "ИИ в бизнесе"],
    ["Ринат Нигматуллин", "Клиентский опыт"],
    ["Татьяна Спурнова", "Стратегическое мышление"],
    ["Алексей Васильчук", "Семейный бизнес и франчайзинг"],
    ["Юрий Михайличенко", "Рынок франшиз"]
  ];

  const PRIZES = [
    { tag: "ПРИЗ 01", name: "Автомобиль Belgee S500", val: "~2 500 000 ₽", by: "Автоимпорт (Липецк)", img: "assets/belgee-s50.webp" },
    { tag: "ПРИЗ 02", name: "Путёвка в Китай", val: "100 000 ₽", by: "Турагентство «Треск»" },
    { tag: "ПРИЗ 03", name: "Аренда бизнес-помещения", val: "500 000 ₽", by: "Строительная компания" },
    { tag: "ПРИЗ 04", name: "Техника Apple", val: "~120 000 ₽", by: "iSpace (Липецк)" }
  ];

  const PRFUND = [
    ["🚗 Belgee S500", "Автоимпорт", "машина на сцене, фото, тест-драйв"],
    ["✈️ Путёвка в Китай", "Треск", "тур «Шанхай + Пекин, 5 дней»"],
    ["🏢 Аренда помещения", "Строительная компания", "6 месяцев аренды под бизнес"],
    ["📱 Техника Apple", "iSpace", "iPhone 16 / AirPods Max + сертификат"]
  ];

  const STATUS = [
    ["ok", "Автоимпорт", "Генеральный спонсор (приз)"],
    ["ok", "Треск", "Партнёр туристического приза"],
    ["ok", "iSpace", "Техно-партнёр (приз)"],
    ["wait", "Банк «Точка»", "Финансовый партнёр"],
    ["wait", "Яндекс Бизнес", "Технологический партнёр"],
    ["wait", "Правительство Липецкой обл.", "Информационный партнёр"]
  ];

  const MEDIA = [
    ["wait", "Бизнес-журнал «Липецк»", "СМИ"],
    ["wait", "Радио «Business FM Липецк»", "Радио"],
    ["wait", "Telegram «Бизнес Липецк»", "Канал"]
  ];

  const FAQ = [
    ["Как я получу PDF?", "После успешной оплаты на указанную почту придёт письмо с уникальной ссылкой на скачивание по купленным категориям."],
    ["Какие гарантии, что промпты работают?", "Промпты написаны под реальные задачи предпринимателей. Тестовый период — 14 дней, возврат по запросу."],
    ["Сколько билетов на конференцию я получу?", "При покупке любого набора промптов — 1 билет. При покупке пакета «Вся команда» (8 ролей) — 4 билета в подарок."],
    ["Можно купить промпты без участия в конференции?", "Да. Конференция — это бонус для покупателей, но вы можете просто пользоваться промптами."],
    ["Какой ИИ подходит для этих промптов?", "ChatGPT, YandexGPT, GigaChat, Claude — подойдёт любая современная языковая модель."],
    ["Как участвовать в розыгрыше призов?", "Зарегистрируйтесь на конференцию, получите именной браслет с номером на входе. Розыгрыш — в финале на сцене. Правила акции публикуются после подтверждения спонсорами."]
  ];

  /* ---------------- ХЕЛПЕРЫ ---------------- */
  const $  = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const fmt = (n) => n.toLocaleString("ru-RU") + " ₽";

  const selected = new Set();

  /* ---------------- РЕНДЕР: РОЛИ ---------------- */
  const grid = $("#rolesGrid");
  ROLES.forEach((r, i) => {
    const card = el("article", "role-card");
    card.dataset.idx = i;
    card.innerHTML = `
      <div class="role-card__top">
        <span class="role-card__tag">${r.tag}</span>
        <span class="role-card__no">${String(i + 1).padStart(2, "0")}</span>
      </div>
      <h3>${r.name}</h3>
      <p>${r.desc}</p>
      <div class="role-card__foot">
        <span class="role-card__price">${fmt(ROLE_PRICE)}</span>
        <button class="role-card__btn" type="button">
          <span class="role-card__check">✓ </span><span class="role-card__label">Купить</span><span class="role-card__check">В корзине</span>
        </button>
      </div>`;
    card.querySelector(".role-card__btn").addEventListener("click", () => toggleRole(i, card));
    grid.appendChild(card);
  });

  function toggleRole(i, card) {
    if (selected.has(i)) selected.delete(i); else selected.add(i);
    card.classList.toggle("selected", selected.has(i));
    updateCart();
  }

  /* ---------------- КОРЗИНА ---------------- */
  const bar = $("#orderBar");
  const barCount = $("#barCount");
  const barTotal = $("#barTotal");
  const summary = $("#orderSummary");

  function isFullTeam() { return selected.size === ROLES.length; }

  function updateCart() {
    const n = selected.size;
    const rawTotal = n * ROLE_PRICE;
    const full = isFullTeam();
    const total = full ? PACKAGE_PRICE : rawTotal;

    // нижняя плашка
    if (n > 0) {
      bar.classList.add("show");
      barCount.textContent = full ? "Пакет «Всё включено» · 8 ролей" : `Выбрано ролей: ${n}`;
      barTotal.innerHTML = full
        ? `${fmt(PACKAGE_PRICE)} <s>${fmt(rawTotal)}</s>`
        : fmt(total);
    } else {
      bar.classList.remove("show");
    }

    // блок «Ваш заказ»
    renderSummary(n, rawTotal, total, full);
  }

  function renderSummary(n, rawTotal, total, full) {
    if (n === 0) {
      summary.innerHTML = `<p class="lead" style="color:var(--muted)">Корзина пуста. Выберите роли в каталоге выше — итог появится здесь.</p>
        <a href="#roles" class="btn btn--ink" style="--bg:var(--ink);--fg:#fff;margin-top:18px;">К каталогу ролей →</a>`;
      return;
    }
    const items = [...selected].sort((a, b) => a - b).map(i =>
      `<div class="prfund__row"><span class="prfund__prize">${ROLES[i].name}</span><span class="prfund__who">${fmt(ROLE_PRICE)}</span></div>`
    ).join("");
    const tickets = full ? 4 : 1;
    summary.innerHTML = `
      <div class="prfund" style="margin-bottom:8px;">${items}</div>
      <div class="prfund__row" style="border-top:2px solid var(--ink);border-bottom:none;margin-top:6px;padding-top:16px;">
        <span class="prfund__prize" style="font-family:var(--display);font-weight:800;font-size:20px;">Итого</span>
        <span style="font-family:var(--display);font-weight:800;font-size:24px;">
          ${full ? `<span style="text-decoration:line-through;color:var(--muted);font-size:16px;margin-right:8px;">${fmt(rawTotal)}</span>` : ""}${fmt(total)}
        </span>
      </div>
      <p style="margin-top:14px;color:var(--muted);font-size:15px;">
        ${full ? "🎁 Пакет «Всё включено»: скидка 50% и <b>4 билета</b> на конференцию." : `Билетов на конференцию: <b>${tickets}</b>. Соберите все 8 ролей — получите скидку 50% и 4 билета.`}
      </p>`;
  }

  // кнопка «Выбрать пакет»
  $("#pickPackage").addEventListener("click", () => {
    ROLES.forEach((_, i) => selected.add(i));
    $$(".role-card").forEach(c => c.classList.add("selected"));
    updateCart();
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------------- РЕНДЕР: ПРОГРАММА ---------------- */
  const prog = $("#prog");
  PROGRAM.forEach(([time, name, mod]) => {
    const row = el("div", "prog__row" + (mod ? " " + mod : ""));
    row.innerHTML = `<span class="prog__time">${time}</span><span class="prog__name">${name}</span>`;
    prog.appendChild(row);
  });

  /* ---------------- РЕНДЕР: СПИКЕРЫ ---------------- */
  const spk = $("#speakers");
  SPEAKERS.forEach(([name, topic]) => {
    const row = el("div", "spk");
    row.innerHTML = `<div class="ph ph--dark spk__ph"></div><div><div class="spk__name">${name}</div><div class="spk__topic">${topic}</div></div>`;
    spk.appendChild(row);
  });

  /* ---------------- РЕНДЕР: ПРИЗЫ ---------------- */
  const pg = $("#prizesGrid");
  PRIZES.forEach(p => {
    const c = el("div", "prize");
    const media = p.img
      ? `<div class="prize__photo"><img src="${p.img}" alt="${p.name}"></div>`
      : `<div class="ph ph--dark"><span class="ph__tag">ФОТО:<br>${p.name}</span></div>`;
    c.innerHTML = `
      ${media}
      <div class="prize__no">${p.tag}</div>
      <h4>${p.name}</h4>
      <div class="prize__val">${p.val}</div>
      <div class="prize__by">${p.by}</div>`;
    pg.appendChild(c);
  });

  /* ---------------- РЕНДЕР: ПРИЗОВОЙ ФОНД ---------------- */
  const pf = $("#prfund");
  PRFUND.forEach(([prize, who, what]) => {
    const r = el("div", "prfund__row");
    r.innerHTML = `<span class="prfund__prize">${prize}<br><span style="color:var(--muted);font-weight:400;font-size:13px;">${what}</span></span><span class="prfund__who">${who}</span>`;
    pf.appendChild(r);
  });

  /* ---------------- РЕНДЕР: СТАТУС ПАРТНЁРОВ ---------------- */
  function renderStatus(target, rows) {
    const box = $(target);
    rows.forEach(([st, name, role]) => {
      const r = el("div", "status-row");
      const pill = st === "ok"
        ? `<span class="status-pill ok">✓ Подтверждён</span>`
        : `<span class="status-pill wait">⏳ Согласование</span>`;
      r.innerHTML = `${pill}<span class="status-row__name">${name}</span><span class="status-row__role">${role}</span>`;
      box.appendChild(r);
    });
  }
  renderStatus("#statusList", STATUS);
  renderStatus("#mediaList", MEDIA);

  /* ---------------- РЕНДЕР: FAQ ---------------- */
  const faq = $("#faq");
  FAQ.forEach(([q, a], i) => {
    const item = el("div", "faq__item");
    item.innerHTML = `
      <button class="faq__q" type="button" aria-expanded="false">
        <span>${q}</span><span class="faq__icon"></span>
      </button>
      <div class="faq__a"><div class="faq__a-in">${a}</div></div>`;
    const btn = item.querySelector(".faq__q");
    const panel = item.querySelector(".faq__a");
    btn.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".faq__item").forEach(it => {
        it.classList.remove("open");
        it.querySelector(".faq__a").style.maxHeight = null;
        it.querySelector(".faq__q").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
    faq.appendChild(item);
  });

  /* ---------------- МОБИЛЬНОЕ МЕНЮ ---------------- */
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("#mobileMenu a").forEach(a => a.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  /* ---------------- ФОРМЫ ---------------- */
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  function validate(form) {
    let ok = true;
    $$("input[required]", form).forEach(inp => {
      let bad = false;
      if (inp.type === "checkbox") bad = !inp.checked;
      else if (inp.type === "email") bad = !isEmail(inp.value.trim());
      else bad = inp.value.trim() === "";
      inp.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    return ok;
  }

  // регистрация
  const regForm = $("#regForm");
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(regForm)) return;
    const name = regForm.elements.name.value.trim();
    $("#regSuccessName").textContent = `Спасибо, ${name}!`;
    regForm.style.display = "none";
    $("#regSuccess").classList.add("show");
  });

  // заказ
  const orderForm = $("#orderForm");
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (selected.size === 0) {
      document.getElementById("roles").scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (!validate(orderForm)) return;
    orderForm.style.display = "none";
    $("#orderSuccess").classList.add("show");
    bar.classList.remove("show");
  });

  // снимать invalid при вводе
  $$("input").forEach(inp => inp.addEventListener("input", () => inp.classList.remove("invalid")));

  /* ---------------- АКТИВНЫЙ ПУНКТ МЕНЮ + РЕВИЛ ---------------- */
  const sections = ["roles", "package", "conference", "sponsors", "faq"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = $$(".nav__links a");

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  // reveal
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revealer.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  $$(".reveal").forEach(r => revealer.observe(r));

  // инициализация корзины (пустая)
  updateCart();

  /* ---------------- АВТО-ПОДГОНКА ЗАГОЛОВКА HERO (всегда 1 строка) ---------------- */
  const heroH1 = $(".hero h1");
  const heroLines = $$(".hero__line", heroH1 || document);
  function fitHero() {
    if (!heroH1 || !heroLines.length) return;
    const avail = heroH1.clientWidth;
    if (!avail) return;
    const REF = 100;                       // эталонный размер для замера
    heroH1.style.fontSize = REF + "px";
    let maxW = 0;
    heroLines.forEach(l => { maxW = Math.max(maxW, l.scrollWidth); });
    if (!maxW) return;
    let size = REF * (avail * 0.99) / maxW; // чтобы самая длинная строка влезла
    size = Math.min(size, 50);              // потолок на больших экранах
    heroH1.style.fontSize = size.toFixed(2) + "px";
    // подзаголовок — ровно по ширине заголовка
    const sub = $(".hero__sub");
    if (sub) {
      const lineW = (maxW * size / REF);
      sub.style.maxWidth = Math.round(lineW) + "px";
    }
  }
  fitHero();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHero);
  let fitT;
  window.addEventListener("resize", () => { clearTimeout(fitT); fitT = setTimeout(fitHero, 80); });
})();
