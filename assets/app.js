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
  const mail = `mailto:${D.email}`;
  const icon = (name, size = 20) => { const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), path = document.createElementNS(NS, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", size); svg.setAttribute("height", size); svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", ICONS[name]); path.setAttribute("fill", "none"); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "1.8");
    path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round"); svg.append(path); return svg; };
  /* Pictogrammes dessinés pour ce site (pas les logos officiels des marques) */
  const ICONS = {
    mail: "M3 6h18v12H3z M3 6l9 7 9-7",
    chat: "M4 5h16v11H9l-5 4z M8 10h.01 M12 10h.01 M16 10h.01",
    network: "M6 8a2 2 0 1 0 0-.01 M18 6a2 2 0 1 0 0-.01 M18 18a2 2 0 1 0 0-.01 M8 9l8-2 M8 9l8 8",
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
        s.append(el("h2", "text-xl font-semibold mb-2", tr(h)), el("p", "text-muted leading-relaxed", fill(tr(body).replace("{host}", host)))); return s; }));
      $("legalUpdated").textContent = `${tr(D.legal.updated)} ${new Date(D.updated).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" })}`;
    };
    render();
    return;
  }

  /* ======================= Accueil ======================= */
  const navLinks = () => D.ui.nav.map(([id, t]) => { const a = el("a", "navlink", tr(t)); a.href = `#${id}`; a.dataset.section = id; return a; });
  const renderHero = () => {
    $("brandName").textContent = D.shortName || D.name; $("heroName").textContent = D.shortName || D.name;
    document.title = `${D.shortName} | ${tr(D.ui.tagline)}`;
    const [a, m, b] = tr(D.hero.headline); $("headline").replaceChildren(a, el("span", "mark", m), b);
    const cv = $("cvBtn"); if (safe(D.cv)) { cv.href = D.cv; cv.textContent = tr(D.hero.ctaCv); cv.hidden = false; } else cv.hidden = true;
    const li = $("liBtn"); if (safe(D.linkedin)) li.href = D.linkedin; else li.hidden = true;
    $("heroLinks").replaceChildren(...[["GitHub", D.github], [D.email, mail]].map(([t, u]) => link(t, u)).filter(Boolean).map(a => { const l = el("li"); l.append(a); return l; }));
    $("facts").replaceChildren(...D.hero.facts.map(([k, v]) => { const d = el("div", "pt-4 pr-3"); d.append(el("dt", "text-2xl sm:text-3xl font-bold tracking-tight", tr(k)), el("dd", "font-mono text-[11px] leading-snug text-muted mt-1 ml-0", tr(v))); return d; }));
    $("nav").replaceChildren(...navLinks());
    $("fabList").replaceChildren(...navLinks().map(a => { const l = el("li"); l.append(a); return l; }));
    $("fabBtn").setAttribute("aria-label", tr(D.ui.menu)); $("fabTip").textContent = tr(D.ui.menu);
  };

  /* --- Menu flottant (mobile) : bouton rond, info-bulle « Menu », liste des sections --- */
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
  const renderProjects = () => {
    const cats = ["all", ...new Set(D.projects.map(p => p.category))];
    $("filters").setAttribute("aria-label", tr({ fr: "Filtrer les projets", en: "Filter projects" }));
    $("filters").replaceChildren(...cats.map(c => { const b = el("button", "chip", c === "all" ? tr(D.ui.all) : tr(D.categories[c]));
      b.type = "button"; b.setAttribute("aria-pressed", String(c === filter)); b.addEventListener("click", () => { filter = c; renderProjects(); }); return b; }));
    $("projectList").replaceChildren(...D.projects.filter(p => filter === "all" || p.category === filter).map(p => {
      const art = el("article", "project");
      const cv = el("canvas"); cv.dataset.figure = p.figure; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", `${tr(D.ui.preview)} : ${tr(p.title)}`);
      const body = el("div", "flex flex-col flex-1 p-6");
      const meta = el("div", "flex flex-wrap items-center gap-2 mb-3");
      meta.append(el("span", `status ${p.status}`, tr(p.status === "done" ? D.ui.done : D.ui.planned)), el("span", "font-mono text-xs text-muted", `${tr(D.categories[p.category])} · ${tr(p.context)}`));
      const steps = el("dl", "steps mt-4");
      [["problem", p.problem], ["role", p.role], ["solution", p.solution], ["impact", p.impact]].forEach(([k, v]) => { if (tr(v)) steps.append(el("dt", null, tr(D.ui[k])), el("dd", null, tr(v))); });
      const stack = el("ul", "flex flex-wrap gap-2 mt-auto pt-2"); stack.setAttribute("aria-label", "Stack");
      p.stack.forEach(s => { const li = el("li"); li.append(el("span", "badge", tr(s))); stack.append(li); });
      const links = el("div", "flex flex-wrap gap-4 mt-5 text-sm font-semibold");
      [link(tr(D.ui.demo), p.demo), link(tr(D.ui.repo), p.repo)].filter(Boolean).forEach(a => links.append(a));
      body.append(meta, el("h3", "text-2xl font-semibold tracking-tight", tr(p.title)), steps, stack);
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

  /* --- Compétences --- */
  const renderSkills = () => {
    const dots = n => { const d = el("span", "dots"); d.setAttribute("aria-hidden", "true"); for (let i = 1; i <= 3; i++) d.append(el("i", i <= n ? "on" : "")); return d; };
    $("legend").replaceChildren(...[3, 2, 1].map(n => { const li = el("li", "flex items-center gap-2"); li.append(dots(n), tr(D.levels[n])); return li; }));
    $("skills").replaceChildren(...D.skills.map(g => { const c = el("div", "skill-card"); c.append(el("h3", "h3", tr(g.domain)));
      const ul = el("ul"); g.items.forEach(([name, n]) => { const li = el("li", "skill"); const nm = el("span", null, tr(name)); nm.append(el("span", "sr-only", ` : ${tr(D.levels[n])}`)); li.append(nm, dots(n)); ul.append(li); });
      c.append(ul); return c; }));
  };

  /* --- À propos : « Derrière le masque » --- */
  let unmasked = false;
  const syncMask = () => {
    $("maskText").classList.toggle("masked", !unmasked); $("maskText").setAttribute("aria-hidden", String(!unmasked));
    $("maskBtn").classList.toggle("off", unmasked); $("maskBtn").setAttribute("aria-expanded", String(unmasked));
    $("maskLabel").textContent = tr(unmasked ? D.about.maskOn : D.about.maskOff); $("maskHint").hidden = unmasked;
  };
  $("maskBtn").addEventListener("click", () => { unmasked = !unmasked; syncMask(); });
  const renderAbout = () => {
    const A = D.about;
    $("maskText").replaceChildren(...A.who.map(p => el("p", null, tr(p))));
    syncMask();
    $("path").replaceChildren(...A.path.map(([k, v]) => { const li = el("li"); li.append(el("p", "font-mono text-xs text-accent mb-1", tr(k)), el("p", null, tr(v))); return li; }));
    const kv = (id, rows) => $(id).replaceChildren(...rows.flatMap(([k, v]) => [el("dt", null, tr(k)), el("dd", null, tr(v))]));
    kv("values", A.values); kv("education", A.education);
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
      body.append(el("span", "block font-mono text-xs text-accent mb-2", tr(c.tag)), el("span", "block text-2xl font-semibold tracking-tight mb-2", tr(c.title)), el("span", "block text-muted leading-relaxed", tr(c.text)));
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

  /* --- Pourquoi me choisir : la loupe suit l'argument survolé --- */
  let whyActive = 0;
  const placeLens = () => {
    const items = [...$("whyList").children], it = items[whyActive]; if (!it) return;
    items.forEach((x, i) => x.classList.toggle("active", i === whyActive));
    $("lensText").textContent = tr(D.why.items[whyActive].key);
    $("lens").style.transform = `translateY(${it.offsetTop + it.offsetHeight / 2 - 70}px)`;
  };
  const renderWhy = () => {
    $("whyList").replaceChildren(...D.why.items.map((w, i) => { const li = el("li", "why-item"); li.tabIndex = 0;
      li.append(el("span", "why-key", tr(w.key)), el("h3", "text-2xl font-semibold tracking-tight mb-1", tr(w.title)), el("p", "text-muted", tr(w.text)));
      const on = () => { whyActive = i; placeLens(); };
      li.addEventListener("mouseenter", on); li.addEventListener("focus", on); li.addEventListener("click", on); return li; }));
    requestAnimationFrame(placeLens);
  };

  /* --- Contact : deux listes avec pictogrammes --- */
  const handleOf = u => u.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
  const row = ([ic, net, text, url]) => {
    const i = el("span", "ico"); i.append(icon(ic)); const t = el("span"); const li = el("li");
    const a = url ? link("", url) : null;
    if (a) { t.append(el("span", "net", net), el("span", "handle", text)); a.append(i, t); li.append(a); }
    else { const s = el("span", "soon"); t.append(el("span", "net", net), el("span", "handle text-muted", tr(D.ui.soon))); s.append(i, t); li.append(s); }
    return li;
  };
  const renderContact = () => {
    $("mailBtn").href = mail;
    const wa = (D.whatsapp || "").replace(/\D/g, "");
    $("reachList").replaceChildren(...[["mail", tr({ fr: "E-mail", en: "Email" }), D.email, mail], ...(wa ? [["chat", "WhatsApp", D.whatsapp, `https://wa.me/${wa}`]] : [])].map(row));
    $("followList").replaceChildren(...[
      ["network", "LinkedIn", D.linkedin && handleOf(D.linkedin), D.linkedin],
      ["code", "GitHub", D.github && handleOf(D.github), D.github],
      ["camera", "Instagram", D.instagram && handleOf(D.instagram), D.instagram]].map(row));
    const i = el("span", "ico"); i.append(icon("pin"));
    $("locationLine").replaceChildren(i, `${tr(D.contact.locationLabel)}${lang === "fr" ? " : " : ": "}${tr(D.location)}`);
    $("copyright").textContent = `© ${new Date().getFullYear()} ${D.name}`;
  };
  $("copyBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email); $("copyMsg").textContent = tr(D.ui.copied); }
    catch { $("copyMsg").textContent = tr(D.ui.copyFail); }
  });
  $("printBtn").addEventListener("click", () => { unmasked = true; syncMask(); window.print(); });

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
  // la figure repart du début quand l'intro se ferme
  window.addEventListener("intro:done", () => { idx = 0; showFig(); start = pausedAt = performance.now(); tick(); });

  /* ======================= Assemblage ======================= */
  var redraw = () => { buildThumbs(); showFig(); drawProjects(); tick(); placeLens(); cards().forEach(c => delete c.querySelector("canvas").dataset.drawn); if (deckVisible) animateDeck(); };
  var render = () => { common(); renderHero(); renderProjects(); renderSkills(); renderAbout(); renderDeck(); renderWhy(); renderContact(); syncPause(); redraw(); };
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(redraw, 150); });
  render();
  if (window.Intro) Intro.run(D, tr);
})();
