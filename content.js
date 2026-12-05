/* ==================================================================
   CONTENU DU SITE : c'est le seul fichier à modifier.
   Chaque texte s'écrit soit "texte unique", soit { fr: "…", en: "…" }.
   Ce fichier est public : n'y mettez ni mot de passe ni clé d'API.
   Liens acceptés : https://… et mailto:… uniquement.
   ================================================================== */
window.PORTFOLIO = {
  name: "Kafoui Marlyse Thirtsa Dogble",  // nom complet : bas de page, mentions légales
  shortName: "Marlyse Dogble",            // nom affiché dans la barre de navigation
  initials: "TD",
  email: "marlysedogble@gmail.com",
  location: { fr: "Calavi, Bénin", en: "Calavi, Benin" },
  cv: "assets/cv/CV-Dogble.pdf",          // laisser "" pour masquer le bouton
  linkedin: "https://www.linkedin.com/in/thirtsa-dogble-9aab87394",
  github: "",                              // ex. "https://github.com/pseudo" ; vide = masqué
  instagram: "",                           // ex. "https://www.instagram.com/pseudo" ; vide = masqué
  whatsapp: "+229 01 61 33 97 75",         // numéro affiché ; vide = masqué (le numéro devient public)

  // Page légale : à remplir selon l'hébergeur choisi (voir README)
  host: { name: "", address: "", url: "" },
  updated: "2026-12-04",

  ui: {
    nav: [
      ["projets", { fr: "Projets", en: "Projects" }],
      ["competences", { fr: "Compétences", en: "Skills" }],
      ["apropos", { fr: "À propos", en: "About" }],
      ["audela", { fr: "Au-delà des cours", en: "Beyond school" }],
      ["pourquoi", { fr: "Pourquoi moi", en: "Why me" }],
      ["contact", { fr: "Contact", en: "Contact" }]
    ],
    tagline: { fr: "data & digitalisation", en: "data & digitalisation" },
    hello: { fr: "Bonjour, je suis", en: "Hi, I'm" },
    contactCta: { fr: "Me contacter", en: "Contact me" },
    skip: { fr: "Aller au contenu", en: "Skip to content" },
    langSwitch: { fr: "Read in English", en: "Lire en français" },
    themeDark: { fr: "Passer au thème sombre", en: "Switch to dark theme" },
    themeLight: { fr: "Passer au thème clair", en: "Switch to light theme" },
    pause: { fr: "Pause", en: "Pause" },
    play: { fr: "Lecture", en: "Play" },
    figureLabel: { fr: "Sept méthodes qui structurent mon travail", en: "Seven methods that shape my work" },
    menu: { fr: "Menu", en: "Menu" },
    closeMenu: { fr: "Fermer le menu", en: "Close menu" },
    print: { fr: "Version imprimable (PDF)", en: "Printable version (PDF)" },
    soon: { fr: "Lien à venir", en: "Link coming soon" },
    next: { fr: "Carte suivante", en: "Next card" },
    prev: { fr: "Carte précédente", en: "Previous card" },
    role: { fr: "Mon rôle", en: "My role" },
    all: { fr: "Tous", en: "All" },
    problem: { fr: "Problématique", en: "Business question" },
    solution: { fr: "Solution", en: "Solution" },
    impact: { fr: "Impact et livrable", en: "Impact and deliverable" },
    demo: { fr: "Voir la démo", en: "Live demo" },
    repo: { fr: "Voir le code", en: "Source code" },
    planned: { fr: "En préparation", en: "In progress" },
    done: { fr: "Réalisé", en: "Completed" },
    preview: { fr: "Illustration du projet", en: "Project illustration" },
    copy: { fr: "Copier l'adresse", en: "Copy address" },
    copied: { fr: "Adresse copiée", en: "Address copied" },
    copyFail: { fr: "Copie impossible : sélectionnez l'adresse à la main.", en: "Copy failed: select the address manually." },
    write: { fr: "Écrire un e-mail", en: "Send an email" },
    legal: { fr: "Mentions légales et confidentialité", en: "Legal notice and privacy" },
    noCookies: { fr: "Ce site n'utilise ni cookie ni traceur.", en: "This site uses no cookies or trackers." },
    back: { fr: "Retour au portfolio", en: "Back to portfolio" }
  },

  hero: {
    headline: { fr: ["Des données claires pour des ", "décisions justes", "."], en: ["Clear data for ", "sound decisions", "."] },
    lead: {
      fr: "J'analyse les données et les processus pour aider les organisations à décider et à se digitaliser.",
      en: "I analyse data and business processes to help organisations make decisions and go digital."
    },
    sub: {
      fr: "Étudiante en 2e année de Bachelor Digitalisation & Sciences des données à SCITI (Bénin). Je cherche un stage de mai à mi-août 2027 et je rejoins volontiers des projets, entre étudiants ou avec des professionnels.",
      en: "Second-year Digitalisation & Data Science student at SCITI (Benin). I am looking for an internship from May to mid-August 2027, and I am happy to join projects with students or professionals."
    },
    ctaProjects: { fr: "Découvrir mes projets", en: "See my projects" },
    ctaCv: { fr: "Télécharger mon CV (PDF)", en: "Download my CV (PDF, French)" },
    facts: [
      [{ fr: "2e année", en: "Year 2" }, { fr: "Bachelor Digitalisation & Sciences des données, SCITI", en: "Digitalisation & Data Science Bachelor, SCITI" }],
      ["C1", { fr: "Anglais, EF SET 61/100", en: "English, EF SET 61/100" }],
      [{ fr: "Stage", en: "Internship" }, { fr: "Mai à mi-août 2027", en: "May to mid-August 2027" }]
    ]
  },

  /* Écran d'introduction : compte à rebours avant l'ouverture du site.
     Il s'affiche au plus une fois toutes les 12 heures, et jamais si le visiteur a demandé moins d'animations. */
  intro: {
    enabled: true,
    seconds: 10,
    // Pour remplacer le compte à rebours par une vidéo : déposer le fichier dans assets/ et indiquer son nom,
    // par exemple "assets/intro.mp4" (format MP4, moins de 5 Mo). Laisser "" pour garder le compte à rebours.
    video: "",
    title: { fr: "Êtes-vous prêt ?", en: "Are you ready?" },
    sub: { fr: "Le portfolio s'ouvre dans", en: "The portfolio opens in" },
    soundOn: { fr: "Activer le son", en: "Turn sound on" },
    soundOff: { fr: "Couper le son", en: "Mute" }
  },

  /* Animation d'accueil : sept figures (le dessin est dans assets/figure.js) */
  figures: [
    { id: "regression", year: "1805", name: { fr: "moindres carrés", en: "least squares" }, title: { fr: "Régression linéaire", en: "Linear regression" },
      caption: { fr: "Trouver la droite qui résume une tendance", en: "Finding the line that sums up a trend" } },
    { id: "matrix", year: "1858", name: { fr: "matrices", en: "matrices" }, title: { fr: "Produit de matrices", en: "Matrix product" },
      caption: { fr: "Chaque case : une ligne fois une colonne", en: "Each cell: one row times one column" } },
    { id: "simplex", year: "1947", name: { fr: "simplexe", en: "simplex" }, title: { fr: "Optimisation linéaire", en: "Linear optimisation" },
      caption: { fr: "Le simplexe va de sommet en sommet jusqu'au profit maximal", en: "The simplex walks vertex to vertex to the maximum profit" },
      labels: { fr: ["max z = 3x + 4y", "z* = 18 en (2, 3)"], en: ["max z = 3x + 4y", "z* = 18 at (2, 3)"] } },
    { id: "kmeans", year: "1957", name: { fr: "k-means", en: "k-means" }, title: { fr: "Regroupement k-means", en: "k-means clustering" },
      caption: { fr: "Faire émerger des groupes de clients", en: "Letting customer segments emerge" } },
    { id: "tree", year: "1984", name: { fr: "arbres", en: "trees" }, title: { fr: "Arbre de décision", en: "Decision tree" },
      caption: { fr: "Découper un problème en questions simples", en: "Splitting a problem into simple questions" } },
    { id: "bpmn", year: "2004", name: { fr: "BPMN", en: "BPMN" }, title: { fr: "Processus métier BPMN", en: "BPMN business process" },
      caption: { fr: "Suivre l'information d'une étape à l'autre", en: "Following information from step to step" },
      labels: { fr: ["Collecter", "Analyser", "Valide ?", "Décider", "Corriger"], en: ["Collect", "Analyse", "Valid?", "Decide", "Fix"] } },
    { id: "attention", year: "2017", name: { fr: "attention", en: "attention" }, title: { fr: "Attention des Transformers", en: "Transformer attention" },
      caption: { fr: "Relier chaque mot à son contexte", en: "Linking each word to its context" },
      tokens: { fr: ["les", "données", "guident", "chaque", "décision"], en: ["data", "guides", "every", "good", "decision"] } }
  ],

  projectsIntro: {
    fr: "Chaque projet part d'une question métier. Les projets en préparation sont ceux que je construis pour compléter mon profil.",
    en: "Each project starts from a business question. Projects in progress are the ones I am building next."
  },
  categories: {
    analytics: { fr: "Analyse de données", en: "Data analysis" },
    process: { fr: "Processus et digitalisation", en: "Process and digitalisation" },
    ml: { fr: "Machine learning", en: "Machine learning" },
    genai: { fr: "IA générative et automatisation", en: "Generative AI and automation" },
    optim: { fr: "Optimisation et mathématiques", en: "Optimisation and maths" }
  },
  projects: [
    {
      category: "analytics", status: "done", figure: "trend",
      title: { fr: "Analyse des tendances clients", en: "Customer trend analysis" },
      context: { fr: "Projet de fin de semestre, SCITI", en: "End-of-semester project, SCITI" },
      problem: { fr: "Quelles tendances se dégagent des données clients, et quelles décisions en tirer ?", en: "What trends emerge from customer data, and which decisions should follow?" },
      solution: { fr: "Collecte et organisation des données au format CSV avec Python, analyse des tendances majeures, indicateurs clés (KPI) et tableaux de bord de suivi.", en: "Collected and organised CSV data with Python, analysed the main trends, defined KPIs and tracking dashboards." },
      impact: { fr: "Recommandations stratégiques et rapports de synthèse, présentés devant la promotion.", en: "Strategic recommendations and summary reports, presented to the class." },
      stack: ["Python", "R", "CSV", "KPI", { fr: "Tableaux de bord", en: "Dashboards" }],
      demo: "", repo: ""
    },
    {
      category: "process", status: "done", figure: "bpmn",
      title: { fr: "Modélisation des processus métiers", en: "Business process modelling" },
      context: { fr: "Projet collectif, SCITI", en: "Team project, SCITI" },
      problem: { fr: "Comment circule l'information entre les équipes métier, et où se situent les contraintes ?", en: "How does information flow between business teams, and where are the constraints?" },
      solution: { fr: "Cartographie des flux d'information, modélisation des tâches des équipes et analyse métier dans Camunda Modeler.", en: "Mapped information flows, modelled team tasks and ran a business analysis in Camunda Modeler." },
      impact: { fr: "Carte de modélisation BPMN et rapport d'analyse critique.", en: "BPMN process map and a critical analysis report." },
      stack: ["BPMN 2.0", "Camunda Modeler", { fr: "Analyse métier", en: "Business analysis" }],
      demo: "", repo: ""
    },
    {
      category: "optim", status: "planned", figure: "simplex",
      title: { fr: "Maximiser un profit sous contraintes", en: "Maximising profit under constraints" },
      context: { fr: "Projet personnel, à partir du cours d'optimisation linéaire", en: "Personal project, building on my linear optimisation course" },
      problem: { fr: "Avec des ressources limitées (heures machine, matière, budget), quelle production rapporte le plus ?", en: "With limited resources (machine hours, materials, budget), which production plan earns the most?" },
      solution: { fr: "Traduire le problème en modèle linéaire (variables, objectif, contraintes), le résoudre avec l'algorithme du simplexe, puis lire le dual : il donne la valeur de chaque ressource et montre laquelle vaut la peine d'être augmentée.", en: "Turn the problem into a linear model (variables, objective, constraints), solve it with the simplex algorithm, then read the dual: it prices each resource and shows which one is worth increasing." },
      impact: { fr: "Objectif : un notebook Python qui part d'un cas réel, avec le raisonnement à la main et la vérification par un solveur.", en: "Goal: a Python notebook built on a real case, with the reasoning by hand and a solver check." },
      stack: ["Python", "SciPy", { fr: "Simplexe", en: "Simplex" }, { fr: "Dualité", en: "Duality" }],
      demo: "", repo: ""
    },
    {
      category: "ml", status: "planned", figure: "tree",
      title: { fr: "Prédire le départ de clients", en: "Predicting customer churn" },
      context: { fr: "Projet personnel", en: "Personal project" },
      problem: { fr: "Quels clients risquent de partir, et sur lesquels agir en priorité ?", en: "Which customers are likely to leave, and who should be contacted first?" },
      solution: { fr: "Nettoyage de données imparfaites, modèles de classification comparés, interface de démonstration.", en: "Cleaning imperfect data, comparing classification models, building a demo interface." },
      impact: { fr: "Objectif : publier le code, les métriques mesurées (F1, AUC) et une démo en ligne.", en: "Goal: publish the code, measured metrics (F1, AUC) and a live demo." },
      stack: ["Python", "pandas", "scikit-learn", "Streamlit"],
      demo: "", repo: ""
    },
    {
      category: "genai", status: "planned", figure: "attention",
      title: { fr: "Assistant documentaire", en: "Document assistant" },
      context: { fr: "Projet personnel", en: "Personal project" },
      problem: { fr: "Comment retrouver vite une réponse fiable dans une masse de documents internes ?", en: "How can staff quickly find a reliable answer across many internal documents?" },
      solution: { fr: "Recherche dans les documents puis génération de la réponse avec ses sources (approche RAG).", en: "Search the documents, then generate an answer that cites its sources (RAG approach)." },
      impact: { fr: "Objectif : une démo qui cite toujours ses sources, et un README qui explique les limites.", en: "Goal: a demo that always cites its sources, and a README that states the limits." },
      stack: ["Python", { fr: "API de LLM", en: "LLM API" }, "ChromaDB"],
      demo: "", repo: ""
    }
  ],

  skillsIntro: {
    fr: "Le niveau indique où la compétence a été mise en œuvre.",
    en: "The level shows where each skill has been put to use."
  },
  levels: {
    3: { fr: "Appliqué en projet", en: "Applied in a project" },
    2: { fr: "Étudié en cours ou certifié", en: "Studied or certified" },
    1: { fr: "En apprentissage", en: "Learning" }
  },
  skills: [
    { domain: { fr: "Mathématiques et optimisation", en: "Maths and optimisation" }, items: [
      [{ fr: "Optimisation linéaire : modélisation, simplexe, dualité", en: "Linear optimisation: modelling, simplex, duality" }, 2],
      [{ fr: "Algèbre linéaire, calcul matriciel", en: "Linear algebra, matrices" }, 2],
      [{ fr: "Probabilités et statistiques", en: "Probability and statistics" }, 2] ] },
    { domain: { fr: "Données et statistiques", en: "Data and statistics" }, items: [
      ["Python", 3], [{ fr: "KPI et tableaux de bord", en: "KPIs and dashboards" }, 3], ["SQL", 2], ["pandas, NumPy", 2],
      [{ fr: "Tests d'hypothèses, inférence", en: "Hypothesis testing, inference" }, 2], ["Excel", 2], ["R", 3], ["Machine learning", 2] ] },
    { domain: { fr: "Digitalisation et processus", en: "Digitalisation and processes" }, items: [
      ["BPMN, Camunda Modeler", 3], [{ fr: "Analyse métier", en: "Business analysis" }, 3], ["UML, MERISE", 2],
      [{ fr: "Gestion de projet, matrice RACI", en: "Project management, RACI" }, 2], [{ fr: "Méthodes agiles", en: "Agile methods" }, 2],
      [{ fr: "Conduite du changement", en: "Change management" }, 2] ] },
    { domain: { fr: "Produit et outils numériques", en: "Product and digital tools" }, items: [
      [{ fr: "Design UX/UI (Figma)", en: "UX/UI design (Figma)" }, 2], ["React", 1], ["Flutter", 1],
      ["Notion, Slack, Google Workspace, Canva", 3] ] }
  ],
  certifications: [
    [{ fr: "MOOC Gestion de projet, Centrale Lille (Rémi Bachelet) : certificat du parcours classique", en: "Project Management MOOC, Centrale Lille (Rémi Bachelet): certificate, core track" }, ""],
    [{ fr: "EF SET English Certificate : 61/100, niveau C1", en: "EF SET English Certificate: 61/100, C1 level" }, ""],
    [{ fr: "GCI World, certificat de fin de formation (avril 2026) : Python, SQL, NumPy, pandas, visualisation", en: "GCI World certificate of completion (April 2026): Python, SQL, NumPy, pandas, visualisation" }, ""]
  ],

  about: {
    maskTitle: { fr: "Derrière le masque", en: "Behind the mask" },
    maskHint: { fr: "Cliquez sur le masque pour découvrir qui je suis", en: "Click the mask to see who I am" },
    maskOn: { fr: "Remettre le masque", en: "Put the mask back on" },
    maskOff: { fr: "Retirer le masque", en: "Take the mask off" },
    /* Brouillon à réécrire avec vos mots */
    who: [
      { fr: "Sous le masque, il y a Marlyse : une étudiante béninoise calme et observatrice, qui aime comprendre avant d'agir. J'écoute beaucoup, je pose des questions, puis je structure.",
        en: "Behind the mask is Marlyse: a calm, observant student from Benin who likes to understand before acting. I listen a lot, ask questions, then bring structure." },
      { fr: "Les maths m'ont appris la rigueur : modéliser un problème avant de le résoudre. Le basket m'a appris à jouer collectif et à décider vite. Mon super-pouvoir, c'est de relier les deux : voir les personnes derrière les chiffres.",
        en: "Maths taught me rigour: model a problem before solving it. Basketball taught me teamwork and quick decisions. My superpower is linking the two: seeing the people behind the numbers." },
      { fr: "Ce qui m'anime : l'analyse de données et la transformation digitale, à condition qu'elles servent un objectif concret de l'organisation et des personnes qui la font vivre.",
        en: "What drives me: data analysis and digital transformation, as long as they serve a concrete goal for the organisation and the people who make it work." }
    ],
    valuesTitle: { fr: "Ce que je défends", en: "What I stand for" },
    values: [
      [{ fr: "L'éthique avant le profit", en: "Ethics before profit" }, { fr: "Le juste passe avant le rentable.", en: "What is right comes before what pays." }],
      [{ fr: "L'utilité réelle", en: "Real usefulness" }, { fr: "Mon travail doit servir concrètement.", en: "My work has to serve a concrete purpose." }],
      [{ fr: "Le respect", en: "Respect" }, { fr: "Différents, mais capables de travailler ensemble.", en: "Different, yet able to work together." }],
      [{ fr: "Apprendre en continu", en: "Continuous learning" }, { fr: "Chaque projet doit me faire progresser.", en: "Every project should help me grow." }]
    ],
    pathTitle: { fr: "Mon cap", en: "Where I'm heading" },
    path: [
      [{ fr: "Aujourd'hui", en: "Today" }, { fr: "2e année du Bachelor Digitalisation & Sciences des données de SCITI (Sèmè City), une formation conçue avec l'appui du Groupe des Écoles Centrale.", en: "Second year of SCITI's Digitalisation & Data Science Bachelor (Sèmè City), a programme designed with support from Groupe des Écoles Centrale." }],
      [{ fr: "Prochaine étape", en: "Next step" }, { fr: "Un stage ou une alternance, des certifications data, l'anglais professionnel et un réseau actif.", en: "An internship or work-study, data certifications, professional English and an active network." }],
      [{ fr: "Vision", en: "Vision" }, { fr: "Concevoir des solutions digitales qui règlent de vrais problèmes, et améliorer celles qui existent pour qu'elles servent mieux les personnes qui les utilisent.", en: "Design digital solutions that solve real problems, and improve existing ones so they better serve the people who use them." }]
    ],
    educationTitle: { fr: "Formation", en: "Education" },
    education: [
      ["2025 – 2029", { fr: "Bachelor Digitalisation & Sciences des données, SCITI, Sèmè City, Cotonou", en: "Bachelor in Digitalisation & Data Science, SCITI, Sèmè City, Cotonou" }],
      ["2024", { fr: "Baccalauréat série C, CSCPJC, Calavi", en: "Baccalaureate, maths and physics (série C), CSCPJC, Calavi" }]
    ],
    certTitle: { fr: "Certifications et langues", en: "Certifications and languages" },
    languages: { fr: "Français, anglais (C1)", en: "French, English (C1)" },
    interestsTitle: { fr: "En dehors des cours", en: "Outside class" },
    interests: { fr: "Basket, lecture, veille numérique, voyages, musique.", en: "Basketball, reading, tech watch, travel, music." }
  },

  /* Section « Au-delà des cours » : un jeu de cartes, une animation par carte */
  beyond: {
    title: { fr: "Au-delà des cours", en: "Beyond school" },
    intro: { fr: "Ce qui me ressource et nourrit ma façon de travailler.", en: "What recharges me and shapes the way I work." },
    hint: { fr: "Touchez la carte pour passer à la suivante.", en: "Tap the card to see the next one." },
    cards: [
      { scene: "basket", tag: { fr: "Sport", en: "Sport" }, title: { fr: "Basket, ailière (poste 3)", en: "Basketball, small forward (position 3)" },
        text: { fr: "Sur l'aile, on lit le jeu, on crée des espaces et on décide vite : tirer, passer ou pénétrer. C'est là que j'ai appris à jouer collectif.", en: "On the wing you read the game, create space and decide fast: shoot, pass or drive. That is where I learned to play as a team." } },
      { scene: "reading", tag: { fr: "Lecture", en: "Reading" }, title: { fr: "Lire pour grandir", en: "Reading to grow" },
        labels: { fr: ["Dév. perso", "Éducation", "Science-fiction", "Polar"], en: ["Self-help", "Education", "Sci-fi", "Crime"] },
        text: { fr: "Développement personnel, éducation, science-fiction et polars : grandir, imaginer d'autres mondes, suivre un raisonnement jusqu'au bout.", en: "Self-development, education, science fiction and crime novels: growing, imagining other worlds, following reasoning to the end." } },
      { scene: "radar", tag: { fr: "Curiosité", en: "Curiosity" }, title: { fr: "Veille numérique", en: "Tech watch" },
        labels: { fr: ["IA", "Data", "No-code", "Cybersécurité"], en: ["AI", "Data", "No-code", "Security"] },
        text: { fr: "Je suis l'actualité de la data, de l'IA et de la transformation digitale pour garder un temps d'avance.", en: "I follow news in data, AI and digital transformation to stay one step ahead." } },
      { scene: "travel", tag: { fr: "Ouverture", en: "Openness" }, title: { fr: "Voyages", en: "Travel" },
        labels: { fr: ["Cotonou", "Londres, un jour"], en: ["Cotonou", "London, one day"] },
        text: { fr: "Découvrir d'autres cultures et d'autres façons de travailler. Destination rêvée : l'Angleterre.", en: "Discovering other cultures and ways of working. Dream destination: England." } },
      { scene: "music", tag: { fr: "Respiration", en: "Breathing space" }, title: { fr: "Musique", en: "Music" },
        text: { fr: "J'en ai joué ; aujourd'hui, la musique m'aide à me détendre et à retrouver ma concentration.", en: "I used to play; today music helps me unwind and refocus." } }
    ]
  },

  /* Section « Pourquoi me choisir ? » : la loupe se pose sur l'argument survolé */
  why: {
    title: { fr: "Pourquoi me choisir ?", en: "Why choose me?" },
    summary: { fr: "En résumé : un profil data et digitalisation qui part du terrain, raisonne avec rigueur et livre des solutions utiles.", en: "In short: a data and digitalisation profile that starts from the field, reasons rigorously and delivers useful solutions." },
    items: [
      { key: { fr: "Data × processus", en: "Data × process" }, title: { fr: "Je comprends le chiffre et le terrain", en: "I understand the numbers and the field" },
        text: { fr: "Je relie l'analyse de données (Python, R, SQL) à la modélisation des processus (BPMN).", en: "I connect data analysis (Python, R, SQL) with process modelling (BPMN)." } },
      { key: { fr: "Rigueur", en: "Rigour" }, title: { fr: "Je modélise avant de résoudre", en: "I model before I solve" },
        text: { fr: "Formée aux maths (bac C, algèbre, optimisation linéaire), je pose le problème, puis je vérifie mes résultats.", en: "Trained in maths (science baccalaureate, algebra, linear optimisation), I frame the problem, then check my results." } },
      { key: { fr: "Écoute", en: "Listening" }, title: { fr: "Je pars du besoin réel", en: "I start from real needs" },
        text: { fr: "J'observe et je pose des questions avant de proposer une solution que les gens utiliseront vraiment.", en: "I observe and ask questions before proposing a solution people will actually use." } },
      { key: { fr: "Progression", en: "Growth" }, title: { fr: "J'apprends vite et je partage", en: "I learn fast and share" },
        text: { fr: "Bilingue français-anglais (C1), certifiée en data et en gestion de projet.", en: "Bilingual French-English (C1), certified in data and project management." } }
    ]
  },

  contact: {
    reachTitle: { fr: "Me contacter", en: "Get in touch" },
    followTitle: { fr: "Suivre mon travail", en: "Follow my work" },
    locationLabel: { fr: "Localisation", en: "Location" },
    title: { fr: "Travaillons ensemble", en: "Let's work together" },
    text: {
      fr: "Un stage en analyse de données ou en transformation digitale (mai à mi-août 2027), un projet étudiant ou une collaboration professionnelle ? Écrivez-moi : je réponds sous 48 heures.",
      en: "An internship in data analysis or digital transformation (May to mid-August 2027), a student project or a professional collaboration? Email me: I reply within 48 hours."
    }
  },

  legal: {
    title: { fr: "Mentions légales et confidentialité", en: "Legal notice and privacy" },
    sections: [
      [{ fr: "Éditrice du site", en: "Site publisher" },
       { fr: "Site personnel et non commercial de {name}, étudiante, {location}. Contact : {email}.", en: "Personal, non-commercial website of {name}, student, {location}. Contact: {email}." }],
      [{ fr: "Hébergement", en: "Hosting" }, { fr: "{host}", en: "{host}" }],
      [{ fr: "Données personnelles", en: "Personal data" },
       { fr: "Ce site ne collecte aucune donnée personnelle : pas de formulaire, pas de compte, pas de mesure d'audience. Si vous m'écrivez par e-mail, votre message sert uniquement à vous répondre et n'est pas partagé. L'hébergeur peut conserver des journaux techniques (adresse IP, date de visite) pour la sécurité du service.", en: "This site collects no personal data: no form, no account, no analytics. If you email me, your message is only used to reply and is never shared. The host may keep technical logs (IP address, visit time) for security." }],
      [{ fr: "Cookies et stockage local", en: "Cookies and local storage" },
       { fr: "Aucun cookie ni traceur publicitaire. Votre navigateur garde seulement votre choix de langue et de thème (stockage local), qui sert à afficher le site comme vous l'avez demandé ; ce type de stockage n'exige pas de consentement. Vous pouvez l'effacer dans les réglages de votre navigateur.", en: "No cookies or ad trackers. Your browser only keeps your language and theme choice (local storage) to display the site as you asked; this kind of storage needs no consent. You can clear it in your browser settings." }],
      [{ fr: "Vos droits", en: "Your rights" },
       { fr: "Conformément au Code du numérique du Bénin (livre V) et au RGPD pour les visiteurs de l'Union européenne, vous pouvez demander l'accès, la rectification ou la suppression d'un échange en écrivant à {email}. Vous pouvez aussi saisir l'APDP (Bénin) ou la CNIL (France).", en: "Under Benin's Digital Code (Book V) and the GDPR for visitors from the European Union, you can ask to access, correct or delete our exchanges by writing to {email}. You may also contact the APDP (Benin) or the CNIL (France)." }],
      [{ fr: "Liens externes et propriété", en: "External links and ownership" },
       { fr: "Les liens vers LinkedIn ou GitHub mènent à des services soumis à leurs propres règles. Les textes et visuels de ce site sont la propriété de leur autrice ; les polices Inter Tight et JetBrains Mono sont sous licence SIL Open Font License.", en: "Links to LinkedIn or GitHub lead to services with their own policies. Texts and visuals belong to their author; the Inter Tight and JetBrains Mono fonts are under the SIL Open Font License." }]
    ],
    hostMissing: { fr: "À compléter : nom, adresse et site de l'hébergeur.", en: "To be completed: host name, address and website." },
    updated: { fr: "Mise à jour le", en: "Last updated" }
  }
};
