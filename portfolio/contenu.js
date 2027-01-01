const A_PROPOS = [
  "Je construis mon parcours autour de l’informatique, du développement d’applications et des systèmes d’information. Les projets universitaires me permettent de mettre en pratique les notions du BUT, du modèle de données jusqu’à l’interface et aux échanges avec les utilisateurs.",
  "En alternance, je découvre le développement dans un environnement professionnel : comprendre l’existant, prendre en compte les besoins, faire évoluer des modules et vérifier leur comportement. J’aime particulièrement relier les choix techniques à l’usage concret d’une application.",
  "Après le BUT et la licence, je souhaite poursuivre en Master Consulting et Management des Systèmes d’Information à l’IAE Montpellier. Je m’intéresse aux métiers qui associent informatique, relation client, gestion de projet et accompagnement des équipes."
];

const BADGES = [
  {
    titre: "Investi dans la vie étudiante",
    organisme: "Université de Montpellier",
    date: "Mai 2026"
  },
  {
    titre: "MOOC CNIL",
    organisme: "CNIL",
    date: "Décembre 2025",
    detail: "Droits numériques et RGPD"
  },
  {
    titre: "Participant à la Nuit de l’Info 2025",
    organisme: "Université de Montpellier",
    date: "Décembre 2025",
    detail: "IUT Montpellier-Sète / Polytech Montpellier"
  },
  {
    titre: "Participation à la Code Game Jam 2025 — 9e édition",
    organisme: "Université de Montpellier",
    date: "Février 2025",
    detail: "Travail d’équipe"
  }
];

const EXPERIENCES = [
  {
    periode: "Sept. 2026 — aujourd’hui · 5 mois",
    type: "Alternance",
    titre: "Analyste développeur",
    organisme: "Armonie",
    resume: "Je développe des modules de PGI et participe aux échanges autour des nouvelles fonctionnalités et des retours utilisateurs. Les noms des clients et les informations internes restent confidentiels.",
    details: "Je contribue à faire évoluer une application historique vers Symfony, en conservant les formats de données issus de l’AS/400 et les règles métier. Je participe aussi à l’administration de bases de données et au développement de tests end-to-end et d’API.",
    lieu: "Montpellier, Occitanie, France · Sur site",
    contrat: "Contrat en alternance",
    tags: ["PHP", "Symfony", "JavaScript", "Twig", "SQL", "Tests E2E", "GitLab", "Jira"]
  },
  {
    periode: "Avr. 2026 — juil. 2026 · 4 mois",
    type: "Stage",
    titre: "Stagiaire en développement Web",
    organisme: "Triotech",
    resume: "Stage de quatre mois consacré à l’apprentissage de Symfony, Vue.js et JavaScript, ainsi qu’à l’intégration d’API et à l’utilisation de frameworks CSS comme Bootstrap.",
    details: "Découverte des requêtes API et de leur utilisation, avec Twig et PhpStorm dans l’environnement de développement.",
    lieu: "Montpellier, Occitanie, France · Sur site",
    contrat: "Stage · 4 mois",
    tags: ["Symfony", "Vue.js", "JavaScript", "API", "Twig", "Bootstrap", "PhpStorm"]
  },
  {
    periode: "Nov. 2025 — mars 2026 · 5 mois",
    type: "CDD à temps partiel",
    titre: "Étudiant tuteur",
    organisme: "IUT Montpellier-Sète",
    resume: "Accompagnement d’étudiants dans le cadre d’une activité de tutorat.",
    details: "Expérience mobilisant le tutorat et la communication technique.",
    lieu: "Montpellier, Occitanie, France · Sur site",
    contrat: "CDD à temps partiel · 5 mois",
    tags: ["Tutorat", "Communication technique"]
  }
];

