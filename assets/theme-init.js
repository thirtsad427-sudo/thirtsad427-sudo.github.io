/* S'exécute avant l'affichage : applique le thème et la langue mémorisés (évite un flash),
   et décide si l'écran d'introduction doit s'afficher. */
(function () {
  var root = document.documentElement, theme, lang, seen;
  try { theme = localStorage.getItem("theme"); lang = localStorage.getItem("lang"); seen = Date.now() - Number(localStorage.getItem("introSeenAt") || 0) < 12 * 3600 * 1000; } catch (e) {}
  if (theme !== "light" && theme !== "dark") theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  if (lang !== "fr" && lang !== "en") lang = /^fr\b/i.test(navigator.language || "fr") ? "fr" : "en";
  root.setAttribute("data-theme", theme);
  root.setAttribute("lang", lang);
  // Intro : au plus une fois toutes les 12 heures, jamais si l'utilisateur a demandé moins d'animations, ni avec ?nointro
  if (!seen && !matchMedia("(prefers-reduced-motion: reduce)").matches && !/[?&]nointro\b/.test(location.search)) root.classList.add("intro-on");
})();
