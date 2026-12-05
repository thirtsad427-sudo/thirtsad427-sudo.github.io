"use strict";
/* Écran d'introduction : compte à rebours, battement de cœur (électrocardiogramme) et son.
   - Le son est créé avec la Web Audio API : aucun fichier audio, rien à télécharger.
   - Les navigateurs interdisent le son sans geste de l'utilisateur : il démarre au clic sur « Activer le son ».
   - Si content.js indique une vidéo (intro.video), elle remplace le compte à rebours.
   - La touche Échap ferme l'écran (accessibilité clavier). */
window.Intro = (() => {
  const root = document.documentElement;
  const run = (D, tr) => {
    const box = document.getElementById("intro"), cfg = D.intro || {};
    const done = () => { root.classList.remove("intro-on"); try { localStorage.setItem("introSeenAt", String(Date.now())); } catch { /* ignoré */ } };
    if (!root.classList.contains("intro-on")) return;
    if (!cfg.enabled) { done(); return; }

    const $ = id => document.getElementById(id), N = Math.max(3, cfg.seconds || 10);
    const behind = [...document.querySelectorAll("body > :not(#intro)")];
    behind.forEach(n => { n.inert = true; });
    $("introTitle").textContent = tr(cfg.title); $("introSub").textContent = tr(cfg.sub);
    $("introName").textContent = `${D.shortName} · ${tr(D.ui.tagline)}`;

    /* --- Son ------------------------------------------------------------ */
    let audio = null, muted = true;
    const syncSound = () => { $("introSound").textContent = `${muted ? "🔈" : "🔊"} ${tr(muted ? cfg.soundOn : cfg.soundOff)}`; $("introSound").setAttribute("aria-pressed", String(!muted)); };
    const tone = (freq, start, dur, vol, type = "sine", endFreq) => {
      if (!audio || muted) return;
      const o = audio.createOscillator(), g = audio.createGain(), t0 = audio.currentTime + start;
      o.type = type; o.frequency.setValueAtTime(freq, t0); if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(audio.destination); o.start(t0); o.stop(t0 + dur + 0.05);
    };
    const heartbeat = () => { tone(62, 0, 0.16, 0.9, "sine", 40); tone(55, 0.2, 0.14, 0.6, "sine", 38); tone(1320, 0, 0.04, 0.08, "square"); };
    const boom = () => { tone(140, 0, 0.9, 1, "sine", 30); tone(70, 0, 1.2, 0.6, "triangle", 25); };
    $("introSound").addEventListener("click", () => {
      muted = !muted;
      if (!muted && !audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { audio = null; } }
      if (audio && audio.state === "suspended") audio.resume();
      syncSound();
    });
    syncSound();

    /* --- Tracé du cœur -------------------------------------------------- */
    const cv = $("introPulse"), ctx = cv.getContext("2d");
    const css = getComputedStyle(box), line = css.getPropertyValue("--pulse").trim() || "#ff8a65";
    // forme d'un battement (onde P, complexe QRS, onde T) pour une phase entre 0 et 1
    const beat = p => p < 0.08 ? Math.sin(p / 0.08 * Math.PI) * 0.12
      : p < 0.14 ? 0 : p < 0.17 ? -(p - 0.14) / 0.03 * 0.25 : p < 0.21 ? -0.25 + (p - 0.17) / 0.04 * 1.25
      : p < 0.25 ? 1 - (p - 0.21) / 0.04 * 1.45 : p < 0.28 ? -0.45 + (p - 0.25) / 0.03 * 0.45
      : p < 0.4 ? 0 : p < 0.56 ? Math.sin((p - 0.4) / 0.16 * Math.PI) * 0.22 : 0;
    const draw = (elapsed, flat) => {
      const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = r.width, H = r.height;
      if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
      // le tracé défile de droite à gauche, comme sur un moniteur : le point le plus récent est à droite
      const speed = W / 3, mid = H * 0.55, amp = H * 0.4, head = W - 24;
      const yAt = tAt => mid - (flat && tAt > N - 1 ? 0 : beat(((tAt % 1) + 1) % 1)) * amp;
      ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.strokeStyle = line; ctx.shadowColor = line; ctx.shadowBlur = 14;
      ctx.beginPath();
      for (let x = Math.max(0, head - elapsed * speed); x <= head; x += 2) { const y = yAt(elapsed - (head - x) / speed); x === Math.max(0, head - elapsed * speed) ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke(); ctx.shadowBlur = 0;
      ctx.fillStyle = line; ctx.beginPath(); ctx.arc(head, yAt(elapsed), 4, 0, 7); ctx.fill();
    };

    /* --- Déroulé -------------------------------------------------------- */
    let start = performance.now(), raf = 0, lastSec = -1, finished = false;
    const fmt = s => `00:${String(Math.max(0, s)).padStart(2, "0")}`;
    const close = (instant) => {
      if (finished) return; finished = true; cancelAnimationFrame(raf);
      if (!instant) boom();
      box.classList.add("intro-out");
      behind.forEach(n => { n.inert = false; });
      setTimeout(() => { done(); box.classList.remove("intro-out"); if (audio) audio.close(); window.dispatchEvent(new Event("intro:done")); }, instant ? 0 : 900);
    };
    const tick = now => {
      const el = (now - start) / 1000, left = Math.ceil(N - el);
      if (left !== lastSec) { lastSec = left; $("introTimer").textContent = fmt(left); if (left > 0) heartbeat(); }
      draw(el, true);
      if (el >= N) { close(false); return; }
      raf = requestAnimationFrame(tick);
    };
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(true); });
    $("introSound").focus();

    /* --- Variante vidéo ------------------------------------------------- */
    const src = /^assets\/[\w./-]+\.(mp4|webm)$/.test(cfg.video || "") ? cfg.video : "";
    if (src) {
      const v = $("introVideo");
      box.classList.add("has-video"); v.hidden = false; v.src = src;
      $("introSound").onclick = () => { v.muted = !v.muted; muted = v.muted; syncSound(); };
      v.addEventListener("ended", () => close(true));
      v.addEventListener("error", () => close(true));
      v.play().catch(() => close(true));
      return;
    }
    raf = requestAnimationFrame(tick);
  };
  return { run };
})();
