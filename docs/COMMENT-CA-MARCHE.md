# Comment ce portfolio est construit

Ce guide sert à expliquer le code le jour de la présentation. Chaque partie dit **ce que voit le visiteur**, **où est le code** et **l'idée à retenir**.

## 1. L'architecture en une phrase

Un site **statique** : trois langages, aucun serveur, aucune base de données.

| Fichier | Rôle |
|---|---|
| `index.html` | La structure : les sections vides, avec des repères `id` et `data-t` |
| `content.js` | Tout le texte, en français et en anglais, dans un seul objet `window.PORTFOLIO` |
| `assets/app.js` | Remplit les sections avec le texte, gère langue, thème, menus, cartes, loupe, masque |
| `assets/figure.js` | Toutes les animations dessinées (canvas) : figures, aperçus des projets, cartes |
| `assets/intro.js` | L'écran de compte à rebours (cœur + son) |
| `assets/theme-init.js` | Petit script lu en premier : applique thème et langue avant l'affichage |
| `src/input.css` → `assets/site.css` | Le style, écrit avec Tailwind puis compilé |

**Idée à retenir** : on sépare le *contenu* (content.js), la *structure* (HTML), le *style* (CSS) et le *comportement* (JS). Changer un texte ne demande jamais de toucher au code.

## 2. Bilingue FR / EN

Chaque texte s'écrit `{ fr: "…", en: "…" }`. La fonction `tr()` choisit la bonne langue :

```js
const tr = v => (typeof v === "object" ? v[lang] : v);
```

Dans le HTML, un attribut `data-t="hero.lead"` indique où aller chercher le texte. Au clic sur **EN/FR**, on change `lang`, on met à jour `<html lang>` (important pour les lecteurs d'écran) et on relance l'affichage. Le choix est mémorisé dans `localStorage`.

## 3. Thème clair / sombre

Les couleurs sont des **variables CSS** (`--paper`, `--ink`, `--accent`…) définies deux fois : pour `[data-theme=light]` et `[data-theme=dark]`. Le bouton change seulement l'attribut `data-theme` de `<html>` : tout le site suit, animations comprises, car `figure.js` relit ces variables à chaque dessin.

## 4. Les animations (canvas)

Toutes les figures suivent la même recette :

1. une fonction de dessin reçoit `t`, un nombre entre 0 et 1 (le début et la fin de l'animation) ;
2. `requestAnimationFrame` appelle le dessin environ 60 fois par seconde avec un `t` qui augmente ;
3. on efface et on redessine tout à chaque image.

Exemple à montrer : **le produit de matrices**. Avec `t` de 0 à 1, on calcule quelle case de A·B est en cours (`cell = floor(t × 4)`), on surligne la ligne de A et la colonne de B, on affiche `c12 = 1×1 + 2×3 + 0×1 = 7`, puis on remplit la case.

**Le simplexe** : le domaine des solutions (x + 2y ≤ 8, 3x + 2y ≤ 12) se colore, la droite de profit 3x + 4y = z avance, et un point va de sommet en sommet (0,0) → (0,4) → (2,3), où z = 18 est maximal.

**La régression** : la droite est calculée pour de vrai par les moindres carrés (pente = covariance / variance).

**k-means** : les étapes sont calculées pour de vrai au chargement (affecter chaque point au centre le plus proche, puis déplacer chaque centre à la moyenne de son groupe).

## 5. L'écran d'introduction

- Le **chrono** compte de 10 à 0 ; le **tracé du cœur** reproduit la forme d'un électrocardiogramme (onde P, complexe QRS, onde T), une pulsation par seconde.
- Le **son** est fabriqué par le navigateur avec la **Web Audio API** (oscillateurs) : aucun fichier audio. Les navigateurs interdisent le son automatique, d'où le bouton « Activer le son ».
- Vidéo possible : indiquer un fichier MP4 dans `intro.video` (content.js) ; il remplace le compte à rebours.
- Accessibilité : touche Échap, intro jamais montrée si le visiteur a demandé moins d'animations dans son système, et au plus une fois toutes les 12 heures.

## 6. Les autres interactions

- **Menu flottant** (mobile) : un bouton rond en bas à droite, une info-bulle « Menu », la liste des sections. `aria-expanded` indique aux lecteurs d'écran si le menu est ouvert.
- **Section en cours** : un `IntersectionObserver` repère la section visible et la souligne dans les menus.
- **Jeu de cartes** : chaque carte reçoit une variable CSS `--k` (sa place dans la pile) ; le CSS en déduit décalage, rotation et taille. Seule la carte du dessus est animée, pour économiser la batterie.
- **Loupe** : au survol d'un argument, la loupe glisse (`transform: translateY`) et affiche son mot-clé.
- **Masque** : au clic, le masque s'envole et le texte flou devient net (`filter: blur`).

## 7. Sécurité

- Le texte est inséré avec `textContent`, jamais `innerHTML` : impossible d'injecter du code (protection XSS).
- Une **Content-Security-Policy** n'autorise que les scripts du site lui-même.
- Les liens externes n'acceptent que `https:` et `mailto:` et s'ouvrent avec `rel="noopener noreferrer"`.
- Pas de formulaire, pas de cookie, pas de base de données : rien à attaquer côté serveur.

## 8. Accessibilité et performance

Contraste des couleurs au niveau AA, focus clavier visible, lien « Aller au contenu », bouton Pause sur l'animation, descriptions des figures pour les lecteurs d'écran, polices hébergées avec le site (pas d'appel à Google), aucune bibliothèque externe. À vérifier avec Lighthouse dans Chrome (F12 → Lighthouse).

## 9. Questions qu'on peut vous poser

- *Pourquoi pas WordPress ou un modèle tout fait ?* Pour maîtriser chaque ligne, garder un site léger et montrer mes compétences.
- *Pourquoi canvas et pas des vidéos ?* Les animations sont calculées : elles suivent le thème, la langue, et pèsent quelques kilo-octets.
- *Comment ajoutez-vous un projet ?* En copiant un bloc dans `content.js` : la carte, le filtre et l'aperçu se créent seuls.
