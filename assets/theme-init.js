/* S'exécute avant l'affichage : applique le thème et la langue mémorisés (évite un flash),
   et décide si l'intro de 2 secondes doit s'afficher (une fois par visite). */
(function () {
  var root = document.documentElement, theme, lang, seen;
  try { theme = localStorage.getItem("theme"); lang = localStorage.getItem("lang"); } catch (e) {}
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
  if (theme !== "light" && theme !== "dark") theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  if (lang !== "fr" && lang !== "en") lang = /^fr\b/i.test(navigator.language || "fr") ? "fr" : "en";
  root.setAttribute("data-theme", theme);
  root.setAttribute("lang", lang);
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Intro : une fois par visite, jamais si le visiteur demande moins d'animations, ni avec ?nointro
  if (!seen && !calm && !/[?&]nointro\b/.test(location.search)) root.classList.add("intro-on");
  // Apparition des sections : désactivée si le visiteur demande moins d'animations
  if (!calm) root.classList.add("js-reveal");
})();
