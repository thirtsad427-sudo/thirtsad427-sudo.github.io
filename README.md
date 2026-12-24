# Portfolio de Marlyse Dogble

Site statique (HTML, CSS, JavaScript). Bilingue FR/EN, thème clair/sombre, sans cookie ni traceur. Style brun et ocre d'après le PDF Canva « Portfolio Thirtsa D. ».

## Modifier le contenu
Tout le texte est dans `content.js`. Chaque texte s'écrit `"texte"` ou `{ fr: "…", en: "…" }`.
- **Projets** (`projectList`) : copier un bloc, changer `status` (`done` ou `planned`), `category`, les textes et `stack`. `demo` et `repo` : liens https ; vides, les boutons n'apparaissent pas. `figure` : `trend`, `bpmn`, `hotel`, `tree`, `attention`, `simplex`, `regression` ou `kmeans`. Deux places sont réservées (plateforme étudiante, site d'entreprise) : elles ne s'affichent pas tant que la ligne `hidden: true` est là.
- **Compétences** (`skills.cards`) : chaque carte a trois listes possibles, `3` (appliqué en projet), `2` (étudié) et `1` (en apprentissage).
- **Réseaux** : `github`, `instagram` et `linkedin` (liens https complets) ; un champ vide masque l'icône.
- **CV** : mettre le chemin dans `cv` (par exemple `"assets/cv/CV-Dogble.pdf"`) pour afficher le bouton de téléchargement. Vide, le bouton est masqué. Attention : un CV avec un numéro de téléphone rend ce numéro public.
- **Adresse du site** : `url`, utilisée pour le référencement. À changer si le site change d'adresse (et dans `index.html`, `robots.txt`, `sitemap.xml`).
- **Page légale** : `host` (hébergeur).

## Modifier le style
Couleurs, polices et composants : `assets/theme.css` (un simple fichier CSS, rien à compiler). Les couleurs sont des variables en haut du fichier, une série pour le thème clair et une pour le thème sombre.
`assets/site.css` ne contient que les classes de mise en page de Tailwind, déjà compilées. Seulement si vous ajoutez de nouvelles classes Tailwind dans le HTML ou le JS :

    npm install
    npm run build:css

## Tester en local
    python3 -m http.server 8000     # puis http://localhost:8000
Ajoutez `?nointro` à l'adresse pour ouvrir le site sans l'intro.

## Publier sur GitHub Pages (gratuit)
1. Créer un compte sur github.com et activer la double authentification.
2. Nouveau dépôt **public** nommé `votre-pseudo.github.io`.
3. « Add file → Upload files » : glisser **le contenu** du dossier (y compris le fichier caché `.nojekyll`), puis « Commit changes ».
4. Settings → Pages → Build and deployment → Source : « Deploy from a branch », Branch : `main` / `(root)` → Save.
5. Après 2 à 3 minutes, le site est en ligne à `https://votre-pseudo.github.io`.
6. Pour une modification : ouvrir le fichier sur GitHub, cliquer sur le crayon, modifier, « Commit changes ». Le site se met à jour tout seul.

## Inscrire le site dans Google Search Console
1. Aller sur search.google.com/search-console et se connecter avec un compte Google.
2. « Ajouter une propriété » → choisir **Préfixe d'URL** et saisir `https://thirtsad427-sudo.github.io/`.
3. Choisir la validation **Balise HTML** : Google donne une ligne `<meta name="google-site-verification" content="…">`. La coller dans `<head>` de `index.html` (sur GitHub, avec le crayon), valider, puis cliquer sur « Valider » dans Search Console.
4. Menu « Sitemaps » : saisir `sitemap.xml` et envoyer.
5. Menu « Inspection de l'URL » : coller l'adresse du site, puis « Demander une indexation ». L'apparition dans Google prend de quelques jours à quelques semaines.

## Sécurité (familles de failles étudiées avec DVWA)
| Risque | Mesure |
|---|---|
| XSS | `textContent` uniquement, CSP `script-src 'self'` sans script ni style dans le HTML |
| Liens piégés | `https:`, `mailto:` et fichiers `assets/` seulement ; `rel="noopener noreferrer"` |
| Injection SQL / commandes | Pas de serveur ni de base de données |
| CSRF, force brute, sessions | Pas de compte ni de formulaire |
| Upload / inclusion | Aucun envoi ni chargement dynamique |
| Clickjacking | `frame-ancestors 'none'`, `X-Frame-Options: DENY` (Vercel, Netlify seulement) |
| Dépendances | Aucune bibliothèque ; polices (Poppins, League Spartan, licence SIL OFL) hébergées avec le site |

Limite de GitHub Pages : pas d'en-têtes HTTP personnalisés. La CSP intégrée aux pages s'applique, mais pas la protection anti-iframe (`vercel.json` et `_headers` sont fournis pour Vercel ou Netlify).

## Présenter le code
Voir `docs/COMMENT-CA-MARCHE.md`.
