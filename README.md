# Portfolio de Thirtsa Marlyse Dogble

Site statique (HTML, CSS Tailwind compilé, JavaScript). Bilingue FR/EN, thème clair/sombre, sans cookie ni traceur.

## Modifier le contenu
Tout le texte est dans `content.js`. Chaque texte s'écrit `"texte"` ou `{ fr: "…", en: "…" }`.
- Ajouter un projet : copier un bloc de `projects`, changer `status` (`done` ou `planned`), `category`, les textes et `stack`.
  `demo` et `repo` : liens https (laisser `""` pour masquer le bouton). `figure` : `trend`, `bpmn`, `tree`, `attention`, `regression` ou `kmeans`.
- Niveaux de compétence : 3 = appliqué en projet, 2 = étudié ou certifié, 1 = en apprentissage.
- Réseaux : renseigner `github` et `instagram` (liens https complets) ; un champ vide masque la ligne.
  `whatsapp` : le numéro affiché devient public et ouvre une discussion WhatsApp. `shortName` : nom de la barre de navigation.
- CV : remplacer `assets/cv/CV-Dogble.pdf` (garder le même nom, ou changer `cv`).
- Page légale : remplir `host` (nom, adresse, site de l'hébergeur) une fois le site déployé.

## Modifier le style (facultatif)
Couleurs et composants : `src/input.css`. Puis recompiler :

    npm install
    npm run build:css

`assets/site.css` est déjà compilé : aucune étape de build n'est nécessaire pour déployer.

## Tester en local
    python3 -m http.server 8000     # puis http://localhost:8000

## Déployer sur GitHub Pages (gratuit)
1. Créer un compte sur github.com et activer la double authentification.
2. Nouveau dépôt **public** nommé `votre-pseudo.github.io` (remplacer par votre pseudo GitHub).
3. « Add file → Upload files » : glisser **le contenu** du dossier (y compris le fichier caché `.nojekyll`), puis « Commit changes ».
4. Settings → Pages → Build and deployment → Source : « Deploy from a branch », Branch : `main` / `(root)` → Save.
5. Après quelques minutes, le site est en ligne à `https://votre-pseudo.github.io`.
6. Remplir `host` dans `content.js` : `GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, github.com`.
7. Renseigner `github` (et `instagram`) dans `content.js`.

Limite de GitHub Pages : pas d'en-têtes HTTP personnalisés. La CSP intégrée aux pages s'applique, mais pas la protection
anti-iframe. Pour l'avoir, déployer le même dossier sur Vercel ou Netlify (`vercel.json` et `_headers` sont fournis).

Astuce : ajouter `?nointro` à l'adresse pour ouvrir le site sans le compte à rebours (pratique en entretien).

## Présenter le code
Voir `docs/COMMENT-CA-MARCHE.md`.

## Sécurité (familles de failles étudiées avec DVWA)
| Risque | Mesure |
|---|---|
| XSS | `textContent` uniquement, CSP `script-src 'self'` sans script en ligne |
| Liens piégés | `https:`, `mailto:` et fichiers `assets/` seulement ; `rel="noopener noreferrer"` |
| Injection SQL / commandes | Pas de serveur ni de base de données |
| CSRF, force brute, sessions | Pas de compte ni de formulaire envoyé |
| Upload / inclusion | Aucun envoi ni chargement dynamique |
| Clickjacking | `frame-ancestors 'none'`, `X-Frame-Options: DENY` (Vercel, Netlify) |
| Dépendances | Aucune bibliothèque externe ; polices hébergées avec le site |

À faire aussi : double authentification sur GitHub et l'hébergeur, aucune clé d'API dans le code.

## Données personnelles
Le CV publié contient le numéro de téléphone : il devient public. Pour l'éviter, publier une version du CV sans téléphone.
