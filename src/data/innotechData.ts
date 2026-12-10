export interface RoadmapStage {
  id: string;
  stageNumber: string;
  title: string;
  nauticalCode: string;
  coordinates: string;
  summary: string;
  detail: string;
  outcomes: string[];
}

export interface TechnicalDomain {
  id: string;
  number: string;
  officialName: string;
  territoryTitle: string;
  tagline: string;
  description: string;
  extendedBrief: string;
  image: string;
  imageAlt: string;
  accentLabel: string;
  coordinates: string;
  topics: string[];
  flagshipChallenge: string;
}

export interface CrewFeedItem {
  id: string;
  category:
    | 'All'
    | 'Recruitment'
    | 'Technical Sessions'
    | 'Workshops'
    | 'Hackathons'
    | 'Coding Challenges';
  statusBadge: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  isClubPhoto?: boolean;
  fullDetail: string;
}

export interface ActivityPanel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  isClubPhoto?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Domains', href: '#domains', id: 'domains' },
  { label: 'Events', href: '#events', id: 'events' },
  { label: 'Community', href: '#community', id: 'community' },
] as const;

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'discover',
    stageNumber: '01',
    title: 'Discover',
    nauticalCode: 'CHART I — ORIENTATION',
    coordinates: '19.0481° N, 83.8321° E',
    summary:
      'Step aboard Innotech Club during orientation and recruitment to uncover which technical horizon sparks your curiosity.',
    detail:
      'Every voyage starts by reading the stars. Meet peers across branches, attend introductory briefings, and explore all four foundational domains before choosing your first expedition.',
    outcomes: ['Orientation Briefing', 'Domain Exploration', 'Peer Introductions'],
  },
  {
    id: 'learn',
    stageNumber: '02',
    title: 'Learn',
    nauticalCode: 'CHART II — NAVIGATION',
    coordinates: '19.0494° N, 83.8340° E',
    summary:
      'Sharpen core engineering, algorithmic, and design foundations through hands-on sessions and mentor-led deep dives.',
    detail:
      'Move beyond passive tutorials with interactive technical quizzes, structured workshops, and guided practice designed around real software and interface craft.',
    outcomes: ['Hands-On Workshops', 'Interactive Tech Quizzes', 'Guided Practice'],
  },
  {
    id: 'build',
    stageNumber: '03',
    title: 'Build',
    nauticalCode: 'CHART III — SHIPYARD',
    coordinates: '19.0512° N, 83.8365° E',
    summary:
      'Forge prototypes, full-stack interfaces, models, and competition entries under real sprint constraints.',
    detail:
      'Transform theory into working artifacts—from responsive frontends and AI prototypes to competitive coding challenges and rapid design sprints like UI Pirates.',
    outcomes: ['Prototype Sprints', 'UI/UX & Code Craft', 'Portfolio Artifacts'],
  },
  {
    id: 'collaborate',
    stageNumber: '04',
    title: 'Collaborate',
    nauticalCode: 'CHART IV — FLEET',
    coordinates: '19.0530° N, 83.8392° E',
    summary:
      'Sail alongside fellow builders across the CSE Department and campus community under AVYAKT 5.0.',
    detail:
      'Share discoveries, critique interfaces, pair-debug algorithms, and mentor incoming cohorts so the entire crew advances together.',
    outcomes: ['Cross-Domain Teams', 'Design Critiques', 'Community Leadership'],
  },
];

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    id: 'web-dev',
    number: '01',
    officialName: 'Web Development',
    territoryTitle: 'The Code Harbor',
    tagline: 'Architect resilient vessels for the modern web.',
    description:
      'Build modern websites, interactive web applications, and meaningful digital experiences engineered for speed, clarity, and scale.',
    extendedBrief:
      'At The Code Harbor, builders master the structural craft of the open web—from semantic document foundations and fluid responsive layouts to component-driven React interfaces and accessible frontends.',
    image: '/assets/images/generated/domain-code-harbor.webp',
    imageAlt:
      'The Code Harbor — an atmospheric maritime trading harbor with brass cranes and teal blueprint light lines',
    accentLabel: 'TERRITORY I • FRONTEND & SYSTEMS',
    coordinates: 'SECTOR 01 // HARBOR DOCKS',
    topics: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design'],
    flagshipChallenge:
      'Craft an adaptive, multi-viewport web interface with fluid layout transitions and clean semantic architecture.',
  },
  {
    id: 'ai-ml',
    number: '02',
    officialName: 'AI / ML',
    territoryTitle: 'The Neural Abyss',
    tagline: 'Chart patterns hidden beneath deep oceans of data.',
    description:
      'Explore artificial intelligence, data analysis, machine learning, and intelligent systems that turn raw signals into insight.',
    extendedBrief:
      'Descend into The Neural Abyss where curiosity meets computation. Learn how statistical models, linear regression foundations, and modern neural architectures interpret complex real-world patterns.',
    image: '/assets/images/generated/domain-neural-abyss.webp',
    imageAlt:
      'The Neural Abyss — deep-sea maritime observatory with brass gyroscope and bioluminescent teal filaments',
    accentLabel: 'TERRITORY II • INTELLIGENT SYSTEMS',
    coordinates: 'SECTOR 02 // DEEP OBSERVATORY',
    topics: ['Python', 'Data Analysis', 'Machine Learning', 'Neural Networks'],
    flagshipChallenge:
      'Design an end-to-end exploratory notebook and model evaluation workflow for structured classification or regression tasks.',
  },
  {
    id: 'design',
    number: '03',
    officialName: 'Design',
    territoryTitle: 'The Creative Cove',
    tagline: 'Shape interfaces that feel timeless, legible, and alive.',
    description:
      'Transform ideas into beautiful, accessible, and meaningful digital experiences through deliberate hierarchy and visual craft.',
    extendedBrief:
      'Anchored inside The Creative Cove, designers study typographic rhythm, editorial composition, prototyping flows, and inclusive contrast so every interaction feels effortless and intentional.',
    image: '/assets/images/generated/domain-creative-cove.webp',
    imageAlt:
      'The Creative Cove — coastal cliffside artisan sanctuary with brass drafting compasses and warm twilight glow',
    accentLabel: 'TERRITORY III • UI/UX & ART DIRECTION',
    coordinates: 'SECTOR 03 // ARTISAN CLIFFS',
    topics: ['UI/UX', 'Visual Hierarchy', 'Prototyping', 'Accessibility'],
    flagshipChallenge:
      'Art-direct a cohesive design system and high-fidelity interactive prototype tailored to a real student audience.',
  },
  {
    id: 'competitive-programming',
    number: '04',
    officialName: 'Competitive Programming',
    territoryTitle: 'The Algorithm Fortress',
    tagline: 'Outthink complexity with mathematical precision.',
    description:
      'Master algorithms, strengthen logical thinking, and solve challenging computational problems under pressure.',
    extendedBrief:
      'Within The Algorithm Fortress, strategists sharpen problem decomposition, asymptotic reasoning, and clean implementation to conquer timed coding challenges and technical interviews.',
    image: '/assets/images/generated/domain-algorithm-fortress.webp',
    imageAlt:
      'The Algorithm Fortress — basalt sea citadel with geometric battlements and warm amber signal beacons',
    accentLabel: 'TERRITORY IV • LOGIC & OPTIMIZATION',
    coordinates: 'SECTOR 04 // BASALT CITADEL',
    topics: ['Data Structures', 'Algorithms', 'Optimization', 'Problem-Solving'],
    flagshipChallenge:
      'Optimize time and memory bounds across graph, dynamic programming, and greedy problem sets.',
  },
];

