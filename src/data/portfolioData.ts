export type PageId =
  | 'home'
  | 'about'
  | 'ventures'
  | 'recognition'
  | 'gallery'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface PillarItem {
  index: string;
  title: string;
  summary: string;
  focus: string;
}

export interface VentureItem {
  id: string;
  title: string;
  category: 'Innovation' | 'Advisory' | 'Ecosystem';
  period: string;
  role: string;
  summary: string;
  details: string[];
  image?: string;
  imageAlt?: string;
}

export interface RecognitionItem {
  year: string;
  title: string;
  context: string;
  location: string;
  description: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  year: string;
  caption: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard' | 'portrait';
}

export const OFFICIAL_INCUBATION_URL =
  'https://dypcoeiincubationcentre.com/index.html';

export const ASSETS = {
  portrait: '/src/assets/images/hero_executive_portrait_1798375132592.jpg',
  innovationLab: '/src/assets/images/venture_innovation_lab_1798375134160.jpg',
  boardroom: '/src/assets/images/gallery_strategy_boardroom_1798375135540.jpg',
  campus: '/src/assets/images/gallery_architecture_campus_1798375135951.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'gallery', label: 'Gallery' },
];

export const KEY_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Strategic Leadership',
    summary:
      'Guiding multidisciplinary teams and institutional initiatives with clarity, long-horizon judgment, and disciplined execution.',
    focus: 'Governance · Strategy',
  },
  {
    index: '02',
    title: 'Technology & Innovation',
    summary:
      'Translating emerging engineering capabilities into resilient digital products, scalable platforms, and practical real-world impact.',
    focus: 'Applied Tech · Product Vision',
  },
  {
    index: '03',
    title: 'Entrepreneurship Ecosystem',
    summary:
      'Partnering with incubation networks, emerging founders, and academic institutions to turn early concepts into enduring enterprises.',
    focus: 'Mentorship · Venture Building',
  },
];

export const HERO_HIGHLIGHTS = [
  { label: 'Core Focus', value: 'Innovation & Strategy' },
  { label: 'Primary Domain', value: 'Technology Leadership' },
  { label: 'Ecosystem Partner', value: 'DYPCOEI Incubation Centre' },
  { label: 'Base', value: 'Pune, Maharashtra' },
] as const;

export const VENTURES: VentureItem[] = [
  {
    id: 'incubation-collaboration',
    title: 'Startup Incubation & Founder Mentorship',
    category: 'Ecosystem',
    period: 'Ongoing',
    role: 'Strategic Mentor & Ecosystem Collaborator',
    summary:
      'Working alongside early-stage founders and institutional incubation teams to refine business models, strengthen product readiness, and accelerate venture execution.',
    details: [
      'Structured pitch readiness and market-validation reviews for emerging cohorts.',
      'Cross-disciplinary mentorship bridging engineering feasibility and commercial strategy.',
      'Collaboration with academic innovation programs to foster entrepreneurial culture.',
    ],
    image: ASSETS.innovationLab,
    imageAlt: 'Modern startup incubation centre interior with glass studios and timber workspaces',
  },
  {
    id: 'digital-transformation',
    title: 'Digital Architecture & Advisory',
    category: 'Advisory',
    period: '2024 – 2026',
    role: 'Principal Advisor',
    summary:
      'Advising organizations on modern web presence, scalable software workflows, and thoughtful technology adoption aligned with executive goals.',
    details: [
      'End-to-end digital presence strategy prioritizing credibility, speed, and accessibility.',
      'Executive advisory on technology roadmaps and operational modernization.',
      'Design-led communication frameworks for institutional and stakeholder trust.',
    ],
    image: ASSETS.boardroom,
    imageAlt: 'Executive strategy boardroom overlooking a skyline at golden hour',
  },
  {
    id: 'applied-innovation-labs',
    title: 'Campus-to-Industry Innovation Bridge',
    category: 'Innovation',
    period: '2023 – 2026',
    role: 'Program Collaborator',
    summary:
      'Connecting applied engineering talent with industry problem statements to cultivate practical solutions, prototypes, and measurable outcomes.',
    details: [
      'Collaborative innovation challenges uniting students, mentors, and industry reviewers.',
      'Iterative prototyping cycles emphasizing real user feedback over theoretical demos.',
      'Long-term pathway planning from proof-of-concept to pilot deployment.',
    ],
    image: ASSETS.campus,
    imageAlt: 'Contemporary innovation campus facade at twilight reflected in a courtyard pool',
  },
  {
    id: 'executive-communications',
    title: 'Thought Leadership & Knowledge Forums',
    category: 'Advisory',
    period: '2022 – 2026',
    role: 'Speaker & Curator',
    summary:
      'Facilitating executive roundtables, workshops, and keynote conversations centered on principled leadership and responsible entrepreneurship.',
    details: [
      'Curated sessions on innovation resilience, team stewardship, and ethical growth.',
      'Interactive Q&A clinics tailored to first-time founders and technical leaders.',
      'Documentation of institutional best practices for enduring ecosystem memory.',
    ],
  },
  {
    id: 'product-venture-studio',
    title: 'Applied Product Incubation Tracks',
    category: 'Innovation',
    period: '2025 – 2026',
    role: 'Lead Reviewer',
    summary:
      'Evaluating high-potential product prototypes across usability, technical maintainability, and market differentiation prior to public launch.',
    details: [
      'Design and usability critique grounded in real-world deployment constraints.',
      'Release readiness reviews covering performance, clarity, and stakeholder narrative.',
      'Direct guidance for positioning institutional and startup products online.',
    ],
  },
  {
    id: 'regional-founder-circle',
    title: 'Regional Entrepreneurship Network',
    category: 'Ecosystem',
    period: 'Ongoing',
    role: 'Community Builder',
    summary:
      'Building durable peer connections among entrepreneurs, technologists, and educators across Maharashtra and beyond.',
    details: [
      'Peer learning dialogues connecting seasoned operators with emerging builders.',
      'Shared resource exchanges across design, engineering, and go-to-market disciplines.',
      'Long-term stewardship focused on substance and mutual growth.',
    ],
  },
];