const PROJETS = [
  {
    type: "Projet personnel · en production",
    meta: "Depuis 2026",
    titre: "Vélociraptouch",
    accent: "le site de l’association",
    resume: "J’ai conçu et développé seul le site de mon association de rugby à 5. Il rassemble l’accueil, une boutique, les comptes membres, l’agenda, le suivi des présences et un espace d’administration avec export PDF.",
    role: "Un projet de bout en bout, aujourd’hui utilisé en production par l’association.",
    tags: ["Symfony", "PHP", "Twig", "Doctrine", "Gestion de projet"],
    liens: [
      { url: "https://velociraptouch.fr/", label: "Visiter le site" },
      { url: "https://github.com/gabrielscomagebelinpro-netizen/velociraptouch", label: "Voir le dépôt GitHub" }
    ]
  },
  {
    type: "Projet universitaire · en équipe",
    meta: "BUT 3 · depuis décembre 2025",
    titre: "MiniPrint",
    accent: "de la borne au tirage",
    resume: "MiniPrint automatise l’impression de photos dans une salle d’arcade : l’utilisateur scanne un QR code, ouvre le site, importe et personnalise sa photo, puis lance l’impression. Le parcours prévoit un paiement via une plateforme tierce.",
    role: "J’ai pris en charge la relation client, le front-end et la logique métier des parcours essentiels, notamment la priorisation des user stories critiques.",
    tags: ["JavaScript", "HTML", "CSS", "Node.js", "Relation client", "User stories"],
    liens: []
  },
  {
    type: "Projet universitaire · en équipe",
    meta: "BUT 3",
    titre: "Annuaire de profils",
    accent: "des données maîtrisées",
    resume: "Application de gestion de profils avec visibilité publique, privée ou non répertoriée, comptes utilisateurs, formulaires, signalements et interface d’administration. Les profils peuvent aussi être consultés via une API JSON.",
    role: "J’ai contribué à l’architecture et aux vues, aux formulaires CRUD, aux commandes Symfony, aux traductions et aux subscribers. Le projet m’a appris à organiser les responsabilités entre contrôleurs, services et interfaces.",
    tags: ["PHP", "Symfony", "Twig", "Doctrine", "Formulaires", "API", "Traduction"],
    liens: [
      { url: "https://webinfo.iutmontp.univ-montp2.fr/~terretteh/g4-annuaire-scoma/public/", label: "Voir l’application" },
      { url: "https://gitlabinfo.iutmontp.univ-montp2.fr/scomag/g4-annuaire-scoma", label: "Voir le dépôt GitLab" }
    ]
  },
  {
    type: "Projet universitaire · en équipe",
    meta: "BUT 3 · R4.01 Développement Web",
    titre: "Cinéclub",
    accent: "noter et explorer des films",
    resume: "Mini-cinéclub connecté à une base de données : ajouter des membres et des films, attribuer des notes, consulter les moyennes et afficher les évaluations par membre ou par film. Les modifications mettent l’interface à jour sans rechargement complet.",
    role: "Le projet m’a permis de suivre le cheminement d’une action utilisateur entre l’interface, les échanges AJAX et l’enregistrement des données.",
    tags: ["JavaScript", "AJAX", "PHP", "SQL", "HTML", "CSS"],
    liens: [
      { url: "https://gitlabinfo.iutmontp.univ-montp2.fr/r4.01-developpementweb/etu/scomag/ProjetCineclub/-/tree/main?ref_type=heads", label: "Voir le dépôt GitLab" }
    ]
  },
  {
    type: "Projet étudiant · équipe de cinq",
    meta: "Code Game Jam 2025",
    titre: "Un jeu créé en 30 heures",
    accent: "thème : « Mélodie à l’infini »",
    resume: "Avec quatre camarades, j’ai participé à la conception d’un jeu pendant la Code Game Jam. Le format intensif nous a amenés à répartir les tâches, avancer sous contrainte de temps et présenter notre réalisation à des professionnels du jeu vidéo.",
    role: "Une expérience d’équipe qui m’a fait pratiquer la programmation dans un temps limité et découvrir le rythme d’un projet collectif.",
    tags: ["Jeu vidéo", "Travail d’équipe", "Code Game Jam"],
    images: [
      { src: "../CSS/cgj1.png", alt: "Équipe au travail pendant la Code Game Jam 2025" },
      { src: "../CSS/badge-cgj.png", alt: "Badge de participation à la Code Game Jam 2025" },
      { src: "../CSS/Jeucgj.png", alt: "Capture du jeu réalisé pendant la Code Game Jam" }
    ],
    liens: [
      { url: "https://cgj.bpaul.fr/", label: "Découvrir la Code Game Jam" }
    ]
  },
  {
    type: "Événement étudiant · équipe",
    meta: "Nuit de l’Info 2025",
    titre: "Une nuit pour imaginer",
    accent: "un numérique plus libre",
    resume: "J’ai participé à la Nuit de l’Info 2025 à l’IUT de Montpellier-Sète / Polytech Montpellier. L’édition invitait les équipes à réfléchir à la place du numérique dans l’éducation, à l’autonomie vis-à-vis des grandes plateformes et à la sobriété numérique.",
    tags: ["Événement étudiant", "Travail d’équipe", "Numérique responsable"],
    liens: [
      { url: "https://www.nuitdelinfo.com/archives/2025", label: "Voir l’édition 2025" }
    ]
  },
  {
    type: "SAÉ · projet en binôme",
    meta: "BUT Informatique",
    titre: "Jeu de 421",
    accent: "du hasard à la stratégie",
    resume: "Développement en Java d’un jeu de 421, organisé en plusieurs livrables. Le projet aborde la programmation orientée objet, la gestion d’une partie et une stratégie d’ordinateur allant d’un comportement simple vers une décision plus élaborée.",
    role: "Projet réalisé en binôme ; il m’a permis de mettre en pratique la POO, la modélisation du jeu et la logique algorithmique.",
    tags: ["Java", "POO", "Algorithmique", "Projet en binôme"],
    images: [
      { src: "../CSS/4211.png", alt: "Extrait du projet Java de jeu de 421" },
      { src: "../CSS/4212.png", alt: "Extrait du code du jeu de 421" },
      { src: "../CSS/4213.png", alt: "Extrait de la stratégie de l’ordinateur" }
    ],
    liens: [
      { url: "https://gitlabinfo.iutmontp.univ-montp2.fr/devinitiatique/etu/scomag-lorenzoe/sae-421-livrable-3-extensions", label: "Voir le dépôt GitLab" }
    ]
  },
  {
    type: "SAÉ · projet en équipe de quatre",
    meta: "BUT 1",
    titre: "Escape game pirate",
    accent: "un concept à mettre en scène",
    resume: "Création d’un concept d’escape game sur le thème des pirates et d’un site pour le présenter. Le travail m’a permis d’expérimenter la mise en page avec Flexbox et de décliner une direction artistique commune.",
    tags: ["HTML", "CSS", "Flexbox", "Travail d’équipe"],
    images: [
      { src: "../CSS/photoSiteSAE1.05.png", alt: "Capture du site de présentation de l’escape game pirate" }
    ],
    liens: [
      { url: "https://webinfo.iutmontp.univ-montp2.fr/~elslandera/SAE-1.05/index.html", label: "Voir le site" }
    ]
  },
  {
    type: "SAÉ · projet en équipe de quatre",
    meta: "BUT 1",
    titre: "Controverses autour de l’IA",
    accent: "informer et échanger",
    resume: "Conception d’un site autour des controverses liées à l’utilisation de l’intelligence artificielle. Le projet m’a fait travailler les formulaires et l’adaptation de l’interface aux différentes tailles d’écran.",
    tags: ["HTML", "CSS", "Formulaires", "Responsive design"],
    images: [
      { src: "../CSS/formulaireRespDesinProj2.png", alt: "Capture du site consacré aux controverses de l’IA" }
    ],
    liens: [
      { url: "https://webinfo.iutmontp.univ-montp2.fr/~elslandera/SAE-1.06/index.html", label: "Voir le site" }
    ]
  }
];