export const CREW_FEED_ITEMS: CrewFeedItem[] = [
  {
    id: 'recruitment-drive-2026',
    category: 'Recruitment',
    statusBadge: 'Verified Club Photo',
    dateLabel: 'Innotech Recruitment 2026',
    title: 'Innotech Recruitment Interviews & Cohort Onboarding',
    excerpt:
      'Prospective student builders met the Innotech panel at the Administrative Block for hands-on technical conversations and portfolio reviews.',
    image: '/assets/images/club/club-interview-2.jpg',
    imageAlt: 'Innotech Club panel interviewing a prospective student member with laptops',
    isClubPhoto: true,
    fullDetail:
      'Captured during the Innotech Recruitment 2026 sessions in Rayagada, candidates discussed their curiosity across Web Development, AI/ML, Design, and Competitive Programming directly with club reviewers.',
  },
  {
    id: 'ai-ml-quiz-session',
    category: 'Technical Sessions',
    statusBadge: 'Verified Club Photo',
    dateLabel: 'Club Technical Session',
    title: 'Interactive AI/ML & Linear Regression Session',
    excerpt:
      'Students engaged in live projector-led technical quizzes covering foundational machine learning concepts and task selection.',
    image: '/assets/images/club/club-quiz.jpg',
    imageAlt: 'Faculty mentor guiding students during an interactive machine learning quiz',
    isClubPhoto: true,
    fullDetail:
      'During an interactive club session, mentors walked students through practical machine learning fundamentals—comparing regression and classification tasks with live audience participation.',
  },
  {
    id: 'ui-pirates-avyakt',
    category: 'Hackathons',
    statusBadge: 'AVYAKT 5.0 Competition',
    dateLabel: '10 Dec 2026 • Active Sprint',
    title: 'UI Pirates — Design the Innotech Nexus',
    excerpt:
      'A 60-minute individual UI/UX and AI-augmented prototyping sprint challenging undergraduates to chart a pirate-tech digital frontier.',
    image: '/assets/images/generated/hero-odyssey.webp',
    imageAlt: 'UI Pirates cinematic frigate sailing uncharted digital waters',
    fullDetail:
      'Hosted by Innotech Club under AVYAKT 5.0 (CSE Department), UI Pirates challenges student designers and developers to combine art direction, AI workflows, and interactive craft into a cohesive web prototype.',
  },
  {
    id: 'orientation-seminar',
    category: 'Technical Sessions',
    statusBadge: 'Verified Club Photo',
    dateLabel: 'Club Briefing',
    title: 'Community Orientation & Peer Dialogue',
    excerpt:
      'Students gathered in the seminar hall to exchange questions, explore upcoming technical tracks, and connect with mentors.',
    image: '/assets/images/club/club-qa.jpg',
    imageAlt: 'Students asking questions with a microphone during an Innotech seminar session',
    isClubPhoto: true,
    fullDetail:
      'An open Q&A briefing bringing first-year and senior students together to discuss project collaboration, learning tracks, and hands-on participation inside Innotech Club.',
  },
  {
    id: 'harbor-web-workshop',
    category: 'Workshops',
    statusBadge: 'Concept Activity',
    dateLabel: 'Concept Track • Harbor',
    title: 'Responsive Interface & Design Systems Lab',
    excerpt:
      'Concept activity: Hands-on exploration of semantic layouts, typography scales, and accessible component craft.',
    image: '/assets/images/generated/domain-code-harbor.webp',
    imageAlt: 'Concept artwork representing The Code Harbor web workshop track',
    fullDetail:
      'Concept Activity — Illustrative club workshop format focused on building responsive layouts, structured CSS tokens, and clean React component hierarchies.',
  },
  {
    id: 'fortress-algo-sprint',
    category: 'Coding Challenges',
    statusBadge: 'Concept Activity',
    dateLabel: 'Concept Track • Fortress',
    title: 'Algorithmic Gauntlet & Complexity Sprints',
    excerpt:
      'Concept activity: Timed problem-solving rounds focused on data structures, graph traversal, and clean optimization.',
    image: '/assets/images/generated/domain-algorithm-fortress.webp',
    imageAlt: 'Concept artwork representing The Algorithm Fortress coding challenge track',
    fullDetail:
      'Concept Activity — Illustrative coding challenge format designed to sharpen algorithmic intuition and peer code-walkthrough habits.',
  },
];

