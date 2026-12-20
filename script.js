(function () {
  const C = window.PORTFOLIO.common;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ----------------------------------------------------------
     Interface strings (chrome around the content): everything
     that isn't project/profile data lives here, in French and
     English, keyed the same way on both sides.
  ---------------------------------------------------------- */
  const STRINGS = {
    fr: {
      "skip": "Aller aux projets",
      "nav.about": "À propos", "nav.featured": "Projet phare", "nav.projects": "Projets",
      "nav.skills": "Compétences", "nav.experience": "Expérience", "nav.formation": "Formation", "nav.contact": "Contact",
      "aria.github": "Profil GitHub", "aria.linkedin": "Profil LinkedIn", "aria.openMenu": "Ouvrir le menu",
      "aria.langSwitch": "Changer la langue du site (français / anglais)",
      "aria.themeSwitch": "Basculer entre le mode clair et le mode sombre",
      "cta.github": "GitHub", "cta.linkedin": "LinkedIn",
      "ask.label": "Cherchez dans mes projets par technologie ou domaine",
      "ask.placeholder": "RAG, Scala, vision, Power BI…",
      "scroll.label": "Défiler", "aria.scroll": "Défiler vers le projet phare",
      "hero.kicker": "En un coup d'œil", "hero.availabilityKicker": "Disponibilités",
      "hero.locLabel": "Localisation", "hero.remoteLabel": "Modalité", "hero.statusLabel": "Statut",
      "hero.metaSuffix": "sur GitHub",
      "stat.projects": "projets documentés", "stat.experience": "expériences professionnelles", "stat.certifications": "certifications",
      "chapter.about": "À propos", "chapter.projects": "Projets", "chapter.skills": "Compétences",
      "chapter.experience": "Expérience professionnelle", "chapter.formation": "Formation",
      "filter.all": "Tous",
      "project.codeSource": "Code source", "project.confidential": "Projet confidentiel",
      "project.codePrivate": "Code non public", "project.demo": "Démo en ligne",
      "others.summary": "Autres réalisations (développement web et logiciel)",
      "empty.message": "Aucun projet ne correspond à cette recherche. Essayez un terme plus large comme « python » ou effacez la recherche.",
      "learning.title": "Notions complémentaires, en cours d'approfondissement",
      "cert.title": "Certifications", "dist.title": "Distinctions",
      "contact.title": "Travaillons ensemble", "contact.email": "Écrire un e-mail",
      "contact.linkedin": "LinkedIn", "contact.github": "GitHub", "contact.cv": "Télécharger mon CV",
      "featured.demoBtn": "Essayer la démo", "featured.repoBtn": "Voir le code sur GitHub",
      "featured.defaultConfNote": "Projet confidentiel : code et données non publics.",
      "featured.metricsNote": "Mesuré sur le jeu de test du mémoire.",
      "foot.copy": (y, n) => `© ${y} ${n}. Site statique, hébergé gratuitement.`,
      "foot.signature": "Conçu et codé par CookieKOD.",
      "result.selected": (n) => `${n} projet${n > 1 ? "s" : ""} sélectionné${n > 1 ? "s" : ""}`,
      "result.forQuery": (n, q) => `${n} projet${n > 1 ? "s" : ""} pour « ${q} »`,
      "result.inCategory": (cat) => `dans « ${cat} »`,
    },
    en: {
      "skip": "Skip to projects",
      "nav.about": "About", "nav.featured": "Featured project", "nav.projects": "Projects",
      "nav.skills": "Skills", "nav.experience": "Experience", "nav.formation": "Education", "nav.contact": "Contact",
      "aria.github": "GitHub profile", "aria.linkedin": "LinkedIn profile", "aria.openMenu": "Open menu",
      "aria.langSwitch": "Switch site language (French / English)",
      "aria.themeSwitch": "Toggle light / dark mode",
      "cta.github": "GitHub", "cta.linkedin": "LinkedIn",
      "ask.label": "Search my projects by technology or domain",
      "ask.placeholder": "RAG, Scala, vision, Power BI…",
      "scroll.label": "Scroll", "aria.scroll": "Scroll to the featured project",
      "hero.kicker": "At a glance", "hero.availabilityKicker": "Availability",
      "hero.locLabel": "Location", "hero.remoteLabel": "Work mode", "hero.statusLabel": "Status",
      "hero.metaSuffix": "on GitHub",
      "stat.projects": "documented projects", "stat.experience": "professional experiences", "stat.certifications": "certifications",
      "chapter.about": "About", "chapter.projects": "Projects", "chapter.skills": "Skills",
      "chapter.experience": "Professional experience", "chapter.formation": "Education",
      "filter.all": "All",
      "project.codeSource": "Source code", "project.confidential": "Confidential project",
      "project.codePrivate": "Code not public", "project.demo": "Live demo",
      "others.summary": "Other work (web & software development)",
      "empty.message": "No project matches this search. Try a broader term like “python” or clear the search.",
      "learning.title": "Additional topics I'm currently deepening",
      "cert.title": "Certifications", "dist.title": "Distinctions",
      "contact.title": "Let's work together", "contact.email": "Send an email",
      "contact.linkedin": "LinkedIn", "contact.github": "GitHub", "contact.cv": "Download my CV",
      "featured.demoBtn": "Try the demo", "featured.repoBtn": "View the code on GitHub",
      "featured.defaultConfNote": "Confidential project: code and data are not public.",
      "featured.metricsNote": "Measured on the thesis test set.",
      "foot.copy": (y, n) => `© ${y} ${n}. Static site, hosted for free.`,
      "foot.signature": "Designed and hand-coded by CookieKOD — HTML, CSS & JS, no framework.",
      "result.selected": (n) => `${n} project${n > 1 ? "s" : ""} selected`,
      "result.forQuery": (n, q) => `${n} project${n > 1 ? "s" : ""} for “${q}”`,
      "result.inCategory": (cat) => `in “${cat}”`,
    },
  };
  const t = (key) => STRINGS[lang][key] ?? key;

  /* ----------------------------------------------------------
     Small icon system: one consistent line-icon family (stroke
     1.75, rounded caps, single accent dot) used for chapter
     markers and per-project illustrations.
  ---------------------------------------------------------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><circle cx="17.5" cy="17.5" r="3.5"/>',
    compass: '<circle cx="12" cy="12" r="9.5"/><path d="M15.2 8.8 13 13l-4.2 2.2L11 11l4.2-2.2Z" stroke-linejoin="round"/>',
    radar: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><path d="M12 3.5v2M20.5 12h-2M12 20.5v-2M3.5 12h2"/>',
    briefcase: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7"/><circle cx="12" cy="13.3" r="1.2" fill="currentColor" stroke="none"/>',
    cap: '<path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V17c0 1.4 2.7 3 6 3s6-1.6 6-3v-5.5"/><circle cx="20" cy="9.3" r=".9" fill="currentColor" stroke="none"/>',
    paperplane: '<path d="M21 3 3 10.5l7 2.6M21 3 13.6 21l-2.6-7.9M21 3l-10.4 10.6"/>',
    pulse: '<circle cx="12" cy="12" r="9.5"/><path d="M6.5 12h2l1.5-4 3 8 1.5-4h2.5" stroke-linejoin="round"/>',
    agents: '<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9.5 4.5h5"/><circle cx="9.3" cy="12.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.7" cy="12.3" r="1.1" fill="currentColor" stroke="none"/><path d="M9 15.5h6M2.5 11v3M21.5 11v3"/>',
    signature: '<path d="M3 17c2-5 4-7 5.5-5s-1 6 1 6 3-5 4.5-7 2.5 4 4 4 2-2 3.5-2"/><path d="M4 20.5h16" stroke-linecap="round"/>',
    network: '<circle cx="5" cy="5.5" r="2"/><circle cx="19" cy="5.5" r="2"/><circle cx="12" cy="18.5" r="2.4" fill="currentColor" stroke="none"/><path d="M6.6 6.8 10.8 17M17.4 6.8 13.2 17M7 5.5h10"/>',
    flask: '<path d="M9.5 3h5M10 3v6.2L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.2V3"/><path d="M7.5 15h9" /><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/>',
    funnel: '<path d="M3.5 4h17l-6.5 8v6l-4 2v-8L3.5 4Z" stroke-linejoin="round"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3 7.5 7.5 9 4.5-1.5 7.5-4.5 7.5-9V6L12 3Z" stroke-linejoin="round"/><path d="M9 12.2l2 2 4-4.4"/>',
    chart: '<path d="M4 20V10M11 20V4M18 20v-7" stroke-linecap="round"/><path d="M3 20.5h18" stroke-linecap="round"/>',
    digit: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9.5 8.5h5M9.5 12h5M9.5 15.5h3"/>',
    book: '<path d="M4 4.5h7a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4Z"/><path d="M20 4.5h-7a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h7Z"/>',
    cookie: '<path d="M12 3.2a8.8 8.8 0 1 0 8.6 10.6 3.3 3.3 0 0 1-3.7-4.4A3.3 3.3 0 0 1 12 3.2Z" stroke-linejoin="round"/><circle cx="9.3" cy="10.2" r="1" fill="currentColor" stroke="none"/><circle cx="13.6" cy="8.7" r=".8" fill="currentColor" stroke="none"/><circle cx="13.2" cy="13.4" r="1" fill="currentColor" stroke="none"/><circle cx="9.6" cy="14.6" r=".7" fill="currentColor" stroke="none"/>',
    pin: '<path d="M12 21.5s7-6.1 7-12A7 7 0 0 0 5 9.5c0 5.9 7 12 7 12Z" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.3"/>',
    laptop: '<rect x="3.5" y="5" width="17" height="11" rx="1.5"/><path d="M1.5 19.5h21l-2-3h-17Z" stroke-linejoin="round"/>',
    beacon: '<path d="M12 2.5v3M7.5 5.5 9 8M16.5 5.5 15 8"/><path d="M8 20.5h8l-1.3-9.5a2.7 2.7 0 0 0-5.4 0Z" stroke-linejoin="round"/>',
    github: '<path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.17.69-3.84-1.34-3.84-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17a10.9 10.9 0 0 1 5.73 0c2.18-1.48 3.14-1.17 3.14-1.17.63 1.58.23 2.75.12 3.04.73.8 1.16 1.82 1.16 3.06 0 4.37-2.67 5.33-5.21 5.62.41.36.77 1.06.77 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.2.66.79.55A10.53 10.53 0 0 0 23.5 12c0-6.27-5.23-11.5-11.5-11.5Z" fill="currentColor" stroke="none"/>',
    linkedin: '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" fill="currentColor" stroke="none"/>',
    mail: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/>',
    doc: '<path d="M6 2.5h8l5 5V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z"/><path d="M14 2.5V8h5"/>',
  };
  const svgIcon = (id, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">${ICONS[id] || ICONS.grid}</svg>`;

  // Gallery / video helpers
  const gallery = (imgs) => !imgs || !imgs.length ? "" :
    `<div class="gallery">${imgs.map((i) => `<a href="${esc(i.src)}" target="_blank" rel="noopener"><img src="${esc(i.src)}" alt="${esc(i.alt || "")}" loading="lazy" /></a>`).join("")}</div>`;
  const video = (v) => {
    if (!v) return "";
    const yt = v.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
    if (yt) return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="Démonstration vidéo" allowfullscreen loading="lazy"></iframe></div>`;
    return `<div class="video"><video src="${esc(v)}" controls preload="metadata"></video></div>`;
  };

  /* ----------------------------------------------------------
     Language state. Persisted best-effort in localStorage;
     falls back to French if storage is unavailable or empty.
  ---------------------------------------------------------- */
  let lang = "fr";
  try {
    const saved = localStorage.getItem("portfolio-lang");
    if (saved === "fr" || saved === "en") lang = saved;
  } catch (e) { /* storage unavailable: default to French */ }

  let D = window.PORTFOLIO[lang];
  let all = [];
  let categories = [];
  let activeCategory = "all";
  const list = $("#project-list");
  const input = $("#query");

  function hl(text, q) {
    const tx = esc(text);
    if (!q) return tx;
    const words = q.split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return tx;
    const src = norm(tx);
    const marks = [];
    words.forEach((w) => { let i = 0; while ((i = src.indexOf(w, i)) !== -1) { marks.push([i, i + w.length]); i += w.length; } });
    if (!marks.length) return tx;
    marks.sort((a, b) => a[0] - b[0]);
    let out = "", last = 0;
    marks.forEach(([a, b]) => { if (a < last) return; out += tx.slice(last, a) + "<mark>" + tx.slice(a, b) + "</mark>"; last = b; });
    return out + tx.slice(last);
  }

  function render(qRaw) {
    const q = norm(qRaw.trim());
    const words = q.split(/\s+/).filter(Boolean);
    const shown = all.filter((p) => words.every((w) => p.hay.includes(w)) && (activeCategory === "all" || p.category === activeCategory));
    list.innerHTML = shown.map((p) => `
      <li class="project">
        <div class="project-top">
          <span class="project-icon">${svgIcon(p.icon || "grid", 20)}</span>
          <span class="project-year">${esc(p.year)}</span>
        </div>
        <h3>${hl(p.name, q)}</h3>
        <p class="summary">${hl(p.summary, q)}</p>
        <ul class="stack" aria-label="Technologies">${p.stack.map((s) => `<li>${hl(s, q)}</li>`).join("")}</ul>
        ${video(p.video)}${gallery(p.images)}
        <div class="project-links">
          ${p.confidential ? `<span class="nolink">${t("project.confidential")}</span>` : p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${t("project.codeSource")}</a>` : `<span class="nolink">${t("project.codePrivate")}</span>`}
          ${p.extra ? `<a href="${esc(p.extra.url)}" target="_blank" rel="noopener">${esc(p.extra.label)}</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${t("project.demo")}</a>` : ""}
        </div>
      </li>`).join("");
    $("#empty").hidden = shown.length > 0;
    const catLabel = activeCategory !== "all" ? (categories.find((c) => c.id === activeCategory) || {}).label : null;
    let countText;
    if (q) {
      countText = t("result.forQuery")(shown.length, qRaw.trim());
      if (catLabel) countText += ` ${t("result.inCategory")(catLabel)}`;
    } else if (catLabel) {
      countText = `${shown.length} ${t("result.inCategory")(catLabel)}`;
    } else {
      countText = t("result.selected")(all.length);
    }
    $("#result-count").textContent = countText;
    document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(norm(c.dataset.q) === q)));
  }

  /* ---------------- Rendu complet pour une langue donnée ---------------- */
  function applyStrings() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.documentElement.lang = lang;
  }

  function renderContent() {
    D = window.PORTFOLIO[lang];
    applyStrings();

    /* Bandeau défilant (dupliqué pour une boucle continue et sans à-coup) */
    const marquee = D.marquee || [];
    if (marquee.length) {
      const items = marquee.map((m) => `<span>${esc(m)}</span><span class="marquee-dot" aria-hidden="true">✦</span>`).join("");
      $("#marquee-track").innerHTML = items + items;
    }

    /* Identité / header */
    $("#hero-name").textContent = C.name;
    $("#hero-title-text").textContent = D.title;
    $("#hero-pitch").textContent = D.pitch;
    $("#hero-meta").textContent = `${C.handle} ${t("hero.metaSuffix")}`;
    $("#hero-loc").textContent = D.location;
    if (D.availability) {
      $("#hero-availability-text").textContent = D.availability;
      $("#hero-availability").hidden = false;
    }

    /* Disponibilités (hero card) */
    const av = D.disponibilite;
    if (av) {
      const rows = [
        [t("hero.locLabel"), av.loc, "pin"],
        [t("hero.remoteLabel"), av.remote, "laptop"],
        [t("hero.statusLabel"), av.status, "beacon"],
      ];
      $("#hero-availability-list").innerHTML = rows.map(([label, value, icon]) => `
        <li><span class="avail-icon">${svgIcon(icon, 16)}</span><span><b>${esc(label)}</b><span>${esc(value)}</span></span></li>
      `).join("");
    }

    /* À propos */
    const about = D.about || [];
    if (about.length) {
      $("#about-body").innerHTML = about.map((p) => `<p>${esc(p)}</p>`).join("");
    }

    /* Hero at-a-glance stats */
    const projectCount = D.projects.length;
    const heroStats = [
      { b: String(projectCount + 1), s: t("stat.projects") },
      { b: D.experience && D.experience.length ? String(D.experience.length) : "—", s: t("stat.experience") },
      { b: D.certifications ? String(D.certifications.length) : "—", s: t("stat.certifications") },
    ];
    $("#hero-stats").innerHTML = heroStats.map((s) => `<li><b>${esc(s.b)}</b><span>${esc(s.s)}</span></li>`).join("");

    /* Projet phare */
    const F = D.featured;
    $("#korai").innerHTML = `
      <div class="featured-inner">
        <div class="featured-grid">
          <div>
            <p class="featured-ctx">${esc(F.context)}</p>
            <h2 id="korai-title">${esc(F.name)}</h2>
            <p class="featured-sub">${esc(F.subtitle)}</p>
            <p class="featured-summary">${esc(F.summary)}</p>
            ${F.confidential ? `<p class="conf-note glass"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span>${esc(F.confidentialNote || t("featured.defaultConfNote"))}</span></p>` : ""}
            <ul class="points">${F.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            <ul class="stack" aria-label="Technologies">${F.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <div class="btn-row">
              ${F.demo ? `<a class="btn btn-void" href="${esc(F.demo)}" target="_blank" rel="noopener">${t("featured.demoBtn")}</a>` : ""}
              ${F.repo && !F.confidential ? `<a class="btn btn-void-ghost" href="${esc(F.repo)}" target="_blank" rel="noopener">${t("featured.repoBtn")}</a>` : ""}
              ${F.publicPost && F.publicPost.url ? `<a class="btn btn-void-ghost" href="${esc(F.publicPost.url)}" target="_blank" rel="noopener">${esc(F.publicPost.label)}</a>` : ""}
            </div>
          </div>
          <div class="metrics glass" role="list" aria-label="Résultats mesurés">
            ${F.metrics.map((m) => `<div class="metric" role="listitem"><b>${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join("")}
            <p class="metrics-note">${t("featured.metricsNote")}</p>
          </div>
          ${F.video || (F.images && F.images.length) ? `<div class="featured-media">${video(F.video)}${gallery(F.images)}</div>` : ""}
        </div>
      </div>`;

    /* Projets : filtres + recherche */
    all = D.projects.map((p) => ({ ...p, hay: norm([p.name, p.summary, p.tags.join(" "), p.stack.join(" ")].join(" ")) }));
    categories = D.categories || [];
    activeCategory = "all";
    if (categories.length) {
      const tabs = [{ id: "all", label: t("filter.all") }, ...categories];
      $("#filter-tabs").innerHTML = tabs.map((c) => {
        const count = c.id === "all" ? all.length : all.filter((p) => p.category === c.id).length;
        return `<button type="button" class="filter-tab" data-cat="${esc(c.id)}" aria-pressed="${c.id === "all"}">${esc(c.label)} <span class="filter-tab-count">${count}</span></button>`;
      }).join("");
    } else {
      $("#filter-tabs").innerHTML = "";
    }
    input.value = "";
    render("");
    $("#others").innerHTML = D.others.map((o) => `<li><a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.name)}</a></li>`).join("");

    /* Compétences : chaque technologie est sa propre pastille */
    $("#skills").innerHTML = D.skills.map((g) => `<div><h3>${esc(g.group)}</h3><div class="pill-row">${g.items.map((it) => `<span class="pill">${esc(it)}</span>`).join("")}</div></div>`).join("");
    const learning = D.learning || [];
    $("#learning-wrap").hidden = !learning.length;
    if (learning.length) $("#learning").innerHTML = learning.map((l) => `<li>${esc(l)}</li>`).join("");

    /* Expérience & formation */
    const tlItem = (it) => `<li><span class="tl-when">${esc(it.when)}</span><div class="tl-what">${esc(it.what)}</div><div class="tl-where">${esc(it.where)}</div></li>`;
    $("#experience-list").innerHTML = (D.experience || []).map(tlItem).join("");
    $("#formation-list").innerHTML = (D.education || []).map(tlItem).join("");

    const certs = D.certifications || [];
    $("#certs").hidden = !certs.length;
    if (certs.length) $("#certs").innerHTML = certs.map((c) => `<li><b>${esc(c.name)}</b><span>${esc(c.by || "")}</span></li>`).join("");

    const dist = D.distinctions || [];
    $("#distinctions-wrap").hidden = !dist.length;
    if (dist.length) $("#distinctions").innerHTML = dist.map((c) => `<li><b>${esc(c.name)}</b><span>${esc(c.note || "")}</span></li>`).join("");

    /* Contact */
    $("#contact-note").textContent = D.contactNote || "";
    const L = C.links, c = [];
    if (L.email) c.push(`<a href="mailto:${esc(L.email)}">${svgIcon("mail", 17)}<span>${t("contact.email")}</span></a>`);
    if (L.linkedin) c.push(`<a href="${esc(L.linkedin)}" target="_blank" rel="noopener">${svgIcon("linkedin", 17)}<span>${t("contact.linkedin")}</span></a>`);
    if (L.github) c.push(`<a href="${esc(L.github)}" target="_blank" rel="noopener">${svgIcon("github", 17)}<span>${t("contact.github")}</span></a>`);
    if (L.cv) c.push(`<a href="${esc(L.cv)}" download>${svgIcon("doc", 17)}<span>${t("contact.cv")}</span></a>`);
    $("#contact-links").innerHTML = c.join("");

    /* Footer */
    $("#foot").textContent = t("foot.copy")(new Date().getFullYear(), C.name);
    $("#foot-signature").textContent = t("foot.signature");
    const footLinks = [];
    if (L.github) footLinks.push(`<a href="${esc(L.github)}" target="_blank" rel="noopener" aria-label="GitHub">${svgIcon("github", 18)}</a>`);
    if (L.linkedin) footLinks.push(`<a href="${esc(L.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${svgIcon("linkedin", 18)}</a>`);
    if (L.email) footLinks.push(`<a href="mailto:${esc(L.email)}" aria-label="E-mail">${svgIcon("mail", 18)}</a>`);
    $("#foot-links").innerHTML = footLinks.join("");

    // Chapter marker icons (idempotent: safe to re-run)
    document.querySelectorAll(".chapter-icon[data-icon]").forEach((el) => { el.innerHTML = svgIcon(el.dataset.icon, 22); });
  }

  /* ---------------- Mise en place des écouteurs (une seule fois) ---------------- */
  function initOnce() {
    // Logotype: a small cookie mark + the handle split into its light
    // and bold run (e.g. "Cookie" + "KOD"), falling back to plain text
    // if the handle doesn't end in a capitalized run.
    const brandMatch = C.handle.match(/^(.*?)([A-Z]{2,})$/);
    $("#brand").innerHTML = brandMatch
      ? `<span class="brand-mark">${svgIcon("cookie", 22)}</span><span class="brand-word"><span class="brand-word-light">${esc(brandMatch[1])}</span><span class="brand-word-bold">${esc(brandMatch[2])}</span></span>`
      : `<span class="brand-mark">${svgIcon("cookie", 22)}</span><span class="brand-word">${esc(C.handle)}</span>`;

    const avEl = $("#avatar");
    if (C.avatar) { avEl.src = C.avatar; avEl.onerror = () => avEl.remove(); } else avEl.remove();

    [["#nav-github", C.links.github, "github", 18], ["#nav-linkedin", C.links.linkedin, "linkedin", 18],
     ["#hero-github", C.links.github, null, null], ["#hero-linkedin", C.links.linkedin, null, null]].forEach(([sel, url, icon, size]) => {
      const el = $(sel);
      if (!el) return;
      if (!url) { el.remove(); return; }
      el.href = url;
      if (icon) el.innerHTML = svgIcon(icon, size);
    });

    const suggestions = ["RAG", "Vision", "Agents", "Scala", "Power BI", "Machine learning"];
    $("#chips").innerHTML = suggestions.map((s) => `<button type="button" class="chip" data-q="${esc(s)}" aria-pressed="false">${esc(s)}</button>`).join("");
    $("#chips").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      const on = b.getAttribute("aria-pressed") === "true";
      input.value = on ? "" : b.dataset.q;
      render(input.value);
      if (!on) $("#projets").scrollIntoView({ block: "start" });
    });
    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") $("#projets").scrollIntoView({ block: "start" }); });

    $("#filter-tabs").addEventListener("click", (e) => {
      const b = e.target.closest(".filter-tab"); if (!b) return;
      activeCategory = b.dataset.cat;
      document.querySelectorAll(".filter-tab").forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.cat === activeCategory)));
      render(input.value);
    });

    /* Sélecteur de thème clair / sombre, choix explicite prioritaire
       sur la préférence système, posé tôt (script inline du <head>)
       pour éviter tout flash à l'affichage. */
    const themeBtn = $("#theme-switch");
    const currentTheme = () => document.documentElement.getAttribute("data-theme") || "light";
    themeBtn.setAttribute("aria-checked", String(currentTheme() === "dark"));
    themeBtn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      themeBtn.setAttribute("aria-checked", String(next === "dark"));
      try { localStorage.setItem("theme", next); } catch (e) { /* best-effort only */ }
      window.dispatchEvent(new CustomEvent("portfolio:theme", { detail: { theme: next } }));
    });

    /* Sélecteur de langue */
    const sw = $("#lang-switch");
    sw.setAttribute("aria-checked", String(lang === "en"));
    sw.addEventListener("click", () => {
      lang = lang === "fr" ? "en" : "fr";
      sw.setAttribute("aria-checked", String(lang === "en"));
      try { localStorage.setItem("portfolio-lang", lang); } catch (e) { /* best-effort only */ }
      renderContent();
    });

    /* Navigation mobile */
    const toggle = $("#nav-toggle"), nav = $("#primary-nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));

    /* Barre de progression de lecture */
    const progressBar = $("#progress-bar");
    let ticking = false;
    function updateProgress() {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (h.scrollTop / scrollable) * 100)) : 0;
      progressBar.style.width = pct + "%";
    }
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { updateProgress(); ticking = false; });
    }, { passive: true });
    updateProgress();

    /* Section active au défilement */
    const navLinks = document.querySelectorAll("a[data-nav]");
    const sections = Array.from(navLinks).map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
        });
      }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
      sections.forEach((s) => io.observe(s));
    }
  }

  initOnce();
  renderContent();
})();