const RUGBY = [
  { periode: "2010–2019", format: "Rugby à XV", club: "Rugby Moulin à Vent Perpignan (RMVP)", detail: "Le club de mes débuts, où j’ai joué de l’enfance jusqu’aux premières années de compétition.", racinesCatalanes: true },
  { periode: "2020", format: "Rugby à XV · Régionale 1", club: "RAS Grand Perpignan", detail: "Une saison à poursuivre mon parcours en rugby à XV.", racinesCatalanes: true },
  { periode: "2021–2022", format: "Rugby à XV · Régionale 1 et 2", club: "Union sportive thuirinoise (UST)", detail: "Deux saisons avec des postes d’ailier, de centre ou de troisième ligne selon ma forme du moment.", racinesCatalanes: true },
  { periode: "2023", format: "Rugby à 7 · sélection départementale", club: "Seven Gats", detail: "Sélection parmi les quinze meilleurs joueurs amateurs du département.", racinesCatalanes: true },
  { periode: "2023–2024", format: "Rugby à XV · Régionale 1", club: "Céret Sportif (CS)", detail: "Deux saisons consacrées à la pratique du rugby à 7, tout en évoluant à l’aile, au centre et en troisième ligne.", racinesCatalanes: true },
  { periode: "Depuis 2025", format: "Rugby universitaire", club: "Université de Montpellier", detail: "Je poursuis le rugby en équipe universitaire depuis mon arrivée à Montpellier." },
  { periode: "Depuis 2026", format: "Rugby à 5 · mixte · amateur", club: "Les Vélociraptouch", detail: "Je joue dans l’association de touch rugby dont j’ai aussi développé le site." }
];

