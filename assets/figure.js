"use strict";
/* Dessins des figures (accueil et aperçus des projets). Chaque scène reçoit t entre 0 et 1. */
window.Figures = (() => {
  const rng = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = r => { let u = 0; for (let i = 0; i < 6; i++) u += r(); return u / 6 - 0.5; };
  const ease = x => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  const seg = (t, a, b) => ease((t - a) / (b - a));

  const colors = () => {
    const s = getComputedStyle(document.documentElement);
    const v = n => s.getPropertyValue(n).trim();
    return { ink: v("--ink"), muted: v("--muted"), line: v("--line"), accent: v("--accent"), accent2: v("--accent2"), card: v("--card"), paper2: v("--paper2") };
  };

  /* Données fixes, générées une fois */
  const r1 = rng(7);
  const reg = Array.from({ length: 34 }, () => { const x = 0.05 + 0.9 * r1(); return [x, 0.18 + 0.6 * x + gauss(r1) * 0.32]; });
  const fit = (() => { const n = reg.length, mx = reg.reduce((s, p) => s + p[0], 0) / n, my = reg.reduce((s, p) => s + p[1], 0) / n;
    const a = reg.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / reg.reduce((s, p) => s + (p[0] - mx) ** 2, 0); return [a, my - a * mx]; })();

  const r2 = rng(21), centers = [[0.25, 0.3], [0.72, 0.28], [0.5, 0.75]];
  const km = centers.flatMap(c => Array.from({ length: 22 }, () => [c[0] + gauss(r2) * 0.38, c[1] + gauss(r2) * 0.38]));
  const kmSteps = (() => { let cs = [[0.15, 0.85], [0.2, 0.75], [0.3, 0.8]]; const out = [];
    for (let k = 0; k < 6; k++) {
      const asg = km.map(p => { let b = 0, bd = 9; cs.forEach((c, i) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (d < bd) { bd = d; b = i; } }); return b; });
      out.push({ cs: cs.map(c => c.slice()), asg });
      cs = cs.map((c, i) => { const m = km.filter((_, j) => asg[j] === i); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] : c; });
    } return out; })();

  const r3 = rng(5);
  const cls = Array.from({ length: 60 }, () => { const x = r3(), y = r3(); const c = (x < 0.55 ? y > 0.42 : y > 0.66) ? 1 : 0; return [x, y, r3() < 0.08 ? 1 - c : c]; });

  const r4 = rng(11);
  const attn = Array.from({ length: 5 }, (_, i) => { const w = Array.from({ length: 5 }, (_, j) => Math.exp((i === j ? 1.6 : 0) + (Math.abs(i - j) === 1 ? 0.7 : 0) + r4() * 1.4)); const s = w.reduce((a, b) => a + b, 0); return w.map(x => x / s); });

  const r5 = rng(3);
  const trend = Array.from({ length: 12 }, (_, i) => 0.32 + i * 0.035 + (i % 3 === 2 ? 0.08 : 0) + gauss(r5) * 0.12);

  /* Outils de dessin */
  const frame = (ctx, w, h, pad) => ({ X: x => pad + x * (w - 2 * pad), Y: y => h - pad - y * (h - 2 * pad) });
  const dot = (ctx, x, y, r, fill, stroke) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); } };
  const axes = (ctx, w, h, pad, C) => { ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad, pad * 0.6); ctx.lineTo(pad, h - pad); ctx.lineTo(w - pad * 0.6, h - pad); ctx.stroke(); };
  const mono = (ctx, size) => { ctx.font = `500 ${size}px "Poppins", ui-sans-serif, system-ui, sans-serif`; };

  const scenes = {
    regression(ctx, w, h, t, C, o) {
      const pad = Math.max(14, w * 0.08), F = frame(ctx, w, h, pad); axes(ctx, w, h, pad, C);
      const show = seg(t, 0, 0.3), k = seg(t, 0.3, 0.85), r = Math.max(2, w / 110);
      const a = fit[0] * k, b = fit[1] * k + 0.5 * (1 - k);
      if (t > 0.85) { ctx.strokeStyle = C.line; ctx.lineWidth = 1; reg.forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(F.X(x), F.Y(y)); ctx.lineTo(F.X(x), F.Y(a * x + b)); ctx.stroke(); }); }
      reg.forEach(([x, y], i) => { if (i / reg.length <= show) dot(ctx, F.X(x), F.Y(y), r, i % 4 ? C.accent : C.accent2); });
      if (t > 0.3) { ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(1.5, w / 260); ctx.beginPath(); ctx.moveTo(F.X(0), F.Y(b)); ctx.lineTo(F.X(1), F.Y(a + b)); ctx.stroke(); }
      if (o.labels) { mono(ctx, Math.max(10, w / 46)); ctx.fillStyle = C.muted; ctx.fillText(`y = ${a.toFixed(2)}x + ${b.toFixed(2)}`, pad + 8, pad + 4); }
    },
    kmeans(ctx, w, h, t, C, o) {
      const pad = Math.max(14, w * 0.07), F = frame(ctx, w, h, pad), r = Math.max(2, w / 115);
      const pos = t * (kmSteps.length - 1), i = Math.floor(pos), f = ease(pos - i), A = kmSteps[i], B = kmSteps[Math.min(i + 1, kmSteps.length - 1)];
      const pal = [C.accent, C.accent2, C.ink];
      km.forEach((p, j) => dot(ctx, F.X(p[0]), F.Y(p[1]), r, t < 0.05 ? C.line : pal[A.asg[j]]));
      A.cs.forEach((c, j) => { const x = F.X(c[0] + (B.cs[j][0] - c[0]) * f), y = F.Y(c[1] + (B.cs[j][1] - c[1]) * f), s = Math.max(5, w / 50);
        ctx.strokeStyle = pal[j]; ctx.lineWidth = Math.max(2, w / 180); ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); });
      if (o.labels) { mono(ctx, Math.max(10, w / 46)); ctx.fillStyle = C.muted; ctx.fillText(`k = 3 · iter ${i + 1}`, pad, pad * 0.8); }
    },
    tree(ctx, w, h, t, C, o) {
      const pad = Math.max(14, w * 0.07), F = frame(ctx, w, h, pad), r = Math.max(2, w / 115);
      const s1 = seg(t, 0.15, 0.4), s2 = seg(t, 0.4, 0.65), s3 = seg(t, 0.65, 0.9), fill = seg(t, 0.85, 1);
      if (fill > 0) { ctx.globalAlpha = 0.12 * fill;
        ctx.fillStyle = C.accent2; ctx.fillRect(F.X(0), F.Y(1), F.X(0.55) - F.X(0), F.Y(0.42) - F.Y(1)); ctx.fillRect(F.X(0.55), F.Y(1), F.X(1) - F.X(0.55), F.Y(0.66) - F.Y(1));
        ctx.fillStyle = C.accent; ctx.fillRect(F.X(0), F.Y(0.42), F.X(0.55) - F.X(0), F.Y(0) - F.Y(0.42)); ctx.fillRect(F.X(0.55), F.Y(0.66), F.X(1) - F.X(0.55), F.Y(0) - F.Y(0.66)); ctx.globalAlpha = 1; }
      cls.forEach(([x, y, c]) => dot(ctx, F.X(x), F.Y(y), r, c ? C.accent2 : C.accent));
      ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(1.5, w / 260); ctx.setLineDash([6, 4]);
      const line = (x1, y1, x2, y2, k) => { if (k <= 0) return; ctx.beginPath(); ctx.moveTo(F.X(x1), F.Y(y1)); ctx.lineTo(F.X(x1 + (x2 - x1) * k), F.Y(y1 + (y2 - y1) * k)); ctx.stroke(); };
      line(0.55, 0, 0.55, 1, s1); line(0, 0.42, 0.55, 0.42, s2); line(0.55, 0.66, 1, 0.66, s3); ctx.setLineDash([]);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(F.X(0), F.Y(1), F.X(1) - F.X(0), F.Y(0) - F.Y(1));
      if (o.labels) { mono(ctx, Math.max(10, w / 46)); ctx.fillStyle = C.muted; ctx.fillText("x₁ < 0.55 ?", F.X(0.57), F.Y(0.95)); }
    },
    bpmn(ctx, w, h, t, C, o) {
      const L = o.labels || ["", "", "", "", ""], u = w / 100, cy = h * 0.42, bw = 17 * u, bh = 11 * u;
      const nodes = { s: [7 * u, cy], a: [24 * u, cy], b: [46 * u, cy], g: [64 * u, cy], d: [86 * u, cy], c: [64 * u, h * 0.8], e: [97 * u, cy] };
      ctx.strokeStyle = C.muted; ctx.lineWidth = Math.max(1, u * 0.25);
      const arrow = (p, q) => { ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); const an = Math.atan2(q[1] - p[1], q[0] - p[0]), s = u * 1.4;
        ctx.beginPath(); ctx.moveTo(...q); ctx.lineTo(q[0] - s * Math.cos(an - 0.45), q[1] - s * Math.sin(an - 0.45)); ctx.lineTo(q[0] - s * Math.cos(an + 0.45), q[1] - s * Math.sin(an + 0.45)); ctx.closePath(); ctx.fillStyle = C.muted; ctx.fill(); };
      const path = [[nodes.s[0] + 3 * u, cy], [nodes.a[0] - bw / 2, cy], null, [nodes.a[0] + bw / 2, cy], [nodes.b[0] - bw / 2, cy], null, [nodes.b[0] + bw / 2, cy], [nodes.g[0] - 5 * u, cy], null, [nodes.g[0] + 5 * u, cy], [nodes.d[0] - bw / 2 + 4 * u, cy]];
      arrow(path[0], path[1]); arrow(path[3], path[4]); arrow(path[6], path[7]); arrow([nodes.g[0] + 5 * u, cy], [nodes.d[0] - 9 * u + 2 * u, cy]);
      arrow([nodes.g[0], cy + 5 * u], [nodes.g[0], nodes.c[1] - bh / 2]);
      ctx.beginPath(); ctx.moveTo(nodes.c[0] - bw / 2, nodes.c[1]); ctx.lineTo(nodes.b[0], nodes.c[1]); ctx.stroke(); arrow([nodes.b[0], nodes.c[1]], [nodes.b[0], cy + bh / 2]);
      const box = (p, label, hot) => { const x = p[0] - (p === nodes.d ? 7 * u : bw / 2), ww = p === nodes.d ? 14 * u : bw;
        ctx.fillStyle = hot ? C.accent : C.card; ctx.strokeStyle = hot ? C.accent : C.ink; ctx.lineWidth = Math.max(1, u * 0.3);
        ctx.beginPath(); ctx.roundRect(x, p[1] - bh / 2, ww, bh, u * 1.5); ctx.fill(); ctx.stroke();
        if (o.labels) { ctx.fillStyle = hot ? C.card : C.ink; ctx.font = `600 ${Math.max(9, u * 2.6)}px "Poppins", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, x + ww / 2, p[1]); ctx.textAlign = "start"; ctx.textBaseline = "alphabetic"; } };
      // jeton qui circule : départ → collecter → analyser → passerelle → corriger → analyser → passerelle → décider
      const stops = ["s", "a", "b", "g", "c", "b", "g", "d", "e"], k = t * (stops.length - 1), i = Math.min(Math.floor(k), stops.length - 2), f = ease(k - i);
      const cur = stops[Math.round(k)];
      dot(ctx, nodes.s[0], cy, 3 * u, C.card, C.ink);
      box(nodes.a, L[0], cur === "a"); box(nodes.b, L[1], cur === "b"); box(nodes.c, L[4], cur === "c");
      box(nodes.d, L[3], cur === "d");
      ctx.save(); ctx.translate(nodes.g[0], cy); ctx.rotate(Math.PI / 4); ctx.fillStyle = cur === "g" ? C.accent : C.card; ctx.strokeStyle = cur === "g" ? C.accent : C.ink; ctx.fillRect(-3.6 * u, -3.6 * u, 7.2 * u, 7.2 * u); ctx.strokeRect(-3.6 * u, -3.6 * u, 7.2 * u, 7.2 * u); ctx.restore();
      if (o.labels) { mono(ctx, Math.max(9, u * 2.2)); ctx.fillStyle = C.muted; ctx.textAlign = "center"; ctx.fillText(L[2], nodes.g[0], cy - 7 * u); ctx.textAlign = "start"; }
      const A = nodes[stops[i]], B = nodes[stops[i + 1]];
      if (o.animate !== false) dot(ctx, A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f - bh / 2 - 2.2 * u, Math.max(3, 1.5 * u), C.accent2);
    },
    attention(ctx, w, h, t, C, o) {
      const tok = o.tokens && o.tokens.length ? o.tokens : ["", "", "", "", ""], n = tok.length, left = o.labels ? w * 0.22 : w * 0.08, top = h * 0.08;
      const size = Math.min((w - left - w * 0.06) / n, (h - top - (o.labels ? h * 0.2 : h * 0.08)) / n);
      const shown = Math.min(n, t * n * 1.12);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = left + j * size, y = top + i * size; ctx.strokeRect(x, y, size, size);
        const k = Math.max(0, Math.min(1, shown - i)) * seg((shown - i) * n - j, 0, 1.5);
        if (k > 0) { ctx.globalAlpha = Math.min(1, attn[i][j] * 2.2) * k; ctx.fillStyle = C.accent; ctx.fillRect(x + 1, y + 1, size - 2, size - 2); ctx.globalAlpha = 1; }
      }
      const row = Math.min(n - 1, Math.floor(shown));
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.strokeRect(left, top + row * size, size * n, size);
      if (o.labels) { mono(ctx, Math.max(10, size / 5)); ctx.fillStyle = C.muted; ctx.textAlign = "right"; ctx.textBaseline = "middle";
        tok.forEach((s, i) => { ctx.fillStyle = i === row ? C.accent : C.muted; ctx.fillText(s, left - 8, top + i * size + size / 2); });
        ctx.textAlign = "right"; tok.forEach((s, j) => { ctx.save(); ctx.translate(left + j * size + size / 2, top + n * size + 8); ctx.rotate(-Math.PI / 5); ctx.fillStyle = C.muted; ctx.fillText(s, 0, 0); ctx.restore(); });
        ctx.textAlign = "start"; ctx.textBaseline = "alphabetic"; if (w < 420) return; mono(ctx, Math.max(9, w / 58)); ctx.fillStyle = C.muted; ctx.fillText("softmax(QKᵀ/√d)", left + n * size - ctx.measureText("softmax(QKᵀ/√d)").width, h - 8); }
    },
    matrix(ctx, w, h, t, C, o) {
      const A = [[1, 2, 0], [3, 1, 2]], B = [[2, 1], [0, 3], [1, 1]], R = [[2, 7], [8, 8]];
      const u = Math.min(w / 11.5, h / 5.6), x0 = (w - 10 * u) / 2, cy = h * (o.labels ? 0.44 : 0.5);
      const pos = { A: [x0, cy - u], B: [x0 + 4 * u, cy - 1.5 * u], C: [x0 + 8 * u, cy - u] };
      const k = Math.min(3.999, t * 4.4), cell = Math.floor(k), f = k - cell, ci = cell >> 1, cj = cell & 1, done = t * 4.4 >= 4;
      const num = (v, x, y, col) => { ctx.fillStyle = col; ctx.fillText(String(v), x + u / 2, y + u / 2); };
      ctx.font = `600 ${Math.max(o.labels ? 8 : 3, u * 0.42)}px "Poppins", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const hl = (x, y, ww, hh) => { ctx.fillStyle = C.accent; ctx.globalAlpha = 0.14; ctx.fillRect(x, y, ww, hh); ctx.globalAlpha = 1; ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, ww, hh); };
      const bracket = (x, y, cols, rows) => { ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(1, u * 0.06); const W = cols * u, H = rows * u, s = u * 0.18;
        ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x, y); ctx.lineTo(x, y + H); ctx.lineTo(x + s, y + H); ctx.moveTo(x + W - s, y); ctx.lineTo(x + W, y); ctx.lineTo(x + W, y + H); ctx.lineTo(x + W - s, y + H); ctx.stroke(); };
      if (!done) { hl(pos.A[0], pos.A[1] + ci * u, 3 * u, u); hl(pos.B[0] + cj * u, pos.B[1], u, 3 * u); }
      A.forEach((r, i) => r.forEach((v, j) => num(v, pos.A[0] + j * u, pos.A[1] + i * u, C.ink)));
      B.forEach((r, i) => r.forEach((v, j) => num(v, pos.B[0] + j * u, pos.B[1] + i * u, C.ink)));
      R.forEach((r, i) => r.forEach((v, j) => { const idx = i * 2 + j; if (done || idx < cell || (idx === cell && f > 0.75)) num(v, pos.C[0] + j * u, pos.C[1] + i * u, idx === cell && !done ? C.accent2 : C.accent); }));
      if (!done) { ctx.strokeStyle = C.accent2; ctx.lineWidth = 1.5; ctx.strokeRect(pos.C[0] + cj * u, pos.C[1] + ci * u, u, u); }
      bracket(...pos.A, 3, 2); bracket(...pos.B, 2, 3); bracket(...pos.C, 2, 2);
      ctx.fillStyle = C.muted; ctx.font = `${Math.max(o.labels ? 9 : 3, u * 0.5)}px "Poppins", sans-serif`;
      ctx.fillText("×", x0 + 3.5 * u, cy); ctx.fillText("=", x0 + 7.5 * u, cy);
      if (o.labels) {
        ctx.font = `${Math.max(9, u * 0.3)}px "Poppins", sans-serif`;
        ctx.fillText("A", pos.A[0] + 1.5 * u, pos.A[1] - u * 0.45); ctx.fillText("B", pos.B[0] + u, pos.B[1] - u * 0.45); ctx.fillText("A·B", pos.C[0] + u, pos.C[1] - u * 0.45);
        if (!done) { const terms = [0, 1, 2].map(m => `${A[ci][m]}×${B[m][cj]}`).slice(0, Math.min(3, Math.floor(f * 4) + 1));
          ctx.fillStyle = C.ink; ctx.font = `${Math.max(10, u * 0.34)}px "Poppins", sans-serif`;
          ctx.fillText(`c${ci + 1}${cj + 1} = ${terms.join(" + ")}${f > 0.75 ? " = " + R[ci][cj] : ""}`, w / 2, h * 0.86); }
      }
      ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
    },
    simplex(ctx, w, h, t, C, o) {
      const pad = Math.max(16, w * 0.08), F = frame(ctx, w, h, pad), D = 5.2, P = (x, y) => [F.X(x / D), F.Y(y / D)];
      axes(ctx, w, h, pad, C);
      const poly = [[0, 0], [4, 0], [2, 3], [0, 4]], path = [[0, 0], [0, 4], [2, 3]];
      const lines = [[[0, 4], [5.2, 1.4]], [[0.533, 5.2], [4, 0]]];
      ctx.strokeStyle = C.muted; ctx.lineWidth = 1.2;
      lines.forEach(([a, b], i) => { const k = seg(t, 0.02 + i * 0.08, 0.2 + i * 0.08); if (!k) return; const [x1, y1] = P(...a), [x2, y2] = P(a[0] + (b[0] - a[0]) * k, Math.min(D, a[1] + (b[1] - a[1]) * k));
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); });
      const fill = seg(t, 0.25, 0.4);
      if (fill) { ctx.globalAlpha = 0.16 * fill; ctx.fillStyle = C.accent; ctx.beginPath(); poly.forEach((p, i) => { const q = P(...p); i ? ctx.lineTo(...q) : ctx.moveTo(...q); }); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = fill; ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1; }
      // droite d'iso-profit 3x + 4y = z
      const z = 18 * seg(t, 0.4, 0.92);
      if (t > 0.4) { ctx.setLineDash([5, 4]); ctx.strokeStyle = C.accent2; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(...P(0, z / 4)); ctx.lineTo(...P(Math.min(D, z / 3), z / 3 > D ? (z - 3 * D) / 4 : 0)); ctx.stroke(); ctx.setLineDash([]); }
      // jeton du simplexe
      const k = seg(t, 0.42, 0.92) * (path.length - 1), i = Math.min(Math.floor(k), path.length - 2), fr = ease(k - i);
      const a = path[i], b = path[i + 1], cur = [a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr];
      poly.forEach(p => dot(ctx, ...P(...p), Math.max(2.5, w / 150), C.card, C.ink));
      if (t > 0.4) { ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...P(...path[0])); for (let j = 1; j <= i; j++) ctx.lineTo(...P(...path[j])); ctx.lineTo(...P(...cur)); ctx.stroke();
        dot(ctx, ...P(...cur), Math.max(4, w / 80), t > 0.92 ? C.accent2 : C.accent); }
      if (o.labels && o.labels.length) { mono(ctx, Math.max(10, w / 46)); ctx.fillStyle = C.muted; ctx.fillText(o.labels[0], w - pad - ctx.measureText(o.labels[0]).width, pad);
        ctx.fillText("x + 2y ≤ 8", ...P(3.4, 2.5)); ctx.fillText("3x + 2y ≤ 12", ...P(3.1, 1.4));
        if (t > 0.92) { ctx.fillStyle = C.ink; ctx.fillText(o.labels[1], ...P(2.35, 3.75)); } }
    },
    basket(ctx, w, h, t, C) {
      const floor = h * 0.9, sc = h / 128;
      ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, floor); ctx.lineTo(w, floor); ctx.stroke();
      // ligne à 3 points et raquette (vue de côté, simplifiée)
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(w * 0.46, floor); ctx.lineTo(w * 0.46, floor + 6); ctx.stroke(); ctx.setLineDash([]);
      const hx = w * 0.86, rimY = floor - 52 * sc;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + 16 * sc, floor); ctx.lineTo(hx + 16 * sc, rimY - 22 * sc); ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + 8 * sc, rimY - 24 * sc); ctx.lineTo(hx + 8 * sc, rimY + 4 * sc); ctx.stroke();
      ctx.strokeStyle = C.accent2; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(hx - 10 * sc, rimY); ctx.lineTo(hx + 8 * sc, rimY); ctx.stroke();
      ctx.strokeStyle = C.muted; ctx.lineWidth = 1; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(hx - 10 * sc + i * 6 * sc, rimY); ctx.lineTo(hx - 7 * sc + i * 4 * sc, rimY + 12 * sc); ctx.stroke(); }
      // joueuse : dribble (0-0.45), saut et tir (0.45-0.65), retombée
      const run = seg(t, 0, 0.45), px = w * (0.1 + 0.3 * run), jump = Math.sin(Math.PI * seg(t, 0.45, 0.7)) * 16 * sc, base = floor - jump;
      const step = Math.sin(t * Math.PI * 16) * (t < 0.45 ? 1 : 0.1);
      ctx.strokeStyle = C.ink; ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, 3 * sc);
      const hip = [px, base - 26 * sc], neck = [px + 2 * sc, base - 48 * sc];
      const limb = (a, b, c) => { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.stroke(); };
      limb(hip, [px + 6 * sc * step, base - 13 * sc], [px + 9 * sc * step, base]); limb(hip, [px - 6 * sc * step, base - 13 * sc], [px - 9 * sc * step, base]);
      ctx.fillStyle = C.accent; ctx.beginPath(); ctx.roundRect(px - 7 * sc, base - 49 * sc, 15 * sc, 25 * sc, 3 * sc); ctx.fill();
      ctx.fillStyle = C.card; ctx.font = `700 ${11 * sc}px "Poppins", sans-serif`; ctx.textAlign = "center"; ctx.fillText("3", px + 0.5 * sc, base - 32 * sc); ctx.textAlign = "start";
      dot(ctx, neck[0], neck[1] - 8 * sc, 6.5 * sc, C.ink);
      const shooting = t >= 0.45, hand = shooting ? [px + 10 * sc, base - 66 * sc] : [px + 14 * sc, base - 30 * sc];
      limb([neck[0], neck[1] + 3 * sc], shooting ? [px + 9 * sc, base - 56 * sc] : [px + 10 * sc, base - 38 * sc], hand);
      limb([neck[0], neck[1] + 3 * sc], [px - 8 * sc, base - 36 * sc], [px - 6 * sc, base - 26 * sc]);
      ctx.lineCap = "butt";
      // ballon
      let b;
      if (t < 0.45) b = [hand[0] + 2 * sc, floor - 3 * sc - Math.abs(Math.cos(t * Math.PI * 8)) * 26 * sc];
      else if (t < 0.55) b = [hand[0], hand[1] - 4 * sc];
      else { const k = seg(t, 0.55, 0.86), sx = w * 0.4 + 10 * sc, sy = floor - 86 * sc, ex = hx - 1 * sc, ey = rimY + 2 * sc;
        b = k < 1 ? [sx + (ex - sx) * k, sy + (ey - sy) * k - Math.sin(Math.PI * k) * 40 * sc] : [ex, ey + seg(t, 0.86, 1) * (floor - ey - 6 * sc)]; }
      dot(ctx, b[0], b[1], 5.5 * sc, C.accent2);
      if (t > 0.86 && t < 0.98) { ctx.fillStyle = C.accent2; ctx.font = `700 ${12 * sc}px "Poppins", sans-serif`; ctx.fillText("+3", hx - 34 * sc, rimY - 14 * sc); }
    },
    reading(ctx, w, h, t, C, o) {
      const L = o.labels || [], cols = [C.accent, C.accent2, C.ink, C.muted], sw = w * 0.07, base = h * 0.88;
      L.forEach((s, i) => { const x = w * 0.08 + i * (sw + 4), hh = h * (0.62 + (i % 2) * 0.12);
        ctx.fillStyle = cols[i % 4]; ctx.fillRect(x, base - hh, sw, hh);
        ctx.save(); ctx.translate(x + sw / 2, base - 8); ctx.rotate(-Math.PI / 2); ctx.fillStyle = C.card; ctx.font = `600 ${Math.max(9, sw * 0.38)}px "Poppins", sans-serif`; ctx.textBaseline = "middle"; ctx.fillText(s, 0, 0); ctx.restore(); });
      // livre ouvert dont une page se tourne
      const cx = w * 0.7, top = h * 0.3, pw = w * 0.2, ph = h * 0.48;
      ctx.fillStyle = C.card; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.rect(cx - pw, top, pw, ph); ctx.rect(cx, top, pw, ph); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let i = 1; i < 8; i++) { const y = top + i * ph / 8.5; ctx.beginPath(); ctx.moveTo(cx - pw + 8, y); ctx.lineTo(cx - 8, y); ctx.moveTo(cx + 8, y); ctx.lineTo(cx + pw - 8, y); ctx.stroke(); }
      const a = Math.cos(Math.PI * ease(t)), x = cx + pw * a;
      ctx.fillStyle = C.paper2; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(x, top - 10 * Math.sin(Math.PI * t)); ctx.lineTo(x, top + ph - 10 * Math.sin(Math.PI * t)); ctx.lineTo(cx, top + ph); ctx.closePath(); ctx.fill(); ctx.stroke();
    },
    radar(ctx, w, h, t, C, o) {
      const cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.42, ang = t * Math.PI * 2 - Math.PI / 2, L = o.labels || [];
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; [1, 0.66, 0.33].forEach(k => { ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, Math.PI * 2); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
      for (let i = 0; i < 24; i++) { ctx.globalAlpha = 0.22 * (1 - i / 24); ctx.fillStyle = C.accent; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, ang - (i + 1) * 0.03, ang - i * 0.03); ctx.closePath(); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(ang), cy + r * Math.sin(ang)); ctx.stroke();
      const spots = [[0.3, 0.7], [1.4, 0.45], [2.6, 0.8], [4.3, 0.55]];
      spots.forEach(([a0, d], i) => { const diff = ((ang - (a0 - Math.PI / 2)) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2), glow = Math.max(0, 1 - diff / 2.5);
        const x = cx + r * d * Math.cos(a0 - Math.PI / 2), y = cy + r * d * Math.sin(a0 - Math.PI / 2);
        ctx.globalAlpha = 0.25 + 0.75 * glow; dot(ctx, x, y, 4 + 3 * glow, C.accent2);
        if (L[i]) { mono(ctx, Math.max(10, w / 40)); ctx.fillStyle = C.ink; ctx.fillText(L[i], x + 9, y + 4); } ctx.globalAlpha = 1; });
    },
    travel(ctx, w, h, t, C, o) {
      const L = o.labels || ["", ""], A = [w * 0.66, h * 0.8], B = [w * 0.4, h * 0.2], K = [w * 0.15, h * 0.55];
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); } for (let y = 0; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      const q = k => [(1 - k) ** 2 * A[0] + 2 * (1 - k) * k * K[0] + k * k * B[0], (1 - k) ** 2 * A[1] + 2 * (1 - k) * k * K[1] + k * k * B[1]];
      ctx.setLineDash([6, 6]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(...A); ctx.quadraticCurveTo(...K, ...B); ctx.stroke(); ctx.setLineDash([]);
      dot(ctx, ...A, 6, C.accent); dot(ctx, ...B, 6, C.card, C.accent2); ctx.beginPath(); ctx.arc(...B, 11 + 5 * Math.sin(t * Math.PI * 4), 0, Math.PI * 2); ctx.strokeStyle = C.accent2; ctx.stroke();
      ctx.font = `600 ${Math.max(11, w / 32)}px "Poppins", sans-serif`; ctx.fillStyle = C.ink; ctx.fillText(L[0], A[0] + 12, A[1] + 5); ctx.fillText(L[1], B[0] + 18, B[1] + 5);
      const k = ease(t), p = q(k), p2 = q(Math.min(1, k + 0.01)), an = Math.atan2(p2[1] - p[1], p2[0] - p[0]), s = Math.max(8, w / 40);
      ctx.save(); ctx.translate(...p); ctx.rotate(an); ctx.fillStyle = C.accent; ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * 0.7, -s * 0.6); ctx.lineTo(-s * 0.3, 0); ctx.lineTo(-s * 0.7, s * 0.6); ctx.closePath(); ctx.fill(); ctx.restore();
    },
    music(ctx, w, h, t, C) {
      const n = 14, bw = w / (n * 1.6), base = h * 0.92;
      for (let i = 0; i < n; i++) { const v = 0.25 + 0.6 * Math.abs(Math.sin(t * Math.PI * 6 + i * 0.8) * Math.cos(i * 0.5 + t * Math.PI * 2));
        ctx.fillStyle = i % 3 ? C.accent : C.accent2; ctx.globalAlpha = 0.85; ctx.fillRect(w * 0.08 + i * bw * 1.6, base - v * h * 0.35, bw, v * h * 0.35); }
      ctx.globalAlpha = 1;
      const note = (x, y, s, double) => { ctx.fillStyle = C.ink; ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(1.5, s * 0.12);
        ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        ctx.beginPath(); ctx.moveTo(x + s * 0.38, y - s * 0.1); ctx.lineTo(x + s * 0.38, y - s * 1.5); ctx.stroke();
        if (double) { ctx.fillRect(x + s * 0.38, y - s * 1.55, s * 1.2, s * 0.22); ctx.beginPath(); ctx.moveTo(x + s * 1.58, y - s * 1.45); ctx.lineTo(x + s * 1.58, y - s * 0.4); ctx.stroke();
          ctx.save(); ctx.translate(x + s * 1.2, y - s * 0.3); ctx.rotate(-0.35); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
        else { ctx.beginPath(); ctx.moveTo(x + s * 0.38, y - s * 1.5); ctx.quadraticCurveTo(x + s * 1.1, y - s * 1.1, x + s * 0.9, y - s * 0.6); ctx.stroke(); } };
      for (let i = 0; i < 5; i++) { const k = (t + i / 5) % 1, x = w * (0.2 + 0.15 * i) + Math.sin(k * Math.PI * 2 + i) * 12, y = h * 0.62 - k * h * 0.5;
        ctx.globalAlpha = Math.sin(Math.PI * k); note(x, y, Math.max(8, h / 14), i % 2 === 0); }
      ctx.globalAlpha = 1;
    },
    hotel(ctx, w, h, t, C, o) {
      /* Une plateforme, trois sites : les chambres s'allument chacune de leur côté, sans se gêner */
      const pad = Math.max(12, w * 0.06), gap = Math.max(8, w * 0.03), sw = (w - 2 * pad - 2 * gap) / 3;
      const pw = w * 0.4, ph = h * 0.2, px = (w - pw) / 2, top = pad * 0.6, sy = h * 0.5, sh = h * 0.36;
      ctx.fillStyle = C.ink; ctx.fillRect(px, top, pw, ph);
      if (o.labels) { mono(ctx, Math.max(9, w / 40)); ctx.fillStyle = C.card; ctx.textAlign = "center"; ctx.fillText("Plateforme", w / 2, top + ph / 2 + 4); ctx.textAlign = "left"; }
      ["Cotonou", "Ouidah", "Grand-Popo"].forEach((name, i) => {
        const sx = pad + i * (sw + gap), cx = sx + sw / 2;
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(w / 2, top + ph); ctx.lineTo(cx, sy); ctx.stroke(); ctx.setLineDash([]);
        const f = ((t * 2 + i * 0.33) % 1), dx = w / 2 + (cx - w / 2) * f, dy = top + ph + (sy - top - ph) * f; dot(ctx, dx, dy, Math.max(2, w / 120), C.accent2);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.fillStyle = C.card; ctx.fillRect(sx, sy, sw, sh); ctx.strokeRect(sx, sy, sw, sh);
        const cols = 3, rows = 2, m = sw * 0.1, cw = (sw - 2 * m - (cols - 1) * m * 0.6) / cols, ch = (sh - 2 * m - m * 0.6) / rows;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const on = ((t * 3 + (i * 6 + r * 3 + c) * 0.37) % 1) < 0.5; ctx.fillStyle = on ? C.accent2 : C.paper2;
          ctx.fillRect(sx + m + c * (cw + m * 0.6), sy + m + r * (ch + m * 0.6), cw, ch); }
        if (o.labels) { mono(ctx, Math.max(8, w / 46)); ctx.fillStyle = C.muted; ctx.textAlign = "center"; ctx.fillText(name, cx, sy + sh + Math.max(11, w / 38)); ctx.textAlign = "left"; }
      });
    },
    trend(ctx, w, h, t, C) {
      const pad = Math.max(14, w * 0.06), F = frame(ctx, w, h, pad), n = trend.length, bw = (w - 2 * pad) / n * 0.6; axes(ctx, w, h, pad, C);
      trend.forEach((v, i) => { const x = F.X((i + 0.5) / n) - bw / 2; ctx.fillStyle = i === n - 1 ? C.accent2 : C.accent; ctx.globalAlpha = 0.85; ctx.fillRect(x, F.Y(v), bw, F.Y(0) - F.Y(v)); });
      ctx.globalAlpha = 1; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath();
      trend.forEach((_, i) => { const a = trend.slice(Math.max(0, i - 2), i + 1), m = a.reduce((s, v) => s + v, 0) / a.length; const x = F.X((i + 0.5) / n), y = F.Y(m + 0.06); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.stroke();
    }
  };

  /* Prépare un canvas net sur écran haute densité, renvoie ses dimensions CSS */
  const prep = cv => { const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(1, Math.round(r.width)), H = Math.max(1, Math.round(r.height));
    if (cv.width !== W * d || cv.height !== H * d) { cv.width = W * d; cv.height = H * d; }
    const ctx = cv.getContext("2d"); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H); return [ctx, W, H]; };

  const draw = (cv, id, t, opts = {}) => { const [ctx, w, h] = prep(cv); if (w < 2) return; scenes[id](ctx, w, h, t, colors(), opts); };
  return { draw, ids: Object.keys(scenes) };
})();
