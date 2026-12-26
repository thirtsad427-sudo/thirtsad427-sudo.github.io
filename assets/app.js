"use strict";
/* Logique du site. Tout le texte vient de content.js.
   Sécurité : le texte passe par textContent (jamais innerHTML) et seuls les liens
   https:, mailto: et les fichiers du dossier assets/ sont acceptés. */
(() => {
  const D = window.PORTFOLIO, root = document.documentElement, $ = id => document.getElementById(id);
  let lang = root.lang === "en" ? "en" : "fr";

  /* ======================= Outils ======================= */
  const tr = v => (v && typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.fr) : v);
  const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), D);
  const fill = s => String(s ?? "").replace(/\{(\w+)\}/g, (_, k) => tr(D[k]) ?? "");
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const safe = u => { if (!u) return null; if (/^assets\/[\w./-]+$/.test(u)) return u;
    try { const p = new URL(u); return p.protocol === "https:" || p.protocol === "mailto:" ? p.href : null; } catch { return null; } };
  const link = (text, url, cls) => { const href = safe(url); if (!href) return null; const a = el("a", cls, text); a.href = href;
    if (href.startsWith("https:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; } return a; };
  const store = (k, v) => { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp01 = x => Math.max(0, Math.min(1, x));
  const mail = `mailto:${D.email}`;
  const handleOf = u => u.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
  const icon = (name, size = 20) => { const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), path = document.createElementNS(NS, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", size); svg.setAttribute("height", size); svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", ICONS[name]); path.setAttribute("fill", "none"); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "1.8");
    path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round"); svg.append(path); return svg; };
  /* Pictogrammes dessinés pour ce site (pas les logos officiels des marques) */
  const ICONS = {
    mail: "M3 6h18v12H3z M3 6l9 7 9-7",
    network: "M5 10v9 M5 5.5v.01 M10 19v-9 M10 14a4 4 0 0 1 8 0v5",
    code: "M9 7l-5 5 5 5 M15 7l5 5-5 5 M13 5l-2 14",
    camera: "M4 8h4l2-3h4l2 3h4v11H4z M12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    pin: "M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"
  };

  /* ======================= Thème et langue ======================= */
  const syncTheme = () => { const b = $("themeBtn"), label = tr(root.dataset.theme === "dark" ? D.ui.themeLight : D.ui.themeDark); b.setAttribute("aria-label", label); b.title = label; };
  $("themeBtn").addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store("theme", root.dataset.theme); syncTheme(); redraw(); });
  $("langBtn").addEventListener("click", () => { lang = lang === "fr" ? "en" : "fr"; root.lang = lang; store("lang", lang); render(); });
  const common = () => {
    document.querySelectorAll("[data-t]").forEach(n => { n.textContent = fill(tr(get(n.dataset.t))); });
    $("langCode").textContent = lang === "fr" ? "EN" : "FR";
    $("langBtn").setAttribute("aria-label", tr(D.ui.langSwitch)); $("langBtn").title = tr(D.ui.langSwitch); $("langBtn").lang = lang === "fr" ? "en" : "fr";
    syncTheme();
  };

  /* ======================= Page légale ======================= */
  if (document.body.dataset.page === "legal") {
    root.classList.remove("intro-on");
    var redraw = () => {};
    var render = () => {
      common(); document.title = tr(D.legal.title);
      const host = D.host.name ? [D.host.name, D.host.address, D.host.url].filter(Boolean).join(", ") : tr(D.legal.hostMissing);
      $("legalBody").replaceChildren(...D.legal.sections.map(([h, body]) => { const s = el("section");
        s.append(el("h2", "h3 text-2xl", tr(h)), el("p", "text-muted leading-relaxed", fill(tr(body).replace("{host}", host)))); return s; }));
      $("legalUpdated").textContent = `${tr(D.legal.updated)} ${new Date(D.updated).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" })}`;
    };
    render();
    return;
  }

  /* ======================= Accueil ======================= */
  const navLinks = () => D.ui.nav.map(([id, t]) => { const a = el("a", "navlink", tr(t)); a.href = `#${id}`; a.dataset.section = id; return a; });

  /* Texte qui s'écrit au fur et à mesure (seulement la phrase sous le nom). Une seule fois par visite. */
  const typing = { state: "idle", timer: 0 };
  const showTyped = () => {
    const full = tr(D.hero.typed);
    $("typedFull").textContent = full; $("typedGhost").textContent = full;
    if (typing.state !== "running") { $("typedLive").textContent = typing.state === "idle" ? "" : full; }
    else { clearTimeout(typing.timer); typing.state = "done"; $("typedLive").textContent = full; $("typedLive").classList.remove("typing"); }
  };
  const startTyping = () => {
    if (typing.state !== "idle") return;
    const full = tr(D.hero.typed), live = $("typedLive");
    if (reduced.matches) { typing.state = "done"; live.textContent = full; return; }
    typing.state = "running"; live.classList.add("typing"); let i = 0;
    const step = () => { i++; live.textContent = full.slice(0, i);
      if (i < full.length) typing.timer = setTimeout(step, /[.,]/.test(full[i - 1]) ? 220 : 32);
      else { typing.state = "done"; live.classList.remove("typing"); } };
    step();
  };

  /* Réseaux : des icônes seules ; le lien s'affiche au survol ou au clavier, et l'icône est attirée par le curseur */
  const socialRow = (host, withMail) => {
    const nets = [...(withMail ? [["mail", tr({ fr: "E-mail", en: "Email" }), D.email, mail]] : []),
      ["network", "LinkedIn", D.linkedin && handleOf(D.linkedin), D.linkedin],
      ["code", "GitHub", D.github && handleOf(D.github), D.github],
      ["camera", "Instagram", D.instagram && handleOf(D.instagram), D.instagram]].filter(n => safe(n[3]));
    const ul = el("ul", "social"), out = el("p", "social-url"); out.setAttribute("aria-live", "polite");
    nets.forEach(([ic, name, text, url]) => {
      const a = link("", url, "social-btn"); a.append(icon(ic, 22));
      a.setAttribute("aria-label", `${name} : ${text}${url.startsWith("https") ? ` (${tr(D.ui.linkOpens)})` : ""}`);
      const show = () => { out.textContent = `${name} : ${text}`; }, hide = () => { out.textContent = ""; };
      a.addEventListener("mouseenter", show); a.addEventListener("focus", show); a.addEventListener("mouseleave", hide); a.addEventListener("blur", hide);
      const li = el("li"); li.append(a); ul.append(li);
    });
    host.replaceChildren(ul, out);
  };

  const renderHero = () => {
    $("brandName").textContent = D.shortName; $("heroName").textContent = D.shortName;
    $("brandLink").setAttribute("aria-label", tr(D.ui.logoLabel));
    document.title = `${D.shortName} | ${tr(D.ui.tagline)}`;
    const desc = document.querySelector('meta[name="description"]'); if (desc && D.seo) desc.content = tr(D.seo.description);
    $("headline").textContent = tr(D.hero.headline);
    showTyped();
    const cv = $("cvBtn"); if (safe(D.cv)) { cv.href = D.cv; cv.textContent = tr(D.hero.ctaCv); cv.hidden = false; } else cv.hidden = true;
    socialRow($("heroSocial"), true);
    $("facts").replaceChildren(...D.hero.facts.map(([k, v]) => { const li = el("li"); li.append(el("span", null, tr(k)), el("small", null, tr(v))); return li; }));
    $("nav").replaceChildren(...navLinks());
    $("fabList").replaceChildren(...navLinks().map(a => { const l = el("li"); l.append(a); return l; }));
    $("fabBtn").setAttribute("aria-label", tr(fab.open ? D.ui.closeMenu : D.ui.menu));
    $("toTop").setAttribute("aria-label", tr(D.ui.top));
  };

  /* --- Menu déroulant (téléphone) --- */
  const fab = { open: false };
  const setFab = open => { fab.open = open; $("fabPanel").hidden = !open; $("fabBtn").setAttribute("aria-expanded", String(open));
    $("fabBtn").classList.toggle("is-open", open); $("fabBtn").setAttribute("aria-label", tr(open ? D.ui.closeMenu : D.ui.menu));
    if (open) $("fabList").querySelector("a")?.focus(); };
  $("fabBtn").addEventListener("click", () => setFab(!fab.open));
  $("fabList").addEventListener("click", e => { if (e.target.closest("a")) setFab(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && fab.open) { setFab(false); $("fabBtn").focus(); } });
  document.addEventListener("click", e => { if (fab.open && !e.target.closest(".fab")) setFab(false); });

  /* --- Section en cours de lecture : soulignée dans les deux menus --- */
  const spy = new IntersectionObserver(entries => entries.forEach(en => { if (!en.isIntersecting) return;
    document.querySelectorAll(".navlink").forEach(a => a.toggleAttribute("aria-current", a.dataset.section === en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  D.ui.nav.forEach(([id]) => $(id) && spy.observe($(id)));

  /* --- Projets et filtres --- */
  let filter = "all";
  const shown = () => D.projectList.filter(p => !p.hidden);
  const renderProjects = () => {
    const cats = ["all", ...new Set(shown().map(p => p.category))];
    $("filters").setAttribute("aria-label", tr({ fr: "Filtrer les projets", en: "Filter projects" }));
    $("filters").replaceChildren(...cats.map(c => { const b = el("button", "chip", c === "all" ? tr(D.ui.all) : tr(D.categories[c]));
      b.type = "button"; b.setAttribute("aria-pressed", String(c === filter)); b.addEventListener("click", () => { filter = c; renderProjects(); }); return b; }));
    $("projectList").replaceChildren(...shown().filter(p => filter === "all" || p.category === filter).map(p => {
      const art = el("article", "project");
      const cv = el("canvas"); cv.dataset.figure = p.figure; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", `${tr(D.ui.preview)} : ${tr(p.title)}`);
      const body = el("div", "flex flex-col flex-1 p-6");
      const meta = el("div", "flex flex-wrap items-center gap-2 mb-3");
      meta.append(el("span", `status ${p.status}`, tr(p.status === "done" ? D.ui.done : D.ui.planned)), el("span", "text-xs text-muted", `${tr(D.categories[p.category])} · ${tr(p.context)}`));
      const steps = el("dl", "steps mt-4");
      [["problem", p.problem], ["role", p.role], ["solution", p.solution], ["impact", p.impact]].forEach(([k, v]) => { if (tr(v)) steps.append(el("dt", null, tr(D.ui[k])), el("dd", null, tr(v))); });
      const stack = el("ul", "flex flex-wrap gap-2 mt-auto pt-2"); stack.setAttribute("aria-label", "Stack");
      p.stack.forEach(s => { const li = el("li"); li.append(el("span", "badge", tr(s))); stack.append(li); });
      const links = el("div", "flex flex-wrap gap-4 mt-5 text-sm font-semibold");
      [link(tr(D.ui.demo), p.demo), link(tr(D.ui.repo), p.repo)].filter(Boolean).forEach(a => links.append(a));
      body.append(meta, el("h3", "text-2xl", tr(p.title)), steps, stack);
      if (links.childElementCount) body.append(links);
      art.append(cv, body); return art;
    }));
    requestAnimationFrame(drawProjects);
  };
  const figOpts = f => (f ? { labels: f.labels ? tr(f.labels) : true, tokens: f.tokens && tr(f.tokens) } : { labels: false });
  const drawProjects = () => document.querySelectorAll("#projectList canvas").forEach(cv => {
    const f = D.figures.find(x => x.id === cv.dataset.figure);
    Figures.draw(cv, cv.dataset.figure, cv.dataset.figure === "bpmn" ? 0.62 : 1, { ...figOpts(f), animate: false });
  });

  /* --- Compétences : six cartes, une seule ouverte à la fois (clic, Entrée ou Espace) --- */
  let openSkill = -1;
  const syncSkills = () => document.querySelectorAll(".skill-card").forEach((c, i) => {
    const on = i === openSkill; c.classList.toggle("open", on);
    c.querySelector(".skill-head").setAttribute("aria-expanded", String(on)); });
  const dots = n => { const d = el("span", "dots"); d.setAttribute("aria-hidden", "true"); for (let i = 1; i <= 3; i++) d.append(el("i", i <= n ? "on" : "")); return d; };
  const renderSkills = () => {
    $("skills").replaceChildren(...D.skills.cards.map((c, i) => {
      const card = el("article", "skill-card"), head = el("button", "skill-head"), panel = el("div", "skill-panel");
      head.type = "button"; head.id = `sk-h-${i}`; head.setAttribute("aria-controls", `sk-p-${i}`);
      head.append(el("span", "skill-title", tr(c.title)), el("span", "skill-blurb", tr(c.blurb)));
      panel.id = `sk-p-${i}`; panel.setAttribute("role", "region"); panel.setAttribute("aria-labelledby", head.id);
      [3, 2, 1].filter(n => c.levels[n]).forEach(n => {
        const row = el("div", "level-row"), lab = el("p", "level-label"), ul = el("ul", "tags");
        lab.append(dots(n), tr(D.levels[n])); c.levels[n].forEach(t => ul.append(el("li", null, tr(t)))); row.append(lab, ul); panel.append(row); });
      head.addEventListener("click", () => { openSkill = openSkill === i ? -1 : i; syncSkills(); });
      card.addEventListener("keydown", e => { if (e.key === "Escape" && openSkill === i) { openSkill = -1; syncSkills(); head.focus(); } });
      card.append(head, panel); return card; }));
    syncSkills();
  };

  /* --- Cinq mondes : un fil ocre se dessine vers « Solutions utiles » pendant le défilement --- */
  const NS = "http://www.w3.org/2000/svg";
  let threadPaths = [];
  const renderWorlds = () => {
    $("worldList").replaceChildren(...D.worlds.items.map(([n, t]) => { const li = el("li"); li.append(el("span", "world-name", tr(n)), el("span", "world-text", tr(t))); return li; }));
    requestAnimationFrame(buildThread);
  };
  const buildThread = () => {
    const box = $("worlds"), svg = $("thread"), items = [...$("worldList").children], core = $("worldCore");
    if (!items.length || !box.offsetWidth) return;
    const B = box.getBoundingClientRect(), C = core.getBoundingClientRect(), L = $("worldList").getBoundingClientRect();
    const rel = r => ({ l: r.left - B.left, r: r.right - B.left, t: r.top - B.top, b: r.bottom - B.top, cx: (r.left + r.right) / 2 - B.left, cy: (r.top + r.bottom) / 2 - B.top });
    const c = rel(C), l = rel(L), wide = innerWidth >= 900;
    svg.setAttribute("viewBox", `0 0 ${B.width} ${B.height}`); svg.replaceChildren();
    const ds = [];
    if (wide) items.forEach(li => { const m = rel(li.getBoundingClientRect()), sx = l.r - 8, mx = (sx + c.l) / 2;
      ds.push(`M ${sx} ${m.cy} C ${mx} ${m.cy}, ${mx} ${c.cy}, ${c.l} ${c.cy}`); });
    else { const first = rel(items[0].getBoundingClientRect()), last = rel(items[items.length - 1].getBoundingClientRect()), x = B.width - 3;
      ds.push(`M ${x} ${first.cy} L ${x} ${last.cy}`, `M ${x} ${last.cy} C ${x} ${(last.cy + c.t) / 2}, ${c.cx} ${(last.cy + c.t) / 2}, ${c.cx} ${c.t}`); }
    threadPaths = ds.map(d => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); svg.append(p); const len = p.getTotalLength(); p.setAttribute("stroke-dasharray", len); return { p, len }; });
    updateThread();
  };
  const updateThread = () => {
    if (!threadPaths.length) return;
    const r = $("worlds").getBoundingClientRect(), p = reduced.matches ? 1 : clamp01((innerHeight * 0.85 - r.top) / (r.height * 0.85 + innerHeight * 0.1));
    threadPaths.forEach(({ p: path, len }, i) => path.setAttribute("stroke-dashoffset", len * (1 - clamp01((p * 1.15 - i * 0.12) / 0.5))));
    $("worldCore").classList.toggle("lit", p > 0.95);
  };

  /* --- Ma manière de travailler --- */
  const renderMethod = () => {
    $("methodSteps").replaceChildren(...D.method.steps.map(([n, t]) => { const li = el("li"); li.append(el("span", "step-name", tr(n)), el("span", "step-text", tr(t))); return li; }));
    $("methodQuote").textContent = `« ${tr(D.method.quote)} »`;
  };

  /* --- À propos et « Derrière le masque » --- */
  let unmasked = false;
  const syncMask = () => {
    $("maskText").classList.toggle("masked", !unmasked); $("maskText").setAttribute("aria-hidden", String(!unmasked));
    $("maskBtn").classList.toggle("off", unmasked); $("maskBtn").setAttribute("aria-expanded", String(unmasked));
    $("maskLabel").textContent = tr(unmasked ? D.about.maskOn : D.about.maskOff); $("maskHint").hidden = unmasked;
  };
  $("maskBtn").addEventListener("click", () => { unmasked = !unmasked; syncMask(); });
  const renderAbout = () => {
    const A = D.about;
    $("aboutBlock").replaceChildren(...A.paragraphs.map(p => el("p", null, tr(p))), el("p", "summary", tr(A.summary)));
    $("motive").replaceChildren(...A.motive.map(m => el("li", null, tr(m))));
    const dl = el("dl"); A.values.forEach(([k, v]) => dl.append(el("dt", null, tr(k)), el("dd", null, tr(v))));
    $("maskText").replaceChildren(el("p", "mask-lead", tr(A.maskLead)), el("p", null, tr(A.maskText)), el("h4", "font-semibold mb-2", tr(A.valuesTitle)), dl);
    syncMask();
    $("education").replaceChildren(...A.education.flatMap(([k, v]) => [el("dt", null, tr(k)), el("dd", null, tr(v))]));
    $("certs").replaceChildren(...D.certifications.map(([t]) => el("li", null, tr(t))), el("li", null, tr(A.languages)));
  };

  /* --- Au-delà des cours : jeu de cartes --- */
  let front = 0, deckRaf = 0;
  const cards = () => [...$("deck").children];
  const layoutDeck = () => {
    const n = D.beyond.cards.length;
    cards().forEach((c, i) => { const k = (i - front + n) % n;
      c.style.setProperty("--k", k); c.style.zIndex = String(n - k);
      c.toggleAttribute("inert", k !== 0); c.setAttribute("aria-hidden", String(k !== 0)); c.classList.toggle("front", k === 0); });
    $("deckCount").textContent = `${front + 1} / ${n}`;
  };
  const go = d => { front = (front + d + D.beyond.cards.length) % D.beyond.cards.length; layoutDeck(); };
  const renderDeck = () => {
    $("deckPrev").setAttribute("aria-label", tr(D.ui.prev)); $("deckNext").setAttribute("aria-label", tr(D.ui.next));
    $("deck").replaceChildren(...D.beyond.cards.map(c => {
      const b = el("button", "deck-card"); b.type = "button"; b.setAttribute("aria-label", `${tr(c.title)}. ${tr(D.ui.next)}`);
      const cv = el("canvas"); cv.dataset.scene = c.scene; cv.setAttribute("aria-hidden", "true");
      const body = el("span", "block p-6 text-left");
      body.append(el("span", "block text-xs font-semibold text-accent mb-2", tr(c.tag)), el("span", "block font-display text-2xl font-bold mb-2", tr(c.title)), el("span", "block text-muted leading-relaxed", tr(c.text)));
      b.append(cv, body); b.addEventListener("click", () => go(1)); return b; }));
    layoutDeck();
  };
  $("deckPrev").addEventListener("click", () => go(-1)); $("deckNext").addEventListener("click", () => go(1));
  $("deck").addEventListener("keydown", e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  let deckVisible = false;
  new IntersectionObserver(([e]) => { deckVisible = e.isIntersecting; if (deckVisible) animateDeck(); }).observe($("deck"));
  const animateDeck = () => {
    cancelAnimationFrame(deckRaf);
    const loop = now => {
      cards().forEach((c, i) => { const cfg = D.beyond.cards[i], cv = c.querySelector("canvas"), isFront = i === front;
        if (isFront || !cv.dataset.drawn) { Figures.draw(cv, cfg.scene, reduced.matches ? 0.75 : (now / 4200) % 1, { labels: cfg.labels && tr(cfg.labels) }); cv.dataset.drawn = "1"; } });
      if (deckVisible && !reduced.matches && !document.hidden) deckRaf = requestAnimationFrame(loop);
    };
    deckRaf = requestAnimationFrame(loop);
  };

  /* --- Contact --- */
  const renderContact = () => {
    $("mailBtn").href = mail;
    $("gmailBtn").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(D.email)}&su=${encodeURIComponent(lang === "fr" ? "Prise de contact via votre portfolio" : "Contact via your portfolio")}`;
    $("workBand").href = mail;
    $("mailLine").replaceChildren(link(D.email, mail));
    socialRow($("contactSocial"), false);
    const i = el("span", "ico"); i.append(icon("pin"));
    $("locationLine").replaceChildren(i, `${tr(D.contact.locationLabel)}${lang === "fr" ? " : " : ": "}${tr(D.location)}`);
    $("copyright").textContent = `© ${new Date().getFullYear()} ${D.name}`;
  };
  let copyTimer;
  $("copyBtn").addEventListener("click", async () => {
    clearTimeout(copyTimer);
    try { await navigator.clipboard.writeText(D.email); $("copyMsg").textContent = tr(D.ui.copied); }
    catch { $("copyMsg").textContent = tr(D.ui.copyFail); }
    copyTimer = setTimeout(() => { $("copyMsg").textContent = ""; }, 2500);
  });
  /* Impression (Ctrl+P) : le texte du masque est montré le temps de l'impression, puis remis comme avant */
  let maskBeforePrint = false;
  window.addEventListener("beforeprint", () => { maskBeforePrint = unmasked; unmasked = true; syncMask(); });
  window.addEventListener("afterprint", () => { unmasked = maskBeforePrint; syncMask(); });

  /* --- Référencement : données structurées « Person » générées depuis content.js --- */
  const injectSchema = () => {
    let s = document.getElementById("ld"); if (!s) { s = document.createElement("script"); s.type = "application/ld+json"; s.id = "ld"; document.head.append(s); }
    const skills = D.skills.cards.flatMap(c => Object.values(c.levels).flat().map(tr));
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: D.name, alternateName: D.shortName, url: D.url, email: D.email,
      jobTitle: tr(D.ui.tagline), description: tr(D.hero.typed),
      address: { "@type": "PostalAddress", addressLocality: "Calavi", addressCountry: "BJ" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "SCITI, Sèmè City", address: { "@type": "PostalAddress", addressLocality: "Sèmè-Podji", addressCountry: "BJ" } },
      knowsAbout: [...new Set(skills)], knowsLanguage: ["fr", "en"], sameAs: [D.linkedin, D.github, D.instagram].filter(safe) });
  };

  /* ======================= Figure animée d'accueil ======================= */
  const FIG = D.figures, DUR = 6500;
  let idx = 0, start = performance.now(), paused = reduced.matches, raf = 0, pausedAt = performance.now();
  const showFig = () => {
    const f = FIG[idx];
    $("figNum").textContent = `fig. ${idx + 1}`; $("figTitle").textContent = tr(f.title);
    $("figCaption").textContent = `${f.year} · ${tr(f.caption)}`;
    $("figCanvas").setAttribute("aria-label", `${tr(f.title)} : ${tr(f.caption)}`);
    [...$("figThumbs").children].forEach((b, i) => b.setAttribute("aria-current", String(i === idx)));
  };
  const buildThumbs = () => {
    $("figure").setAttribute("aria-label", tr(D.ui.figureLabel));
    $("figThumbs").replaceChildren(...FIG.map((f, i) => { const b = el("button", "thumb"); b.type = "button"; b.setAttribute("aria-label", `fig. ${i + 1} : ${tr(f.title)}`);
      b.append(el("canvas"), el("span", "thumb-label", `${f.year} · ${tr(f.name)}`)); b.addEventListener("click", () => { idx = i; start = pausedAt = performance.now(); showFig(); tick(); }); return b; }));
    requestAnimationFrame(() => [...$("figThumbs").querySelectorAll("canvas")].forEach((cv, i) => Figures.draw(cv, FIG[i].id, FIG[i].id === "bpmn" ? 0.4 : 1, { labels: false, animate: false })));
  };
  const syncPause = () => { const b = $("figPause"); b.textContent = paused ? "▶" : "❚❚"; b.setAttribute("aria-label", tr(paused ? D.ui.play : D.ui.pause)); b.setAttribute("aria-pressed", String(paused)); };
  const tick = () => {
    cancelAnimationFrame(raf);
    const now = paused ? pausedAt : performance.now();
    let p = (now - start) / DUR;
    if (!paused && p >= 1) { idx = (idx + 1) % FIG.length; start = now; p = 0; showFig(); }
    Figures.draw($("figCanvas"), FIG[idx].id, reduced.matches ? 1 : Math.min(1, p * 1.15), figOpts(FIG[idx]));
    $("figProgress").style.width = `${(reduced.matches ? 1 : Math.min(1, p)) * 100}%`;
    if (!paused && !document.hidden) raf = requestAnimationFrame(tick);
  };
  $("figPause").addEventListener("click", () => {
    if (paused) { start += performance.now() - pausedAt; paused = false; } else { paused = true; pausedAt = performance.now(); }
    syncPause(); tick();
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { if (!paused) tick(); if (deckVisible) animateDeck(); } });
  // à la fermeture de l'intro : la figure repart du début et la phrase s'écrit
  window.addEventListener("intro:done", () => { idx = 0; showFig(); start = pausedAt = performance.now(); tick(); startTyping(); });

  /* ======================= Effets (une idée par zone) ======================= */
  /* Souris précise seulement : pas de tilt, de spotlight ni d'effet magnétique sur écran tactile */
  const fineQuery = matchMedia("(hover: hover) and (pointer: fine)");
  const syncFine = () => root.classList.toggle("fine", fineQuery.matches && !reduced.matches);
  syncFine(); fineQuery.addEventListener("change", syncFine); reduced.addEventListener("change", syncFine);
  const isFine = () => root.classList.contains("fine");

  let moveRaf = 0, lastMove = null;
  document.addEventListener("pointermove", e => {
    if (!isFine()) return; lastMove = e;
    if (!moveRaf) moveRaf = requestAnimationFrame(() => { moveRaf = 0; const ev = lastMove;
      // spotlight : seulement sur les blocs bruns
      const spot = ev.target.closest?.(".spot"); if (spot) { const r = spot.getBoundingClientRect(); spot.style.setProperty("--sx", `${ev.clientX - r.left}px`); spot.style.setProperty("--sy", `${ev.clientY - r.top}px`); }
      // tilt : cartes de projets, 6 degrés au maximum
      const card = ev.target.closest?.(".project"); document.querySelectorAll(".project").forEach(c => { if (c !== card) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });
      if (card) { const r = card.getBoundingClientRect(), px = clamp01((ev.clientX - r.left) / r.width), py = clamp01((ev.clientY - r.top) / r.height);
        card.style.setProperty("--ry", `${((px - 0.5) * 12).toFixed(2)}deg`); card.style.setProperty("--rx", `${(-(py - 0.5) * 12).toFixed(2)}deg`); }
      // bouton magnétique : « Voir mes projets », « Me contacter » et les icônes de réseaux
      document.querySelectorAll(".magnetic, .social-btn").forEach(m => { const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2,
        dx = ev.clientX - cx, dy = ev.clientY - cy, reach = Math.max(r.width, r.height) / 2 + 60, d = Math.hypot(dx, dy);
        if (d < reach) { m.style.setProperty("--tx", `${(dx * 0.28).toFixed(1)}px`); m.style.setProperty("--ty", `${(dy * 0.28).toFixed(1)}px`); }
        else { m.style.setProperty("--tx", "0px"); m.style.setProperty("--ty", "0px"); } });
    });
  }, { passive: true });
  document.addEventListener("pointerleave", () => document.querySelectorAll(".project").forEach(c => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }));

  // apparition légère des sections, une seule fois
  const revealer = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revealer.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(n => revealer.observe(n));

  // bouton retour en haut + fil des cinq mondes
  let scrollRaf = 0;
  addEventListener("scroll", () => { if (scrollRaf) return; scrollRaf = requestAnimationFrame(() => { scrollRaf = 0;
    $("toTop").classList.toggle("show", scrollY > 700); updateThread(); }); }, { passive: true });

  /* ======================= Assemblage ======================= */
  var redraw = () => { buildThumbs(); showFig(); drawProjects(); tick(); buildThread(); cards().forEach(c => delete c.querySelector("canvas").dataset.drawn); if (deckVisible) animateDeck(); };
  var render = () => { common(); renderHero(); renderProjects(); renderSkills(); renderWorlds(); renderMethod(); renderAbout(); renderDeck(); renderContact(); injectSchema(); syncPause(); redraw(); };
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(redraw, 150); });
  render();
  if (root.classList.contains("intro-on") && window.Intro) Intro.run(D, tr); else startTyping();
})();