const C = {
  Réaliser: ["#297b53", "Programmer des applications et apprendre à les tester", "Développer des applications structurées et les faire évoluer"],
  Optimiser: ["#3478a4", "Étudier les algorithmes et les structures de données", "Choisir des solutions adaptées aux contraintes d’un problème"],
  Administrer: ["#ad5548", "Découvrir les systèmes, les réseaux et leurs services", "Configurer et maintenir des environnements informatiques"],
  "Gérer des données": ["#9b6fb3", "Structurer des données et découvrir les bases de données", "Interroger et exploiter des bases de données"],
  Conduire: ["#c28337", "Comprendre le contexte et les besoins d’un projet", "Contribuer à l’évolution d’un système d’information"],
  Collaborer: ["#668a42", "Travailler en équipe et partager l’information", "Contribuer à un projet collectif et à ses évolutions"]
};

const OUTILS = {
  "Développement": ["PHP", "Symfony", "Twig", "JavaScript", "HTML", "CSS", "Node.js", "Java"],
  "Données & qualité": ["SQL", "pgAdmin", "Adminer", "Tests end-to-end", "Tests d’API"],
  "Équipe & méthodes": ["GitLab", "Git", "Jira", "Méthodes agiles", "Relation client"],
  "Environnement": ["Visual Studio Code", "Linux", "Doctrine"]
};

const CONTACT = {
  email: "gabriel.scomagebelin.pro@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabriel-scoma-g%C3%A9belin-58880b245/",
  linkedinLabel: "Profil Gabriel Scoma-Gébelin",
  github: "https://github.com/gabrielscomagebelinpro-netizen",
  githubLabel: "gabrielscomagebelinpro-netizen"
};