export const ACTIVITIES_PANELS: ActivityPanel[] = [
  {
    id: 'workshops',
    index: '01',
    title: 'Technical Workshops',
    subtitle: 'CRAFT & FUNDAMENTALS',
    description:
      'Guided sessions bridging classroom theory with practical engineering across modern web stacks, AI tools, and visual design.',
    image: '/assets/images/generated/activities-workshop.webp',
    imageAlt: 'Lantern-lit maritime shipyard workshop with brass tools and optical lenses',
  },
  {
    id: 'hackathons',
    index: '02',
    title: 'Design & Build Sprints',
    subtitle: 'AVYAKT 5.0 & PROTOTYPING',
    description:
      'Focused timed challenges like UI Pirates where students ideate, prototype, and ship compelling interfaces under pressure.',
    image: '/assets/images/generated/domain-creative-cove.webp',
    imageAlt: 'Coastal artisan drafting sanctuary overlooking twilight waters',
  },
  {
    id: 'project-building',
    index: '03',
    title: 'Collaborative Projects',
    subtitle: 'CREW SHIPYARD',
    description:
      'Cross-disciplinary student crews teaming up to turn rough sketches into functional prototypes and shared repositories.',
    image: '/assets/images/club/club-briefing.jpg',
    imageAlt: 'Mentor addressing students during an Innotech Club briefing session',
    isClubPhoto: true,
  },
  {
    id: 'coding-challenges',
    index: '04',
    title: 'Coding & Logic Challenges',
    subtitle: 'PROBLEM-SOLVING ARENA',
    description:
      'Interactive technical quizzes and algorithmic practice rounds that build sharp analytical reflexes and confidence.',
    image: '/assets/images/club/club-audience.jpg',
    imageAlt: 'Students attentively participating in an Innotech Club session',
    isClubPhoto: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is Innotech Club and AVYAKT 5.0?',
    answer:
      'Innotech Club is a student technology community under the CSE Department. AVYAKT 5.0 hosts flagship technical challenges including UI Pirates, bringing undergraduate creators across branches together to design, build, and innovate.',
  },
  {
    id: 'faq-2',
    question: 'Which technical domains can students explore?',
    answer:
      'The official brief highlights four core domains: Web Development (The Code Harbor), AI / ML (The Neural Abyss), Design (The Creative Cove), and Competitive Programming (The Algorithm Fortress).',
  },
  {
    id: 'faq-3',
    question: 'Is this website a live registration portal?',
    answer:
      'No. Innotech Nexus is a frontend-only UI/UX prototype created for UI Pirates. All interactive forms, domain explorers, and filters run locally in the browser without backend storage or real data submission.',
  },
  {
    id: 'faq-4',
    question: 'Which assets in this prototype are official vs. concept visuals?',
    answer:
      'The Innotech emblem, wordmark, and student recruitment/seminar photographs come directly from the official UI Pirates repository. The pirate-tech maritime environment illustrations were generated originally for this prototype, and illustrative concept activities are clearly labeled.',
  },
];
