# Comment ce portfolio est construit

Ce guide sert à expliquer le code le jour de la présentation. Pour chaque partie : **ce que voit le visiteur**, **où est le code** et **l'idée à retenir**.

## 1. L'architecture en une phrase

Un site **statique** : du HTML, du CSS et du JavaScript, sans serveur ni base de données.

| Fichier | Rôle |
|---|---|
| `index.html` | La structure : des sections vides avec des repères (`id`, `data-t`) |
| `content.js` | Tout le texte, en français et en anglais, dans un objet `window.PORTFOLIO` |
| `assets/theme.css` | Couleurs (brun, ocre, crème), polices, composants, verre dépoli, impression |
| `assets/site.css` | Les classes de mise en page de Tailwind (déjà compilées) |
| `assets/app.js` | Remplit les sections et gère langue, thème, menus, cartes, effets |
| `assets/figure.js` | Toutes les animations dessinées sur `canvas` |
| `assets/intro.js` | L'intro de 2 secondes |
| `assets/theme-init.js` | Lu en premier : applique thème et langue avant l'affichage |

**Idée à retenir** : on sépare le *contenu* (content.js), la *structure* (HTML), le *style* (CSS) et le *comportement* (JS). Changer un texte ne demande jamais de toucher au code.

## 2. Français / anglais

Chaque texte s'écrit `{ fr: "…", en: "…" }`. La fonction `tr()` choisit la bonne langue. Dans le HTML, `data-t="hero.typed"` dit où aller chercher le texte dans `content.js`. Au clic sur **EN/FR**, on change la langue et on réaffiche tout. Le choix est mémorisé dans `localStorage`.

## 3. Thème clair / sombre

Les couleurs sont des variables CSS (`--paper`, `--ink`, `--ocre`…) définies deux fois dans `theme.css` : une fois pour `:root` (clair) et une fois pour `[data-theme=dark]`. Le bouton change l'attribut `data-theme` de la page : toutes les couleurs suivent d'un coup. `theme-init.js` applique le bon thème avant l'affichage pour éviter un flash blanc.
Règle du design : l'ocre sert de fond, de filet ou de point, **jamais de texte sur fond crème** (illisible). Sur un bouton ocre, le texte est brun.

## 4. L'intro de 2 secondes (`intro.js`)

Un `canvas` dessine deux axes, une ligne pointillée et un point ocre qui monte. Deux textes (« y = solution(x) », puis le nom) apparaissent en fondu. Le tout est piloté par le temps écoulé (`requestAnimationFrame`) : à 1,7 s, un fondu de 0,3 s ferme l'intro.
- Le bouton **Passer** et la touche **Échap** la ferment tout de suite.
- Elle ne s'affiche qu'**une fois par visite** (`sessionStorage`) et jamais si le visiteur a demandé moins d'animations.
- Pendant l'intro, le reste de la page est `inert` : le clavier ne peut pas y aller.

## 5. La phrase qui s'écrit (accueil)

La phrase complète est écrite en deux versions : une invisible (`typed-ghost`) qui réserve la place, et une qui se remplit lettre par lettre avec `setTimeout`. Les lecteurs d'écran lisent la phrase entière (`sr-only`). Avec « moins d'animations », la phrase s'affiche d'un coup.

## 6. Les effets de souris (une idée par zone)

Un seul écouteur `pointermove` dans `app.js` gère trois effets, uniquement avec une vraie souris (`(hover: hover) and (pointer: fine)`, jamais au toucher) :
- **Tilt** : les cartes de projets s'inclinent de 6° au maximum. On calcule la position de la souris dans la carte et on écrit des variables CSS `--rx` et `--ry`.
- **Spotlight** : un halo ocre suit la souris, seulement sur les blocs bruns (`.spot`).
- **Bouton magnétique** : « Voir mes projets », « Me contacter » et les icônes de réseaux se rapprochent du curseur (variables `--tx`, `--ty`) quand il est à moins de 60 px.
Tout est coupé avec `prefers-reduced-motion`.

## 7. Les cartes de compétences

Six cartes, chacune avec un bouton (`<button aria-expanded>`) et un panneau caché. Au clic, ou avec Entrée ou Espace, une variable `openSkill` retient la carte ouverte ; les autres se referment. Le panneau classe les compétences par niveau : appliqué en projet, étudié, en apprentissage. Échap referme la carte.

## 8. Le verre dépoli

Seulement trois endroits : le menu fixe, le menu déroulant du téléphone et la carte de compétence ouverte. Le principe, dans `theme.css` :

```css
background: rgb(var(--glass-rgb) / 0.8);   /* fond à 80 % d'opacité */
backdrop-filter: blur(14px);               /* flou de ce qui est derrière */
```
Si le navigateur ne connaît pas `backdrop-filter`, un bloc `@supports not (...)` remet un fond plein.

## 9. Cinq mondes, un seul fil

Un `<svg>` est posé sur la liste. En JavaScript, on mesure la position de chaque élément et du cercle « Solutions utiles », puis on trace des courbes (`path` avec des courbes de Bézier). Pour « dessiner » le fil pendant le défilement, on utilise `stroke-dasharray` (la longueur du trait) et `stroke-dashoffset` (la partie cachée) : en réduisant le décalage quand on descend, le trait s'allonge. Sur téléphone, le fil devient une ligne verticale vers le cercle.

## 10. Apparition des sections

Un `IntersectionObserver` surveille les blocs `.reveal`. Quand l'un entre à l'écran, il reçoit la classe `in` (opacité et position animées en CSS), puis on arrête de le surveiller : l'effet n'a lieu qu'une fois.

## 11. Les animations dessinées (`figure.js`)

Chaque scène est une fonction qui reçoit un temps `t` entre 0 et 1 et dessine l'image correspondante sur le `canvas`. La boucle `requestAnimationFrame` fait avancer `t`. La même fonction sert à l'accueil, aux aperçus des projets et aux cartes « Au-delà des cours ».

## 12. Menu, retour en haut et navigation

Le menu reste visible (`position: sticky`). Un `IntersectionObserver` repère la section au milieu de l'écran et souligne le lien correspondant. Sous 1024 px, un bouton rond ouvre un menu déroulant. Le bouton « retour en haut » apparaît après 700 px de défilement. Le défilement est doux grâce à `scroll-behavior: smooth` (coupé avec « moins d'animations »).

## 13. Sécurité (les familles de failles de DVWA)

- **XSS** : tout texte passe par `textContent`, jamais `innerHTML`. La politique de sécurité (CSP) de `index.html` interdit tout script ou style écrit dans le HTML.
- **Liens** : la fonction `safe()` n'accepte que `https:`, `mailto:` et les fichiers de `assets/`.
- **Pas de serveur, pas de formulaire, pas de cookie** : donc pas d'injection SQL, de CSRF ni de session à voler.
- **Polices et scripts hébergés avec le site** : aucune ressource externe.

## 14. Référencement (SEO)

- `index.html` : titre, description, adresse canonique et balises **Open Graph** (l'aperçu du lien sur LinkedIn et WhatsApp, avec `assets/og.png`).
- `robots.txt` et `sitemap.xml` : disent aux moteurs quoi lire.
- **Données structurées `Person`** : `app.js` fabrique un bloc JSON-LD à partir de `content.js` (nom, formation, compétences, liens). Il n'est pas écrit dans le HTML, car la CSP interdit les scripts en ligne ; Google exécute le JavaScript et le lit quand même.

## 15. Impression

La feuille `@media print` de `theme.css` cache les menus et boutons, ouvre toutes les cartes de compétences, affiche le texte du masque et écrit l'adresse après chaque lien.