export const RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    year: '2026',
    title: 'Digital Presence of Excellence — Official Portfolio Edition',
    context: 'DYPCOEI Incubation Centre',
    location: 'Pune, India',
    description:
      'Commissioned and crafted in partnership with DYPCOEI Incubation Centre, exemplifying the convergence of innovation, technology, and entrepreneurship.',
  },
  {
    year: '2025',
    title: 'Innovation Ecosystem Stewardship & Mentorship',
    context: 'Institutional Entrepreneurship Programs',
    location: 'Maharashtra',
    description:
      'Active engagement supporting student-led startups, multidisciplinary build teams, and applied research initiatives moving toward real-world adoption.',
  },
  {
    year: '2024',
    title: 'Keynote & Roundtable Contributions',
    context: 'Technology & Leadership Forums',
    location: 'Pune & Mumbai',
    description:
      'Shared perspectives on disciplined execution, emerging technology readiness, and cultivating trust-driven organizational cultures.',
  },
  {
    year: '2023',
    title: 'Strategic Advisory & Institutional Collaboration',
    context: 'Education & Enterprise Initiatives',
    location: 'India',
    description:
      'Partnered with cross-functional teams to elevate strategic communication, product architecture, and long-term operational alignment.',
  },
];

export const JOURNEY_TIMELINE: TimelineItem[] = [
  {
    period: 'Present',
    title: 'Executive Leadership & Innovation Stewardship',
    organization: 'Independent Practice & Ecosystem Collaborations',
    description:
      'Focused on strategic advisory, digital excellence, and empowering next-generation founders in collaboration with institutional incubation networks.',
  },
  {
    period: 'Growth Phase',
    title: 'Technology Strategy & Product Direction',
    organization: 'Cross-Functional Initiatives',
    description:
      'Led initiatives bridging technical craftsmanship with clear executive storytelling, helping teams ship dependable systems with lasting value.',
  },
  {
    period: 'Foundation',
    title: 'Engineering Discipline & Entrepreneurial Exploration',
    organization: 'Academic & Applied Projects',
    description:
      'Developed core convictions around structured problem solving, continuous learning, and the power of disciplined collaboration.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'executive-portrait',
    title: 'Indrajit Ghorpade — Studio Portrait',
    category: 'Portrait',
    year: '2026',
    caption: 'Official executive monograph portrait against a deep navy studio backdrop.',
    image: ASSETS.portrait,
    alt: 'Studio portrait of Indrajit Ghorpade in a navy blazer',
    aspect: 'portrait',
  },
  {
    id: 'strategy-boardroom',
    title: 'Executive Strategy & Dialogue',
    category: 'Environment',
    year: '2026',
    caption: 'Quiet spaces designed for deliberate decision-making, alignment, and long-horizon planning.',
    image: ASSETS.boardroom,
    alt: 'Executive strategy boardroom at golden hour',
    aspect: 'wide',
  },
  {
    id: 'innovation-centre',
    title: 'Incubation & Venture Workspace',
    category: 'Ecosystem',
    year: '2026',
    caption: 'Collaborative studios where founders, technologists, and mentors turn ambitious ideas into tangible products.',
    image: ASSETS.innovationLab,
    alt: 'Modern startup incubation workspace illuminated by warm pendant lighting',
    aspect: 'standard',
  },
  {
    id: 'campus-architecture',
    title: 'Institutional Architecture at Dusk',
    category: 'Architecture',
    year: '2026',
    caption: 'Geometric sandstone and deep navy louvers reflecting the permanence of education and innovation.',
    image: ASSETS.campus,
    alt: 'Contemporary innovation campus exterior at twilight',
    aspect: 'standard',
  },
];
