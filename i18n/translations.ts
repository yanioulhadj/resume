import type { Language } from './language'

// Tous les textes du site, par langue.
// Le type de `en` est déduit de `fr` : TypeScript signale toute clé manquante.
const fr = {
  languageSwitch: {
    label: 'Choisir la langue',
  },
  nav: {
    toggle: 'Afficher le menu',
    about: 'À propos',
    experience: 'Expériences',
    education: 'Etudes',
    skills: 'Compétences',
    interests: "Centres d'intérêt",
    projects: 'Projets',
  },
  about: {
    role: 'Développeur WEB et Mobile',
    projectsLink: 'Voir mes projets',
  },
  experience: {
    title: 'Expériences professionnelles',
    items: [
      {
        title: 'Développeur Web et Mobile',
        contract: 'CDI',
        company: 'Johnpaul (Paris 3)',
        period: 'Janvier 2022 - Present',
        description:
          'HTML5, CSS3, VueJs, ReactJs, Cordova, React Native, Typescript, NodeJS (Backend for front-end), Gitlab (CI, Runner), Sonarqube, Sentry, Storybook, Jest, Zustand, Ant Design, SCRUM, Monorepo (yarn workspaces).',
      },
      {
        title: 'Développeur Web et Mobile (Android)',
        contract: 'Mission ESN',
        company: 'SNCF Réseau (La Plaine Saint-Denis)',
        period: 'Juin 2019 - Janvier 2022',
        description:
          'Développement Java (Framework Spring), Kotlin (Android, librairie JetPack), HTML5, CSS3, Javascript (VueJs), identification et cadrage des besoins métiers.',
      },
      {
        title: 'Développeur Front',
        contract: 'Mission ESN',
        company: 'TDF (Romainville)',
        period: 'Septembre 2018 - Avril 2019',
        description:
          "Développement Python (Framework Django), HTML5, CSS3, JavaScript (JQUERY), identification et cadrage des besoins métiers, conception des maquettes d'interfaces graphiques, résolution des anomalies graphiques post-production, intégration des interfaces.",
      },
      {
        title: 'Chef de projet Web',
        contract: 'Alternance',
        company: 'IODE Ingénierie (Paris)',
        period: 'Septembre 2016 - Juillet 2018',
        description:
          'Développement PHP5/7, HTML5, CSS3, JavaScript (JQUERY), gestion de projet, correction de bugs.',
      },
      {
        title: 'Testeur Logiciel',
        contract: 'Stage',
        company: 'Planisware (Châtillon)',
        period: 'Mai 2016 - Septembre 2016',
        description:
          'Mise en place de tests, rédaction de spécifications fonctionnelles, automatisation de tests.',
      },
    ],
  },
  education: {
    title: 'Etudes et formations',
    items: [
      {
        title: 'CFA INSTA – Paris 5, 1 mois en formation et 3 mois en entreprise.',
        level: 'BAC +5',
        description: 'Architecte informatique option Logiciel (Diplôme RNCP de niveau 1)',
        period: '2016 - 2018',
      },
      {
        title: 'IUT PARIS DESCARTES - Paris 16',
        level: 'BAC +3',
        description: 'Licence Professionnelle Informatique Génie Logiciel',
        period: '2015 - 2016',
      },
      {
        title: 'IUT PARIS DESCARTES - Paris 16',
        level: 'BAC +2',
        description: 'DUT Informatique Génie Logiciel',
        period: '2013 - 2015',
      },
      {
        title: 'Lycée Rosa Parks - Montgeron',
        level: 'BAC',
        description:
          'BAC Scientifique spécialité ISN (Informatique et Sciences du Numérique)',
        period: '2012 - 2013',
      },
    ],
  },
  skills: {
    title: 'Compétences',
    programmingTitle: 'Langage de programmation, frameworks et librairies',
    programming: [
      'HTML5',
      'CSS3 (Bootstrap, Sass)',
      'Javascript / TypeScript (ReactJS, VueJS, AngularJS, NodeJS, Jquery)',
      'Mobile : React Native, Android (Kotlin, Java), Swift, Dart (Flutter)',
      'Storybook, Jest, Zustand',
      'Ant Design (React), Tailwind CSS, Material UI',
      'Java (Spring)',
      'Python (Django)',
      'PHP5/7 (Symfony)',
      'Suite ELK (Elasticsearch, Kibana, Logstash, Filebeat)',
    ],
    databasesTitle: 'Base de données',
    databases: ['PostGreSQL', 'MySQL', 'Oracle', 'MongoDB', 'NoSQL'],
    operatingSystemsTitle: "Systèmes d'exploitation",
    operatingSystems: ['Linux', 'Windows', 'MacOS'],
    softwareTitle: 'Logiciels',
    software: ['Photoshop', 'Pack Office', 'VMWare', 'GIMP'],
    methodologiesTitle: 'Méthodologies',
    methodologies: [
      'Mobile-First, Responsive Design',
      'Tests cross-browser et débogage',
      'Développement Agile (SCRUM, KANBAN)',
      'Gestion de projet',
      'Programmation Orientée Objet (JS, PHP, Java)',
    ],
    languagesTitle: 'Langues',
    languages: ['Anglais (TOEIC niveau B1)', 'Espagnol (niveau scolaire)'],
  },
  interests: {
    title: "Centres d'intérêt",
    items: {
      football: 'Football',
      weightTraining: 'Musculation',
      running: 'Course à pied',
      swimming: 'Natation',
      techWatch: 'Veille technologique',
      manga: 'Manga',
      chess: "Jeu d'échecs",
      travel: 'Voyages',
      videoGames: 'Jeux vidéo',
    },
  },
  projects: {
    title: 'Projets',
    code: 'Code',
    demo: 'Démo',
    allProjects: 'Voir tous mes projets sur GitHub',
  },
}