const PREUVES = {
  "Réaliser AC1": {
    statut: "En cours d'acquisition",
    activite: "Alternance chez Armonie : contribution à la migration de modules d’une application historique vers Symfony.",
    argument: "Cette mise en situation me fait travailler le choix d’une architecture moderne sans perdre la compatibilité avec les formats de données et les règles métier existants. La migration étant en cours, je présente cet apprentissage comme une progression plutôt qu’un acquis définitif."
  },
  "Réaliser AC2": {
    statut: "En cours d'acquisition",
    activite: "Développement et évolution de modules de PGI chez Armonie.",
    argument: "Je pars d’un existant ancien, prends en compte les retours des utilisateurs et contribue à faire évoluer le produit. Les tests end-to-end et d’API m’aident à vérifier le comportement des évolutions."
  },
  "Réaliser AC3": {
    statut: "En cours d'acquisition",
    activite: "Migration d’une application historique et développement de tests end-to-end et d’API chez Armonie.",
    argument: "Je travaille à intégrer de nouvelles fonctionnalités tout en respectant les règles métier et les données héritées. Je n’affirme pas que j’assure seul le déploiement en production : mon expérience documentée porte sur le développement et les tests."
  },
  "Réaliser CE1.01": {
    statut: "En cours d'acquisition",
    activite: "Réunions de développement et retours clients chez Armonie ; cadrage des parcours essentiels de MiniPrint.",
    argument: "Ces échanges m’apprennent à relier le besoin exprimé par les utilisateurs à des fonctionnalités concrètes. Sur MiniPrint, j’ai participé à la relation client et à la priorisation des user stories critiques."
  },
  "Réaliser CE1.03": {
    statut: "En cours d'acquisition",
    activite: "Développement de la logique métier de MiniPrint et de modules de PGI ; jeu de 421 en Java.",
    argument: "Ces projets m’ont amené à traduire des règles de fonctionnement en traitements informatiques et à raisonner sur les cas d’usage. Le 421 apporte une situation distincte de modélisation de règles et de stratégie.",
    trace: "https://gitlabinfo.iutmontp.univ-montp2.fr/devinitiatique/etu/scomag-lorenzoe/sae-421-livrable-3-extensions"
  },
  "Réaliser CE1.04": {
    statut: "En cours d'acquisition",
    activite: "Tests end-to-end et tests d’API dans les projets d’alternance.",
    argument: "Je vérifie le comportement de fonctionnalités et la cohérence des évolutions. La pratique est en cours de consolidation dans un contexte applicatif réel."
  },
  "Réaliser CE1.06": {
    statut: "En cours d'acquisition",
    activite: "Développement de modules en Symfony et projet Vélociraptouch réalisé avec Symfony et Doctrine.",
    argument: "Je mobilise des outils et composants adaptés à des applications web avec données persistantes. La diversité des projets m’aide à comparer les solutions selon les besoins.",
    trace: "https://github.com/gabrielscomagebelinpro-netizen/velociraptouch"
  },
  "Conduire AC1": {
    statut: "En cours d'acquisition",
    activite: "SAÉ Gate K (SAÉ 4.01), menée par une équipe d’environ 20 personnes : gestion de projet et réalisation de l’ensemble de l’UX/UI. J’ai utilisé Trello pour répartir et suivre les tâches. L’équipe a aussi pris en compte la sécurité à long terme, la maintenabilité, la fiabilité, l’intégration continue et le plan de continuité de service.",
    argument: "Cette SAÉ m’a amené à considérer les contraintes de pérennité d’un service au-delà de son développement immédiat. Ma contribution personnelle portait sur la coordination du projet et l’UX/UI ; je ne m’attribue pas seul les choix techniques collectifs ni la mise en place de l’intégration continue ou du plan de continuité.",
    trace: "https://gitlabinfo.iutmontp.univ-montp2.fr/iamsi-sae-401/siteweb"
  },
  "Conduire AC2": {
    statut: "En cours d'acquisition",
    activite: "Migration de modules de PGI chez Armonie avec conservation des formats de données de l’AS/400 et des règles métier.",
    argument: "Cette situation me confronte à l’intégration d’une évolution applicative dans un système d’information existant, avec des contraintes de compatibilité et de continuité."
  },
  "Conduire AC3": {
    statut: "En cours d'acquisition",
    activite: "Participation à la modernisation d’une application historique de PGI vers Symfony.",
    argument: "Je contribue à adapter une application aux technologies actuelles tout en conservant les règles métier et les données attendues par les systèmes existants. Le chantier est mené dans le cadre de mon alternance."
  },
  "Conduire CE5.01": {
    statut: "En cours d'acquisition",
    activite: "Échanges avec les clients et participation aux réunions de nouvelles fonctionnalités et de retours chez Armonie.",
    argument: "Je travaille ma communication avec des interlocuteurs différents afin de clarifier les besoins et de contribuer aux évolutions du PGI."
  },
  "Conduire CE5.02": {
    statut: "En cours d'acquisition",
    activite: "Respect de la confidentialité des clients dans mon alternance ; MOOC CNIL sur les droits numériques et le RGPD.",
    argument: "Je prends en compte les obligations de confidentialité de l’entreprise et j’ai suivi une sensibilisation aux droits numériques et à la protection des données.",
    trace: "https://www.linkedin.com/in/gabriel-scoma-g%C3%A9belin-58880b245/"
  },
  "Conduire CE5.03": {
    statut: "En cours d'acquisition",
    activite: "Chez Armonie, implémentation d’un mode clair/sombre avec une palette contrastée ; chez Triotech, optimisation de la sérialisation JSON et réduction du contenu des requêtes et réponses ; sur Vélociraptouch, choix de couleurs et de polices avec une attention portée aux contrastes.",
    argument: "Ces expériences m’ont sensibilisé à l’accessibilité et à la sobriété des échanges de données. Pour Vélociraptouch, je me souviens avoir suivi les critères WCAG/RGAA, probablement de niveau AA, sans disposer aujourd’hui d’un audit formel pour confirmer le niveau exact. Je n’ai pas de mesure chiffrée de l’impact énergétique des optimisations HTTP.",
    trace: "https://velociraptouch.fr/"
  },
  "Conduire CE5.04": {
    statut: "En cours d'acquisition",
    activite: "Cadrage des user stories critiques et des parcours utilisateurs minimaux de MiniPrint.",
    argument: "Je contribue à transformer un besoin en parcours et en priorités de réalisation. Cette expérience me permet de développer une démarche d’analyse et de proposition."
  },
  "Collaborer AC1": {
    statut: "En cours d'acquisition",
    activite: "En cours de communication cette année, publications et réactions aux contributions de camarades sur l’actualité de l’environnement de travail et des métiers liés à mon parcours.",
    argument: "Le forum du cours m’a permis de partager des sujets de veille et d’échanger avec les autres étudiants. Cette pratique s’inscrit dans un cadre pédagogique ; je ne la présente pas comme une veille professionnelle continue.",
    trace: "https://moodle.umontpellier.fr/mod/forum/view.php?id=1128252"
  },
  "Collaborer AC2": {
    statut: "En cours d'acquisition",
    activite: "Dans un travail de cours sur l’écologie des serveurs, des bases de données et de l’IA, contribution au choix d’un prompt pour comparer notamment ChatGPT, Claude, Qwen, Gemini et Mistral. Les critères abordés comprenaient les coûts, la consommation électrique et d’eau, la latence, la vitesse d’exécution, l’optimisation et l’impact écologique, avec un équivalent en durée de visionnage de vidéos YouTube.",
    argument: "Cette activité m’a fait examiner plusieurs enjeux économiques et environnementaux associés aux outils d’IA. J’ai contribué au choix du prompt ; le compte rendu ayant été perdu, je ne peux pas fournir les résultats, un classement des modèles ou une recommandation chiffrée."
  },
  "Collaborer AC3": {
    statut: "En cours d'acquisition",
    activite: "Contribution à la modernisation d’un PGI historique et échanges autour des fonctionnalités avec les clients.",
    argument: "Le projet de migration me fait découvrir l’accompagnement du changement lié à une évolution informatique. Mon rôle documenté est une contribution au projet, pas le pilotage global de la transformation."
  },
  "Collaborer AC4": {
    statut: "En cours d'acquisition",
    activite: "Réunions de projet et retours clients chez Armonie ; développement individuel du site Vélociraptouch.",
    argument: "Les réunions m’exposent à l’organisation d’un projet informatique en équipe. Le site associatif m’a aussi conduit à gérer seul un projet de la compréhension du besoin à la mise en production.",
    trace: "https://velociraptouch.fr/"
  },
  "Collaborer CE6.01": {
    statut: "En cours d'acquisition",
    activite: "Projets universitaires en équipe, travail collectif en alternance et pratique du rugby en club.",
    argument: "J’ai travaillé avec des personnes aux rôles et expériences variés. Le rugby renforce mon expérience du collectif, tandis que les projets informatiques m’apprennent à coordonner le travail autour d’un résultat commun.",
    trace: "https://velociraptouch.fr/"
  },
  "Collaborer CE6.02": {
    statut: "En cours d'acquisition",
    activite: "Modernisation de l’application historique de PGI et développement du site associatif Vélociraptouch.",
    argument: "Je contribue à faire évoluer des services informatiques en tenant compte des usages. L’association utilise désormais le site développé pour répondre à ses besoins.",
    trace: "https://velociraptouch.fr/"
  },
  "Collaborer CE6.03": {
    statut: "En cours d'acquisition",
    activite: "MOOC CNIL, sensibilisation au RGPD et respect des clauses de confidentialité de l’alternance.",
    argument: "Ces expériences m’ont sensibilisé aux obligations qui encadrent la gestion des données personnelles et des informations confiées par les clients.",
    trace: "https://www.linkedin.com/in/gabriel-scoma-g%C3%A9belin-58880b245/"
  },
  "Collaborer CE6.04": {
    statut: "En cours d'acquisition",
    activite: "Relation client sur MiniPrint, réunions et retours utilisateurs chez Armonie, travail d’équipe dans les SAÉ.",
    argument: "Je pratique plusieurs formes de communication, de la clarification du besoin à la coopération dans une équipe de projet.",
    trace: "https://github.com/gabrielscomagebelinpro-netizen/velociraptouch"
  }
};
