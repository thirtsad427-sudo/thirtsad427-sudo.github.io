/* ==================================================================
   CONTENU DU SITE : c'est le seul fichier à modifier.
   Chaque texte s'écrit soit "texte unique", soit { fr: "…", en: "…" }.
   Ce fichier est public : n'y mettez ni mot de passe ni clé d'API.
   Liens acceptés : https://… et mailto:… uniquement.
   ================================================================== */
window.PORTFOLIO = {
  name: "Kafoui Marlyse Thirtsa Dogble",  // nom complet : bas de page, mentions légales
  shortName: "Marlyse Dogble",            // nom affiché dans la barre de navigation
  initials: "MD",
  email: "marlysedogble@gmail.com",
  location: { fr: "Calavi, Bénin", en: "Calavi, Benin" },
  cv: "",                                  // ex. "assets/cv/CV-Dogble.pdf" ; vide = bouton masqué (le CV actuel contient un numéro de téléphone)
  linkedin: "https://www.linkedin.com/in/thirtsa-dogble-9aab87394",
  github: "https://github.com/thirtsad427-sudo",   // vide = icône masquée
  instagram: "https://www.instagram.com/thirtsa_dmk/",   // vide = icône masquée
  url: "https://thirtsad427-sudo.github.io/",      // adresse du site : sert au référencement (Open Graph, sitemap)

  // Page légale : à remplir selon l'hébergeur choisi (voir README)
  host: { name: "GitHub, Inc. (GitHub Pages)", address: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA", url: "https://pages.github.com" },
  updated: "2026-12-29",

  ui: {
    nav: [
      ["top", { fr: "Accueil", en: "Home" }],
      ["projets", { fr: "Projets", en: "Projects" }],
      ["competences", { fr: "Compétences", en: "Skills" }],
      ["mondes", { fr: "Cinq mondes", en: "Five worlds" }],
      ["methode", { fr: "Méthode", en: "Method" }],
      ["apropos", { fr: "À propos", en: "About" }],
      ["audela", { fr: "Au-delà", en: "Beyond" }],
      ["contact", { fr: "Contact", en: "Contact" }]
    ],
    tagline: { fr: "Digitalisation & Sciences des données", en: "Digitalisation & Data Science" },
    contactCta: { fr: "Me contacter", en: "Contact me" },
    top: { fr: "Retour en haut", en: "Back to top" },
    skillsHint: { fr: "Touchez une carte pour voir le détail et le niveau.", en: "Select a card to see the detail and the level." },
    mondes: { fr: "Solutions utiles", en: "Useful solutions" },
    logoLabel: { fr: "Marlyse Dogble, retour à l'accueil", en: "Marlyse Dogble, back to top" },
    social: { fr: "Mes liens", en: "My links" },
    linkOpens: { fr: "ouvre un nouvel onglet", en: "opens in a new tab" },
    skip: { fr: "Aller au contenu", en: "Skip to content" },
    langSwitch: { fr: "Read in English", en: "Lire en français" },
    themeDark: { fr: "Passer au thème sombre", en: "Switch to dark theme" },
    themeLight: { fr: "Passer au thème clair", en: "Switch to light theme" },
    pause: { fr: "Pause", en: "Pause" },
    play: { fr: "Lecture", en: "Play" },
    figureLabel: { fr: "Sept méthodes qui structurent mon travail", en: "Seven methods that shape my work" },
    menu: { fr: "Menu", en: "Menu" },
    closeMenu: { fr: "Fermer le menu", en: "Close menu" },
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
    gmail: { fr: "Ouvrir dans Gmail", en: "Open in Gmail" },
    legal: { fr: "Mentions légales et confidentialité", en: "Legal notice and privacy" },
    noCookies: { fr: "Ce site n'utilise ni cookie ni traceur.", en: "This site uses no cookies or trackers." },
    back: { fr: "Retour au portfolio", en: "Back to portfolio" }
  },

  /* Référencement : description affichée par les moteurs de recherche */
  seo: {
    description: {
      fr: "Marlyse Dogble, étudiante en 2e année de Bachelor Digitalisation & Sciences des données à SCITI (Bénin). Projets, compétences et stage recherché de juin à fin août 2027.",
      en: "Marlyse Dogble, second-year Digitalisation & Data Science Bachelor student at SCITI (Benin). Projects, skills and an internship sought from June to the end of August 2027."
    }
  },

  hero: {
    headline: { fr: "Les données au service des humains.", en: "Data in the service of people." },
    role: { fr: "Bachelor Digitalisation & Sciences des données · SCITI · 2e année", en: "Bachelor in Digitalisation & Data Science · SCITI · Year 2" },
    /* Cette phrase s'écrit lettre par lettre à l'accueil (désactivé si le visiteur demande moins d'animations) */
    typed: {
      fr: "Étudiante en Digitalisation & Sciences des données. J'aime aider les gens à résoudre leurs problèmes grâce au numérique.",
      en: "Student in Digitalisation & Data Science. I like helping people solve their problems through digital tools."
    },
    sub: {
      fr: "Je cherche un stage en analyse de données ou en transformation digitale, de juin à fin août 2027, et je rejoins volontiers des projets entre étudiants ou avec des professionnels.",
      en: "I am looking for an internship in data analysis or digital transformation, from June to the end of August 2027, and I am happy to join projects with students or professionals."
    },
    ctaProjects: { fr: "Voir mes projets", en: "See my projects" },
    ctaContact: { fr: "Me contacter", en: "Contact me" },
    ctaCv: { fr: "Télécharger mon CV (PDF)", en: "Download my CV (PDF, French)" },
    facts: [
      [{ fr: "Juin – août 2027", en: "Jun – Aug 2027" }, { fr: "Stage recherché", en: "Internship sought" }],
      ["C1", { fr: "Anglais, EF SET 61/100", en: "English, EF SET 61/100" }],
      ["Calavi", { fr: "Bénin", en: "Benin" }]
    ]
  },

  /* Écran d'introduction : 2 secondes, une fois par visite (jamais si le visiteur demande moins d'animations). */
  intro: {
    enabled: true,
    formula: "y = solution(x)",
    skip: { fr: "Passer", en: "Skip" }
  },

  /* Animation d'accueil : huit figures (le dessin est dans assets/figure.js) */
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

  projects: {
    kicker: { fr: "Projets", en: "Projects" },
    title: { fr: "Des problèmes concrets, des solutions utiles.", en: "Real problems, useful solutions." },
    intro: {
      fr: "Chaque projet part d'un problème, propose une solution et mesure son impact. Les projets en préparation sont ceux que je construis ensuite.",
      en: "Each project starts from a problem, proposes a solution and measures its impact. Projects in progress are the ones I am building next."
    }
  },
  categories: {
    analytics: { fr: "Analyse de données", en: "Data analysis" },
    process: { fr: "Processus et digitalisation", en: "Process and digitalisation" },
    dev: { fr: "Développement logiciel", en: "Software development" },
    genai: { fr: "IA générative", en: "Generative AI" },
    optim: { fr: "Optimisation et mathématiques", en: "Optimisation and maths" }
  },
  /* Ordre d'affichage : les projets réalisés d'abord. `hidden: true` garde une place sans rien afficher. */
  projectList: [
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
      context: { fr: "Projet collectif réalisé avec une entreprise, SCITI", en: "Team project carried out with a company, SCITI" },
      problem: { fr: "Comment circule l'information dans l'entreprise, et où se situent les goulots d'étranglement ?", en: "How does information flow inside the company, and where are the bottlenecks?" },
      role: { fr: "Chargée de la modélisation : écouter l'entreprise décrire son activité lors de l'entretien, trier et traiter l'information recueillie, puis la transformer en processus.", en: "In charge of the modelling: listening as the company described its activity during the interview, sorting and processing what was collected, then turning it into processes." },
      solution: { fr: "Cartographie des flux d'information et modélisation des processus dans Camunda Modeler, pour identifier les goulots d'étranglement.", en: "Mapped information flows and modelled the processes in Camunda Modeler to identify bottlenecks." },
      impact: { fr: "Carte de modélisation BPMN et rapport d'analyse critique, présentés à l'entreprise.", en: "BPMN process map and a critical analysis report, presented to the company." },
      stack: ["BPMN 2.0", "Camunda Modeler", { fr: "Analyse métier", en: "Business analysis" }],
      demo: "", repo: ""
    },
    {
      category: "dev", status: "done", figure: "hotel",
      title: { fr: "Gestion hôtelière multi-sites", en: "Multi-site hotel management" },
      context: { fr: "Projet fil rouge en Java, SCITI", en: "Java running project, SCITI" },
      problem: { fr: "Un hôtel présent à Cotonou, Ouidah et Grand-Popo doit être géré depuis une seule plateforme, sans que la gestion d'un site vienne perturber celle d'un autre (problèmes de concurrence).", en: "A hotel with sites in Cotonou, Ouidah and Grand-Popo must be run from one platform, without the management of one site interfering with another (concurrency issues)." },
      role: { fr: "Conception et programmation en Java : une usine de chambres (Factory), le calcul du prix selon la période ou le client (Strategy), les options comme le spa ou le petit-déjeuner (Decorator), la notification des réservations (Observer).", en: "Design and Java programming: a room factory (Factory), pricing by season or customer (Strategy), options such as spa or breakfast (Decorator), booking notifications (Observer)." },
      solution: { fr: "Programmation orientée objet : des chambres ajoutées aux hôtels, liées à des réservations, elles-mêmes liées aux clients, comme dans la vraie vie. Plusieurs design patterns, gestion de la concurrence et tests unitaires.", en: "Object-oriented design: rooms added to hotels, linked to bookings, themselves linked to customers, as in real life. Several design patterns, concurrency handling and unit tests." },
      impact: { fr: "Un système de gestion hôtelière validé à l'école, avec des tests unitaires qui passent. Le développement piloté par les tests (TDD) n'a pas été suivi tout au long du projet : c'est ce que je ferais dès le départ la prochaine fois.", en: "A hotel management system validated at school, with passing unit tests. Test-driven development (TDD) was not followed throughout: it is what I would do from day one next time." },
      stack: ["Java", { fr: "Programmation orientée objet", en: "Object-oriented programming" }, "Design patterns", { fr: "Concurrence", en: "Concurrency" }, { fr: "Tests unitaires", en: "Unit tests" }],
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
    },
    {
      category: "optim", status: "planned", figure: "simplex",
      title: { fr: "Maximiser un profit sous contraintes", en: "Maximising profit under constraints" },
      context: { fr: "Projet personnel, à partir du cours d'optimisation linéaire", en: "Personal project, building on my linear optimisation course" },
      problem: { fr: "Avec des ressources limitées (heures machine, matière, budget), quelle production rapporte le plus ?", en: "With limited resources (machine hours, materials, budget), which production plan earns the most?" },
      solution: { fr: "Traduire le problème en modèle linéaire, le résoudre avec l'algorithme du simplexe, puis lire le dual : il donne la valeur de chaque ressource.", en: "Turn the problem into a linear model, solve it with the simplex algorithm, then read the dual: it prices each resource." },
      impact: { fr: "Objectif : un notebook Python qui part d'un cas réel, avec le raisonnement à la main et la vérification par un solveur.", en: "Goal: a Python notebook built on a real case, with the reasoning by hand and a solver check." },
      stack: ["Python", "SciPy", { fr: "Simplexe", en: "Simplex" }, { fr: "Dualité", en: "Duality" }],
      demo: "", repo: ""
    },
    /* Places réservées, non affichées tant que `hidden` est vrai : retirez la ligne `hidden: true` et remplissez les champs. */
    { hidden: true, category: "dev", status: "planned", figure: "tree", title: { fr: "Plateforme étudiante", en: "Student platform" }, context: "", problem: "", solution: "", impact: "", stack: [], demo: "", repo: "" },
    { hidden: true, category: "process", status: "planned", figure: "bpmn", title: { fr: "Site d'entreprise", en: "Company website" }, context: "", problem: "", solution: "", impact: "", stack: [], demo: "", repo: "" }
  ],

  skills: {
    kicker: { fr: "Compétences", en: "Skills" },
    title: { fr: "Ce que j'apprends et pratique.", en: "What I learn and practise." },
    cards: [
      { title: { fr: "Programmation", en: "Programming" }, blurb: { fr: "Écrire du code clair qui fait le travail.", en: "Writing clear code that gets the job done." },
        levels: { 3: ["Python", "Java"], 1: ["React", "Flutter"] } },
      { title: { fr: "Statistiques", en: "Statistics" }, blurb: { fr: "Comprendre ce que disent les chiffres.", en: "Understanding what the numbers say." },
        levels: { 3: ["R"], 2: [{ fr: "Probabilités et statistiques", en: "Probability and statistics" }, { fr: "Tests d'hypothèses", en: "Hypothesis testing" }, { fr: "Algèbre linéaire", en: "Linear algebra" }, { fr: "Optimisation linéaire", en: "Linear optimisation" }] } },
      { title: { fr: "Analyse de données", en: "Data analysis" }, blurb: { fr: "Collecter, nettoyer et traiter.", en: "Collecting, cleaning and processing." },
        levels: { 3: [{ fr: "KPI et tableaux de bord", en: "KPIs and dashboards" }], 2: ["pandas", "NumPy", "Excel", "Machine learning"] } },
      { title: { fr: "Bases de données", en: "Databases" }, blurb: { fr: "Structurer et retrouver l'information.", en: "Structuring and retrieving information." },
        levels: { 2: ["SQL", "UML", "MERISE"] } },
      { title: { fr: "Processus métiers", en: "Business processes" }, blurb: { fr: "Modéliser comment le travail circule.", en: "Modelling how work flows." },
        levels: { 3: [{ fr: "BPMN et Camunda Modeler", en: "BPMN and Camunda Modeler" }, { fr: "Analyse métier", en: "Business analysis" }], 2: [{ fr: "Conduite du changement", en: "Change management" }] } },
      { title: { fr: "Projets numériques", en: "Digital projects" }, blurb: { fr: "Planifier, suivre et livrer.", en: "Planning, tracking and delivering." },
        levels: { 3: ["Notion", "Canva"], 2: [{ fr: "Gestion de projet", en: "Project management" }, "RACI", { fr: "Méthodes agiles", en: "Agile methods" }, "Figma"] } }
    ]
  },
  levels: {
    3: { fr: "Appliqué en projet", en: "Applied in a project" },
    2: { fr: "Étudié", en: "Studied" },
    1: { fr: "En apprentissage", en: "Learning" }
  },

  /* Cinq mondes, un seul fil : le fil ocre se dessine pendant le défilement */
  worlds: {
    kicker: { fr: "À la croisée de", en: "Where these meet" },
    title: { fr: "Cinq mondes, un seul fil.", en: "Five worlds, one thread." },
    center: { fr: "Solutions utiles", en: "Useful solutions" },
    items: [
      [{ fr: "Psychologie humaine", en: "Human psychology" }, { fr: "Comprendre les besoins et les comportements.", en: "Understanding needs and behaviour." }],
      [{ fr: "Design UX", en: "UX design" }, { fr: "Rendre les parcours simples et clairs.", en: "Making journeys simple and clear." }],
      [{ fr: "Développement web", en: "Web development" }, { fr: "Donner vie aux idées.", en: "Bringing ideas to life." }],
      [{ fr: "Conception produit", en: "Product design" }, { fr: "Construire ce qui compte vraiment.", en: "Building what truly matters." }],
      [{ fr: "Digitalisation des process", en: "Process digitalisation" }, { fr: "Faire gagner du temps aux équipes.", en: "Saving teams time." }]
    ]
  },

  method: {
    kicker: { fr: "Ma manière de travailler", en: "How I work" },
    title: { fr: "Un problème, une méthode claire.", en: "One problem, one clear method." },
    steps: [
      [{ fr: "Écouter", en: "Listen" }, { fr: "Comprendre le vrai besoin.", en: "Understand the real need." }],
      [{ fr: "Analyser", en: "Analyse" }, { fr: "Regarder les données et le contexte.", en: "Look at the data and the context." }],
      [{ fr: "Concevoir", en: "Design" }, { fr: "Imaginer une solution simple.", en: "Imagine a simple solution." }],
      [{ fr: "Construire", en: "Build" }, { fr: "Tester, ajuster, livrer.", en: "Test, adjust, deliver." }]
    ],
    quote: { fr: "Faire le lien entre les besoins métiers et les possibilités de la technologie.", en: "Linking business needs with what technology makes possible." }
  },

  certifications: [
    [{ fr: "MOOC Gestion de projet, Centrale Lille (Rémi Bachelet) : certificat du parcours classique", en: "Project Management MOOC, Centrale Lille (Rémi Bachelet): certificate, core track" }, ""],
    [{ fr: "EF SET English Certificate : 61/100, niveau C1", en: "EF SET English Certificate: 61/100, C1 level" }, ""],
    [{ fr: "GCI World, certificat de fin de formation (avril 2026) : Python, SQL, NumPy, pandas, visualisation", en: "GCI World certificate of completion (April 2026): Python, SQL, NumPy, pandas, visualisation" }, ""]
  ],

  about: {
    kicker: { fr: "À propos", en: "About" },
    title: { fr: "Technique d'un côté, humain de l'autre.", en: "Technical on one side, human on the other." },
    paragraphs: [
      { fr: "Je suis en 2e année de Bachelor à SCITI (Sèmè City), une formation conçue avec l'appui du Groupe des Écoles Centrale. Sa nature pluridisciplinaire me donne une vision à la fois technique et métier de la transformation numérique.",
        en: "I am in the second year of the Bachelor at SCITI (Sèmè City), a programme designed with support from Groupe des Écoles Centrale. Its multidisciplinary nature gives me both a technical and a business view of digital transformation." },
      { fr: "Mon objectif : analyser des problèmes concrets et concevoir des solutions numériques utiles, en faisant le lien entre les besoins des équipes et ce que la technologie permet.",
        en: "My goal: analyse real problems and design useful digital solutions, linking the needs of teams with what technology makes possible." }
    ],
    summary: { fr: "En résumé : un profil data et digitalisation qui part du terrain, raisonne avec rigueur et livre des solutions utiles.", en: "In short: a data and digitalisation profile that starts from the field, reasons rigorously and delivers useful solutions." },
    motiveTitle: { fr: "Ce qui me motive", en: "What drives me" },
    motive: [
      { fr: "Les défis.", en: "Challenges." },
      { fr: "Résoudre des problèmes.", en: "Solving problems." },
      { fr: "Aider les autres.", en: "Helping others." },
      { fr: "Les maths, la logique.", en: "Maths and logic." }
    ],
    seekTitle: { fr: "Ce que je cherche", en: "What I'm looking for" },
    seek: {
      fr: "Aider les organisations à améliorer leurs processus grâce aux données et à la technologie, et à répondre vraiment à leurs besoins. Concevoir des solutions qui règlent de vrais problèmes, et améliorer celles qui existent.",
      en: "Helping organisations improve their processes through data and technology, and truly meet their needs. Designing solutions that solve real problems, and improving existing ones."
    },
    /* « Derrière le masque » : ce qui ne figure nulle part ailleurs sur le site (le caractère et les valeurs) */
    maskTitle: { fr: "Derrière le masque", en: "Behind the mask" },
    maskHint: { fr: "Cliquez sur le masque pour découvrir ce que je défends.", en: "Click the mask to see what I stand for." },
    maskOn: { fr: "Remettre le masque", en: "Put the mask back on" },
    maskOff: { fr: "Retirer le masque", en: "Take the mask off" },
    maskLead: { fr: "Discrète, mais déterminée.", en: "Quiet, but determined." },
    maskText: {
      fr: "En groupe, je parle peu : je préfère observer. Derrière le masque, je suis curieuse, empathique et exigeante envers moi-même, et je ne m'arrête pas tant que la solution n'est pas juste.",
      en: "In a group I speak little: I prefer to observe. Behind the mask I am curious, empathetic and demanding of myself, and I do not stop until the solution is right."
    },
    valuesTitle: { fr: "Ce que je défends", en: "What I stand for" },
    values: [
      [{ fr: "L'éthique avant le profit", en: "Ethics before profit" }, { fr: "Le juste passe avant le rentable.", en: "What is right comes before what pays." }],
      [{ fr: "L'utilité réelle", en: "Real usefulness" }, { fr: "Mon travail doit servir concrètement.", en: "My work has to serve a concrete purpose." }],
      [{ fr: "Le respect", en: "Respect" }, { fr: "Différents, mais capables de travailler ensemble.", en: "Different, yet able to work together." }],
      [{ fr: "Apprendre en continu", en: "Continuous learning" }, { fr: "Chaque projet doit me faire progresser.", en: "Every project should help me grow." }]
    ],
    educationTitle: { fr: "Formation", en: "Education" },
    education: [
      ["2025 – 2029", { fr: "Bachelor Digitalisation & Sciences des données, SCITI, Sèmè City, Cotonou", en: "Bachelor in Digitalisation & Data Science, SCITI, Sèmè City, Cotonou" }],
      ["2024", { fr: "Baccalauréat série C, CSCPJC, Calavi", en: "Baccalaureate, maths and physics (série C), CSCPJC, Calavi" }]
    ],
    certTitle: { fr: "Certifications et langues", en: "Certifications and languages" },
    languages: { fr: "Français, anglais (C1)", en: "French, English (C1)" }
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
      { scene: "music", tag: { fr: "Respiration", en: "Breathing space" }, title: { fr: "Musique", en: "Music" },
        text: { fr: "J'en ai joué ; aujourd'hui, la musique m'aide à me détendre et à retrouver ma concentration.", en: "I used to play; today music helps me unwind and refocus." } }
    ]
  },

  contact: {
    kicker: { fr: "Contact", en: "Contact" },
    title: { fr: "Un défi ? Parlons-en.", en: "A challenge? Let's talk." },
    text: {
      fr: "Je suis ouverte aux projets, aux stages (juin à fin août 2027) et aux collaborations autour des données et du numérique. Je réponds sous 48 heures.",
      en: "I am open to projects, internships (June to the end of August 2027) and collaborations around data and digital work. I reply within 48 hours."
    },
    reachTitle: { fr: "Écrire", en: "Write" },
    followTitle: { fr: "Me suivre", en: "Follow me" },
    locationLabel: { fr: "Localisation", en: "Location" },
    together: { fr: "Travaillons ensemble.", en: "Let's work together." }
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
       { fr: "Les liens vers LinkedIn, GitHub ou Instagram mènent à des services soumis à leurs propres règles. Les textes et visuels de ce site sont la propriété de leur autrice ; les polices Poppins et League Spartan sont sous licence SIL Open Font License.", en: "Links to LinkedIn, GitHub or Instagram lead to services with their own policies. Texts and visuals belong to their author; the Poppins and League Spartan fonts are under the SIL Open Font License." }]
    ],
    hostMissing: { fr: "À compléter : nom, adresse et site de l'hébergeur.", en: "To be completed: host name, address and website." },
    updated: { fr: "Mise à jour le", en: "Last updated" }
  }
};
