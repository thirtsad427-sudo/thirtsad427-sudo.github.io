"use strict";
/* Intro de 2 secondes : deux axes se dessinent, un point ocre monte le long d'une ligne pointillée,
   « y = solution(x) » apparaît, puis le nom, puis le site s'ouvre.
   - Le bouton « Passer » est visible dès le début ; la touche Échap ferme aussi l'intro.
   - Une seule fois par visite (sessionStorage) ; jamais si le visiteur demande moins d'animations.
   - Pas de son. */
window.Intro = (() => {
  const root = document.documentElement, TOTAL = 2000, FADE = 300;
  const run = (D, tr) => {
    const box = document.getElementById("intro"), cfg = D.intro || {}, $ = id => document.getElementById(id);
    const finish = () => { root.classList.remove("intro-on"); try { sessionStorage.setItem("introSeen", "1"); } catch { /* ignoré */ } window.dispatchEvent(new Event("intro:done")); };
    if (!root.classList.contains("intro-on")) return;
    if (!cfg.enabled) { finish(); return; }

    const behind = [...document.querySelectorAll("body > :not(#intro)")];
    behind.forEach(n => { n.inert = true; });
    $("introFormula").textContent = cfg.formula || "y = solution(x)";
    $("introName").textContent = D.shortName;
    $("introSkip").textContent = tr(cfg.skip);

    const cv = $("introCanvas"), ctx = cv.getContext("2d"), css = getComputedStyle(root);
    const col = n => css.getPropertyValue(n).trim();
    const ease = x => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
    const seg = (t, a, b) => ease((t - a) / (b - a));
    const draw = t => {
      const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = r.width, H = r.height;
      if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
      const pad = 24, x0 = pad, y0 = H - pad, x1 = W - pad * 0.5, y1 = pad * 0.5;
      const ax = seg(t, 0, 0.35);                      // les axes se dessinent
      ctx.strokeStyle = col("--ink"); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 - (y0 - y1) * ax); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * ax, y0); ctx.stroke();
      const k = seg(t, 0.3, 1.0), px = x0 + (x1 - x0) * 0.82 * k, py = y0 - (y0 - y1) * 0.82 * k;
      if (k > 0) {                                     // la ligne pointillée et le point ocre qui monte
        ctx.strokeStyle = col("--muted"); ctx.lineWidth = 2; ctx.setLineDash([2, 7]);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = col("--ocre"); ctx.strokeStyle = "#3B2417"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    };

    let start = performance.now(), raf = 0, finished = false, shown = [false, false];
    const close = instant => {
      if (finished) return; finished = true; cancelAnimationFrame(raf);
      behind.forEach(n => { n.inert = false; });
      box.classList.add("out");
      setTimeout(() => { finish(); box.classList.remove("out"); }, instant ? 0 : FADE);
    };
    const tick = now => {
      const ms = now - start, t = Math.min(1, ms / TOTAL);
      draw(Math.min(1, ms / 1000));
      if (ms > 900 && !shown[0]) { shown[0] = true; $("introFormula").classList.add("show"); }
      if (ms > 1250 && !shown[1]) { shown[1] = true; $("introName").classList.add("show"); }
      if (ms >= TOTAL - FADE) { close(false); return; }
      raf = requestAnimationFrame(tick);
    };
    $("introSkip").addEventListener("click", () => close(true));
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(true); });
    $("introSkip").focus();
    raf = requestAnimationFrame(tick);
  };
  return { run };
})();