export type Translations = typeof fr

const en: Translations = {
  languageSwitch: {
    label: 'Choose language',
  },
  nav: {
    toggle: 'Toggle navigation',
    about: 'About',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    interests: 'Interests',
    projects: 'Projects',
  },
  about: {
    role: 'Web and Mobile Developer',
    projectsLink: 'View my projects',
  },
  experience: {
    title: 'Professional experience',
    items: [
      {
        title: 'Web and Mobile Developer',
        contract: 'Permanent contract',
        company: 'Johnpaul (Paris 3)',
        period: 'January 2022 - Present',
        description:
          'HTML5, CSS3, VueJs, ReactJs, Cordova, React Native, Typescript, NodeJS (Backend for Frontend), Gitlab (CI, Runner), Sonarqube, Sentry, Storybook, Jest, Zustand, Ant Design, SCRUM, Monorepo (yarn workspaces).',
      },
      {
        title: 'Web and Mobile Developer (Android)',
        contract: 'IT consulting assignment',
        company: 'SNCF Réseau (La Plaine Saint-Denis)',
        period: 'June 2019 - January 2022',
        description:
          'Java development (Spring framework), Kotlin (Android, Jetpack libraries), HTML5, CSS3, JavaScript (VueJs), identifying and scoping business requirements.',
      },
      {
        title: 'Front-end Developer',
        contract: 'IT consulting assignment',
        company: 'TDF (Romainville)',
        period: 'September 2018 - April 2019',
        description:
          'Python development (Django framework), HTML5, CSS3, JavaScript (jQuery), identifying and scoping business requirements, designing UI mockups, fixing post-production UI defects, UI integration.',
      },
      {
        title: 'Web Project Manager',
        contract: 'Work-study',
        company: 'IODE Ingénierie (Paris)',
        period: 'September 2016 - July 2018',
        description:
          'PHP 5/7 development, HTML5, CSS3, JavaScript (jQuery), project management, bug fixing.',
      },
      {
        title: 'Software Tester',
        contract: 'Internship',
        company: 'Planisware (Châtillon)',
        period: 'May 2016 - September 2016',
        description:
          'Setting up tests, writing functional specifications, test automation.',
      },
    ],
  },
  education: {
    title: 'Education and training',
    items: [
      {
        title: 'CFA INSTA – Paris 5, work-study: 1 month of classes and 3 months in a company.',
        level: "Master's level (BAC +5)",
        description: 'IT Architect, Software track (French RNCP Level 1 certification)',
        period: '2016 - 2018',
      },
      {
        title: 'IUT PARIS DESCARTES - Paris 16',
        level: "Bachelor's level (BAC +3)",
        description: "Professional Bachelor's degree in Computer Science – Software Engineering",
        period: '2015 - 2016',
      },
      {
        title: 'IUT PARIS DESCARTES - Paris 16',
        level: 'Two-year degree (BAC +2)',
        description: 'DUT (two-year technical degree) in Computer Science – Software Engineering',
        period: '2013 - 2015',
      },
      {
        title: 'Rosa Parks High School - Montgeron',
        level: 'High school diploma (BAC)',
        description:
          'Scientific Baccalaureate, specialising in ISN (Computer Science and Digital Sciences)',
        period: '2012 - 2013',
      },
    ],
  },
  skills: {
    title: 'Skills',
    programmingTitle: 'Programming languages, frameworks and libraries',
    programming: [
      'HTML5',
      'CSS3 (Bootstrap, Sass)',
      'Javascript / TypeScript (ReactJS, VueJS, AngularJS, NodeJS, Jquery)',
      'Mobile: React Native, Android (Kotlin, Java), Swift, Dart (Flutter)',
      'Storybook, Jest, Zustand',
      'Ant Design (React), Tailwind CSS, Material UI',
      'Java (Spring)',
      'Python (Django)',
      'PHP5/7 (Symfony)',
      'ELK Stack (Elasticsearch, Kibana, Logstash, Filebeat)',
    ],
    databasesTitle: 'Databases',
    databases: ['PostGreSQL', 'MySQL', 'Oracle', 'MongoDB', 'NoSQL'],
    operatingSystemsTitle: 'Operating systems',
    operatingSystems: ['Linux', 'Windows', 'MacOS'],
    softwareTitle: 'Software',
    software: ['Photoshop', 'Microsoft Office', 'VMWare', 'GIMP'],
    methodologiesTitle: 'Methodologies',
    methodologies: [
      'Mobile-First, Responsive Design',
      'Cross-browser testing and debugging',
      'Agile development (SCRUM, KANBAN)',
      'Project management',
      'Object-Oriented Programming (JS, PHP, Java)',
    ],
    languagesTitle: 'Languages',
    languages: ['English (TOEIC level B1)', 'Spanish (school level)'],
  },
  interests: {
    title: 'Interests',
    items: {
      football: 'Football',
      weightTraining: 'Weight training',
      running: 'Running',
      swimming: 'Swimming',
      techWatch: 'Keeping up with tech',
      manga: 'Manga',
      chess: 'Chess',
      travel: 'Travel',
      videoGames: 'Video games',
    },
  },
  projects: {
    title: 'Projects',
    code: 'Code',
    demo: 'Demo',
    allProjects: 'See all my projects on GitHub',
  },
}

export const translations: Record<Language, Translations> = { fr, en }
