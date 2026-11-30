export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl: string;
  accent: string;
  mockupType: 'web' | 'dashboard' | 'mobile';
  highlights: string[];
}

export interface DoorCategory {
  id: string;
  label: string;
  navLabel: string;
  tagline: string;
  description: string;
  doorColor: string;
  doorTrimColor: string;
  doorGradient: string;
  glowColor: string;
  skills: string[];
  projects: Project[];
}

export interface TimelineItem {
  id: string;
  year: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  tags: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  credentialId?: string;
  verifyUrl?: string;
  accent: string;
  highlights: string[];
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'AI & Strategy' | 'Design & Brand' | 'Analytics & Productivity';
  role: string;
  accent: string;
  shortCode: string;
}

export interface BrandCaseStudy {
  id: string;
  title: string;
  category: string;
  polaroidHook: string;
  accent: string;
  swatches: string[];
  tldr: {
    challenge: string;
    shift: string;
    outcome: string;
    highlight: string;
  };
  copyHook: {
    title: string;
    beforeLabel: string;
    beforeText: string;
    afterLabel: string;
    afterText: string;
  };
  poster: {
    id:
      | 'khaadi'
      | 'filter'
      | 'mitti'
      | 'drip'
      | 'chai'
      | 'solecraft';
    typeLabel: string;
    headline: string;
    subcopy: string;
    stamp?: string;
    rationale: string;
  };
}

export interface CaseStudyReport {
  id: string;
  title: string;
  subtitle: string;
  semester: string;
  date: string;
  pages: string;
  institution: string;
  pdfUrl: string;
  accent: string;
  metrics: { label: string; value: string }[];
  frameworks: string[];
  tldr: {
    challenge: string;
    shift: string;
    outcome: string;
    highlight: string;
  };
  summary: string;
  keyFindings: string[];
}

export const PROFILE = {
  name: 'Shahid Pasha',
  firstName: 'Shahid',
  credentials: 'BCA, MBA — Marketing & Business Strategist',
  badge: 'Marketing & Business Management · Tumkur',
  availability: 'OPEN TO MARKETING & STRATEGY ROLES',
  heroImage: '/hero-shahid.jpg',
  avatarUrl: 'https://avatars.githubusercontent.com/u/203601959?v=4',
  roles: [
    'Marketing Enthusiast',
    'Business Strategist',
    'Brand & Growth Thinker',
    'Consumer & BI Analyst',
  ],
  socials: {
    email: 'Shahidpashathegreat@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shahid-pasha-819546287/',
    github: 'https://github.com/ShahidBTSarmy',
    vercel: 'https://vercel.com/shahidbtsarmys-projects',
  },
};

export const DOORS: DoorCategory[] = [
  {
    id: 'marketing-growth',
    label: 'Marketing & Growth',
    navLabel: 'Marketing',
    tagline: 'Campaign strategy, positioning & market intelligence',
    description:
      'Strategic marketing initiatives and AI-assisted platforms built to solve real growth, branding, and customer acquisition challenges for modern businesses.',
    doorColor: '#1d4ed8',
    doorTrimColor: '#1e40af',
    doorGradient: 'linear-gradient(165deg, #2563eb 0%, #1e3a8a 100%)',
    glowColor: 'rgba(59, 130, 246, 0.35)',
    skills: [
      'Go-To-Market & Positioning',
      'Brand & Campaign Strategy',
      'E-Commerce & Agency Growth',
      'Market & Competitor Research',
    ],
    projects: [
      {
        id: 'marketmind-ai',
        title: 'MarketMIND-AI',
        subtitle: 'Marketing Intelligence & Growth Strategy Platform',
        description:
          'A strategic marketing platform built to solve real-world growth, positioning, and campaign challenges faced by startups, agencies, e-commerce brands, and enterprise teams.',
        tech: ['Marketing Strategy', 'Brand Growth', 'E-Commerce', 'Campaigns'],
        liveUrl: 'https://market-mind-ai-five.vercel.app',
        repoUrl: 'https://github.com/ShahidBTSarmy/MarketMIND-AI',
        accent: '#60a5fa',
        mockupType: 'web',
        highlights: [
          'Audience segmentation & campaign planning workflows',
          'Multi-segment frameworks for startups, agencies & brands',
          'Actionable marketing intelligence & positioning',
        ],
      },
      {
        id: 'finsight-ai',
        title: 'FinSight-AI',
        subtitle: 'Financial Market & Wealth Intelligence Concept',
        description:
          'A modern wealth & market intelligence concept designed around investor behavior, financial product positioning, and executive market insights.',
        tech: ['Market Research', 'Fintech Strategy', 'Wealth Management'],
        liveUrl: 'https://fin-sight-ai-liard.vercel.app',
        repoUrl: 'https://github.com/ShahidBTSarmy/FinSight-AI',
        accent: '#3b82f6',
        mockupType: 'dashboard',
        highlights: [
          'Competitive benchmarking against leading wealth platforms',
          'Investor-centric value proposition & product framing',
          'Clear financial KPI storytelling',
        ],
      },
    ],
  },
  {
    id: 'business-strategy',
    label: 'Business Strategy',
    navLabel: 'Strategy',
    tagline: 'MBA frameworks, ESG & executive decision-making',
    description:
      'Structured business management initiatives applying SWOT, Porter’s Five Forces, ESG evaluation, and operational leadership frameworks.',
    doorColor: '#18181b',
    doorTrimColor: '#27272a',
    doorGradient: 'linear-gradient(165deg, #27272a 0%, #09090b 100%)',
    glowColor: 'rgba(161, 161, 170, 0.25)',
    skills: [
      'SWOT & Porter’s Five Forces',
      'ESG & Revenue Intelligence',
      'Competitive Benchmarking',
      'Executive Board Reporting',
    ],
    projects: [
      {
        id: 'strategiq-mba',
        title: 'StrategIQ-MBA',
        subtitle: 'Executive Strategy & Management Intelligence Suite',
        description:
          'An executive strategy platform integrating SWOT analysis, Porter’s Five Forces, ESG analytics, revenue intelligence, company comparisons, and board-ready PDF reports.',
        tech: ['SWOT Analysis', "Porter's 5 Forces", 'ESG', 'Revenue Strategy'],
        liveUrl: 'https://strategiq-mba.vercel.app',
        repoUrl: 'https://github.com/ShahidBTSarmy/StrategIQ-MBA',
        accent: '#e4e4e7',
        mockupType: 'dashboard',
        highlights: [
          'Structured SWOT & Five Forces strategic matrices',
          'Cross-company competitive benchmarking',
          'Executive PDF strategy briefs for leadership',
        ],
      },
      {
        id: 'arenaiq',
        title: 'ARENAIQ',
        subtitle: 'Venue & Operations Management Concept',
        description:
          'A next-generation stadium operations and fan-experience management concept combining live venue insights with intelligent business decision support.',
        tech: ['Operations Management', 'Venue Strategy', 'Customer Experience'],
        liveUrl: 'https://arenaiq-orpin.vercel.app',
        repoUrl: 'https://github.com/ShahidBTSarmy/ARENAIQ',
        accent: '#a1a1aa',
        mockupType: 'dashboard',
        highlights: [
          'End-to-end venue operations & crowd flow thinking',
          'Fan engagement & commercial revenue optimization',
          'Executive command-center presentation',
        ],
      },
    ],
  },
  {
    id: 'consumer-bi',
    label: 'Consumer & BI',
    navLabel: 'Analytics',
    tagline: 'Customer intelligence, KPIs & business insights',
    description:
      'Data-driven business intelligence turning raw consumer, sales, and workforce metrics into clear strategic recommendations.',
    doorColor: '#b45309',
    doorTrimColor: '#92400e',
    doorGradient: 'linear-gradient(165deg, #d97706 0%, #78350f 100%)',
    glowColor: 'rgba(245, 158, 11, 0.32)',
    skills: [
      'Consumer Behavior Analysis',
      'Sales & Revenue KPIs',
      'Power BI, DAX & Excel',
      'Workforce & Talent Insights',
    ],
    projects: [
      {
        id: 'swiggy-instamart-analytics',
        title: 'Swiggy Instamart BI',
        subtitle: 'Quick-Commerce Executive Business Analytics',
        description:
          'Executive business analytics study for Swiggy Instamart featuring sales performance, customer intelligence, operations monitoring, and strategic growth recommendations.',
        tech: ['Business Analytics', 'Power BI', 'Customer Insights', 'Excel'],
        repoUrl:
          'https://github.com/ShahidBTSarmy/Swiggy-Instamart-Executive-Analytics',
        accent: '#fbbf24',
        mockupType: 'dashboard',
        highlights: [
          'Quick-commerce sales & retention KPI tracking',
          'Customer segmentation & order frequency insights',
          'Actionable strategic recommendations for operations',
        ],
      },
      {
        id: 'talentiq',
        title: 'TalentIQ',
        subtitle: 'People & Workforce Management Intelligence',
        description:
          'A talent and organizational management concept designed to improve hiring decisions, team alignment, and workforce performance tracking.',
        tech: ['People Management', 'HR Analytics', 'Org Strategy'],
        liveUrl: 'https://talent-iq-jet-sigma.vercel.app',
        repoUrl: 'https://github.com/ShahidBTSarmy/TalentIQ',
        accent: '#f59e0b',
        mockupType: 'web',
        highlights: [
          'Structured candidate & skill evaluation',
          'Data-backed talent management workflows',
          'Clear leadership visibility across teams',
        ],
      },
    ],
  },
  {
    id: 'operations-ventures',
    label: 'Ventures & Ops',
    navLabel: 'Ventures',
    tagline: 'Business operations, communication & venture ideas',
    description:
      'Applied business management concepts focused on operational efficiency, stakeholder communication, and industry-specific problem solving.',
    doorColor: '#0f766e',
    doorTrimColor: '#115e59',
    doorGradient: 'linear-gradient(165deg, #14b8a6 0%, #134e4a 100%)',
    glowColor: 'rgba(20, 184, 166, 0.32)',
    skills: [
      'Business Operations & Process',
      'Stakeholder Communication',
      'Venture Ideation & Pitching',
      'Service Quality Management',
    ],
    projects: [
      {
        id: 'airwise-360',
        title: 'AIRWISE-360',
        subtitle: '360° Aviation Operations & Service Concept',
        description:
          'A holistic aviation business and operations concept focused on 360-degree visibility, operational coordination, and modern passenger/fleet workflows.',
        tech: ['Operations Strategy', 'Service Management', 'Venture Concept'],
        liveUrl: 'https://airwise360.vercel.app',
        repoUrl: 'https://github.com/ShahidBTSarmy/AIRWISE-360',
        accent: '#2dd4bf',
        mockupType: 'web',
        highlights: [
          '360-degree operational oversight framework',
          'Clear executive presentation of complex workflows',
          'Interactive live showcase',
        ],
      },
      {
        id: 'speakup-campus',
        title: 'SpeakUp Campus Portal',
        subtitle: 'Stakeholder Communication & Grievance Management',
        description:
          'A structured institutional communication system connecting Students, Admins, and Principals with transparent tracking, analytics, and resolution workflows.',
        tech: ['Stakeholder Ops', 'Process Design', 'Analytics'],
        repoUrl: 'https://github.com/ShahidBTSarmy/SpeakUp-Campus-Portal',
        accent: '#5eead4',
        mockupType: 'web',
        highlights: [
          'Clear escalation & accountability workflows',
          'Role-based communication across leadership & students',
          'Resolution turnaround tracking',
        ],
      },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'growth-strategy-2026',
    year: '2026',
    period: 'NOV 2026 · LATEST',
    role: 'Marketing, Strategy & Venture Exploration',
    organization: 'Independent Initiatives',
    description:
      'Focused on bridging marketing strategy, business management frameworks, and AI-powered decision tools—building interactive concepts like AIRWISE-360 and FinSight-AI.',
    tags: ['Marketing Strategy', 'Business Management', 'Venture Concepts'],
  },
  {
    id: 'mba-frameworks-2026',
    year: '2026',
    period: 'JUL — SEP 2026',
    role: 'Executive Strategy & Market Intelligence',
    organization: 'StrategIQ-MBA & MarketMIND-AI',
    description:
      'Explored real-world MBA frameworks (SWOT, Porter’s Five Forces, ESG) and SaaS marketing challenges for startups, agencies, and enterprise brands.',
    tags: ['SWOT & Five Forces', 'Brand Growth', 'ESG'],
  },
  {
    id: 'consumer-bi-2026',
    year: '2026',
    period: 'JUN 2026',
    role: 'Quick-Commerce & Consumer Analytics',
    organization: 'Swiggy Instamart Case Study',
    description:
      'Conducted an executive business analytics study on Swiggy Instamart covering sales trends, customer intelligence, operations KPIs, and strategic recommendations.',
    tags: ['Consumer Insights', 'Power BI', 'Operations KPIs'],
  },
  {
    id: 'foundation-2025',
    year: '2025',
    period: 'MBA · MARKETING & STRATEGY',
    role: 'Master of Business Administration (MBA)',
    organization: 'Marketing & Business Management',
    description:
      'Focused on brand management, consumer behaviour, strategic marketing, competitive analysis, and business intelligence.',
    tags: ['Brand Management', 'Consumer Behaviour', 'Business Strategy'],
  },
  {
    id: 'bca-degree',
    year: '2023',
    period: 'BCA · UNDERGRADUATE',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: 'Tumkur, India',
    description:
      'Built a strong analytical and digital foundation—combining technology literacy with business problem-solving and data analytics.',
    tags: ['Digital Foundations', 'Data Analytics', 'Problem Solving'],
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'tata-forage-dataviz',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'TATA × Forage',
    date: 'Jun 16, 2026',
    category: 'Business Insights',
    image: '/certificates/media_1796039163167_e9d00461.png',
    credentialId: '6a31276f3042691779114cca',
    accent: '#3b82f6',
    highlights: [
      'Framing the business scenario for executive stakeholders',
      'Choosing & creating effective business visuals',
      'Communicating insights and strategic analysis',
    ],
  },
  {
    id: 'be10x-ai-tools',
    title: 'AI Tools & ChatGPT Workshop',
    issuer: 'be10X',
    date: 'Apr 19, 2026',
    category: 'AI Productivity',
    image: '/certificates/media_1796039163167_a0d4d8a6.png',
    accent: '#f97316',
    highlights: [
      'Creating executive presentations using AI',
      'Rapid business data analysis & insight extraction',
      'AI-assisted workflow automation',
    ],
  },
  {
    id: 'ibm-ai',
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'Jan 05, 2026',
    category: 'Artificial Intelligence',
    image: '/certificates/media_1796039163168_251560d0.png',
    credentialId: 'bc7be24d-2a14-4059-945e-3d022e3f44cd',
    verifyUrl: 'https://www.credly.com/badges/bc7be24d-2a14-4059-945e-3d022e3f44cd',
    accent: '#14b8a6',
    highlights: [
      'AI fundamentals & enterprise applications',
      'Verified digital credential via Credly',
    ],
  },
  {
    id: 'ediglobe-internship',
    title: 'Internship Completion — Business Analytics',
    issuer: 'EdiGlobe × Zhagaram Technologies',
    date: 'Sep – Oct 2024 (Issued May 2025)',
    category: 'Internship',
    image: '/certificates/media_1796039163170_e6b816c3.png',
    credentialId: 'EGN686',
    accent: '#eab308',
    highlights: [
      '2-month hands-on Business Analytics internship',
      'Problem-solving & stakeholder communication',
    ],
  },
  {
    id: 'hp-life-analytics',
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE · HP Foundation',
    date: 'Apr 21, 2025',
    category: 'Data & Analytics',
    image: '/certificates/media_1796039163167_14bf48c3.png',
    credentialId: 'beff1354-9417-497a-ba69-981c74888085',
    accent: '#0ea5e9',
    highlights: [
      'Data-driven decision approaches for businesses',
      'Leading analytics practices & methodologies',
    ],
  },
  {
    id: 'ediglobe-course',
    title: 'Business Analytics (2-Month Course)',
    issuer: 'EdiGlobe × KSHITIJ',
    date: '2024',
    category: 'Course Completion',
    image: '/certificates/media_1796039163170_8f49e849.png',
    accent: '#8b5cf6',
    highlights: [
      'Completed intensive 2-month Business Analytics program',
      'Applied analytical frameworks to business cases',
    ],
  },
];

export const TOOLS: ToolItem[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI & Strategy',
    role: 'Campaign ideation, market research & copywriting',
    accent: '#10b981',
    shortCode: 'GPT',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'AI & Strategy',
    role: 'Competitive analysis, synthesis & content strategy',
    accent: '#3b82f6',
    shortCode: 'GEM',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI & Strategy',
    role: 'Long-form brand narratives & strategic briefs',
    accent: '#f97316',
    shortCode: 'CLD',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'AI & Strategy',
    role: 'Rapid prototyping & AI-powered workflow building',
    accent: '#a855f7',
    shortCode: 'AGY',
  },
  {
    id: 'google-stitch',
    name: 'Google Stitch',
    category: 'Design & Brand',
    role: 'UI concepts & digital product mockups',
    accent: '#0ea5e9',
    shortCode: 'ST',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Design & Brand',
    role: 'Pitch decks, brand visuals & social creatives',
    accent: '#06b6d4',
    shortCode: 'CNV',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    category: 'Design & Brand',
    role: 'Visual moodboards, trend & aesthetic research',
    accent: '#ef4444',
    shortCode: 'PIN',
  },
  {
    id: 'concepts',
    name: 'Concepts',
    category: 'Design & Brand',
    role: 'Visual brainstorming, sketching & strategy mapping',
    accent: '#f59e0b',
    shortCode: 'CON',
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Analytics & Productivity',
    role: 'Executive KPIs, sales & consumer dashboards',
    accent: '#eab308',
    shortCode: 'PBI',
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Analytics & Productivity',
    role: 'Campaign roadmaps, SOPs & knowledge hubs',
    accent: '#e4e4e7',
    shortCode: 'NTN',
  },
  {
    id: 'ms-office',
    name: 'MS Office',
    category: 'Analytics & Productivity',
    role: 'Excel modeling, PowerPoint decks & Word reports',
    accent: '#ea580c',
    shortCode: 'OFF',
  },
];

export const CASE_STUDIES: CaseStudyReport[] = [
  {
    id: 'starbucks-analysis',
    title: 'An Organisational Analysis on Starbucks',
    subtitle: 'Global & Tata Starbucks JV Strategy, 7P’s Marketing Mix & Financial Study',
    semester: 'MBA Semester I · Tumkur University',
    date: 'March 2026',
    pages: '98 Pages',
    institution: 'Seshadripuram College Tumakuru',
    pdfUrl: '/reports/starbucks-organisational-analysis.pdf',
    accent: '#10b981',
    metrics: [
      { label: 'Global Revenue', value: '$36B+' },
      { label: 'India Stores (JV)', value: '490+' },
      { label: 'Operating Margin', value: '16–17%' },
    ],
    frameworks: [
      "7P's Marketing Mix",
      'McKinsey 7S',
      'SWOT Analysis',
      'Ratio & Trend Analysis',
    ],
    tldr: {
      challenge: 'Balancing global premium coffeehouse equity with price-sensitive Indian urban markets.',
      shift: 'Glocalization via Tata 50:50 JV (localized menu + Picco sizing) & Starbucks Rewards digital flywheel.',
      outcome: '490+ India stores across 80+ cities &',
      highlight: '16–17% Global Operating Margin',
    },
    summary:
      'Comprehensive organizational, marketing, and financial analysis of Starbucks Corporation and Tata Starbucks Private Limited—examining the "Third Place" brand positioning, glocalization in India, FY2023–FY2025 balance sheet trends, and 12 key financial ratios.',
    keyFindings: [
      'Maintains 16–17% operating margin and 30–35% ROCE through premium lifestyle brand positioning.',
      'Tata Starbucks (50:50 JV) scaled to 490+ stores across 80+ Indian cities with localized menus (Masala Chai, Filter Coffee, Picco sizing).',
      'Digital ecosystem (Starbucks Rewards & Deep Brew AI) drives repeat visits and higher average ticket size.',
      'Recommended Tier-2/Tier-3 city expansion and health-conscious product lines to capture price-sensitive urban growth.',
    ],
  },
  {
    id: 'hotel-industry-analysis',
    title: 'An Analysis on Indian Hotel Industry',
    subtitle: 'Market Sizing, Value Chain, PESTLE, Competitive Benchmarking & Porter’s Five Forces',
    semester: 'MBA Semester II · Tumkur University',
    date: 'August 2026',
    pages: '50 Pages',
    institution: 'Seshadripuram College Tumakuru',
    pdfUrl: '/reports/indian-hotel-industry-analysis.pdf',
    accent: '#f97316',
    metrics: [
      { label: '2025 Occupancy', value: '64.0%' },
      { label: '2025 ADR', value: '₹8,624' },
      { label: '2025 RevPAR', value: '₹5,522' },
    ],
    frameworks: [
      "Porter's Five Forces",
      'PESTLE Analysis',
      'Value Chain',
      'ESG & Scenario Matrix',
    ],
    tldr: {
      challenge: 'Fragmented supply & high OTA commission dependence squeezing hotel margins.',
      shift: 'Asset-light management/franchise expansion into Tier-II/III & direct AI revenue management.',
      outcome: '9.1% demand growth outpacing 7.8% supply,',
      highlight: '₹5,522 RevPAR (+8.7% YoY)',
    },
    summary:
      'In-depth industry analysis of India’s organised and branded hotel sector using triangulated secondary data from Horwath HTL, Hotelivate, ICRA, and Ministry of Tourism—covering demand-supply gaps, asset-light expansion, and competitive benchmarking across IHCL, ITC Hotels, EIH/Oberoi, Lemon Tree, and Chalet Hotels.',
    keyFindings: [
      '2025 demand growth (9.1%) outpaced supply growth (7.8%), lifting RevPAR to ₹5,522 and driving an active 144k-room pipeline.',
      'Asset-light models (management contracts & franchising) dominate expansion into Tier-II/III, spiritual, and MICE markets.',
      'ITC Hotels leads ESG benchmarks with 23 LEED Platinum, 12 Zero Carbon, and 12 Zero Water certified properties.',
      'Strategic success hinges on managing OTA commission dependence while investing in direct digital booking and AI revenue management.',
    ],
  },
];

export const BRAND_CASE_STUDIES: BrandCaseStudy[] = [
  {
    id: 'khaadi-chaos',
    title: 'Khaadi & Chaos',
    category: 'D2C Handloom Streetwear',
    polaroidHook:
      'Your grandfather’s breathable handloom, cut for late-night warehouse gigs.',
    accent: '#ff5a1f',
    swatches: ['Tangerine #FF5A1F', 'Raw Loom #FAF5EB', 'Street Ink #111111'],
    tldr: {
      challenge:
        'Gen Z shoppers love slow-fashion ethos but avoid handloom because brands market it as stiff, formal "festive wear."',
      shift:
        'Repositioned handloom cotton from "heritage occasion wear" to everyday gender-fluid street armor with zero-filter street casting.',
      outcome: 'Achieved',
      highlight: '3.4x drop engagement & 42% repeat waitlists',
    },
    copyHook: {
      title: 'Brand Voice Transformation',
      beforeLabel: 'Old Voice',
      beforeText: 'Handwoven pure organic cotton kurta crafted by master artisans.',
      afterLabel: 'New Bold Voice',
      afterText:
        '100% breathable weave. 0% festival auntie energy. Built for 38°C summers and 2 AM afterparties.',
    },
    poster: {
      id: 'khaadi',
      typeLabel: 'Street Wheat-Paste Poster',
      headline: '38°C OUTSIDE. 0% SWEAT. 100% HANDLOOM.',
      subcopy: 'Drop 01: Street Weave — Built for late nights, not wedding halls.',
      rationale:
        'Leads with a visceral climate + utility benefit (38°C / 0% sweat) before revealing the fabric—breaking the "stiff festive wear" stereotype in under 2 seconds.',
    },
  },
  {
    id: 'filter-fizz',
    title: 'Filter & Fizz',
    category: 'Neighborhood Espresso & Soda Bar',
    polaroidHook:
      'Strong South Indian decoction meets loud soda-bar energy—no tasting notes required.',
    accent: '#2563eb',
    swatches: ['Cobalt #2563EB', 'Decoction #3F2305', 'Cream #FFFDF7'],
    tldr: {
      challenge:
        'Indie specialty cafés alienate casual drinkers with intimidating coffee jargon while competing on identical "minimalist beige" interiors.',
      shift:
        'Built a "Day-to-Dusk Third Place" around playful flavor discovery (filter-coffee tonics & vinyl corners) instead of bean snobbery.',
      outcome: 'Drove',
      highlight: '+55% evening footfall (5–9 PM) & 2.8x story tags',
    },
    copyHook: {
      title: 'Menu & Signage Hooks',
      beforeLabel: 'Morning Hook',
      beforeText: '8 AM: Serious roast. Zero small talk until sip three.',
      afterLabel: 'Evening Hook',
      afterText:
        '6 PM: Filter coffee meets yuzu fizz. Come for the caffeine, stay for the vinyl.',
    },
    poster: {
      id: 'filter',
      typeLabel: 'Café Table-Tent & Neon Poster',
      headline: 'DEATH TO BORING ICED LATTES. LONG LIVE FILTER & FIZZ.',
      subcopy: 'South Indian decoction collides with crisp botanical tonics.',
      stamp: '8 AM Espresso Bar / 6 PM Soda Club',
      rationale:
        'Creates an instant "us vs. boring" enemy (plain iced lattes) to spark curiosity and position the café as an evening social ritual, not just a morning pitstop.',
    },
  },
  {
    id: 'mitti-matcha',
    title: 'Mitti & Matcha',
    category: 'Indo-Japanese Artisanal Bakery',
    polaroidHook:
      'Ragi croissants, cardamom matcha, and bakery boxes you’ll never throw away.',
    accent: '#15803d',
    swatches: ['Matcha #15803D', 'French Butter #FDE047', 'Ragi #78350F'],
    tldr: {
      challenge:
        'Fusion bakeries often feel gimmicky or overly precious, struggling to justify premium artisanal pricing to everyday regulars.',
      shift:
        'Crafted a warm, witty Verbal Identity & Packaging Ritual that celebrates nostalgic Indian grains alongside Kyoto craft.',
      outcome: 'Generated',
      highlight: '38% unboxing share rate & +24% AOV',
    },
    copyHook: {
      title: 'Packaging Postcard Copy',
      beforeLabel: 'Outside Box',
      beforeText: 'Warning: May cause sudden silence at the table.',
      afterLabel: 'Inside Lid',
      afterText:
        'You just ate ragi dressed up in French butter. Tell no one—or tell everyone.',
    },
    poster: {
      id: 'mitti',
      typeLabel: 'Bakery Window Poster',
      headline: 'RAGI MET FRENCH BUTTER AND FELL IN LOVE.',
      subcopy: 'Fresh out of the oven at 9 AM. Gone by 11.',
      rationale:
        'Personifies two contrasting ingredients into a memorable love story while adding authentic scarcity ("Gone by 11") to drive morning foot traffic.',
    },
  },
  {
    id: 'drip-croissant',
    title: 'Drip & Croissant',
    category: 'Fashion × Café Experiential Pop-Up',
    polaroidHook:
      'Nobody clicks an eyewear ad—everyone lines up for a mango croissant with a try-on mirror.',
    accent: '#e11d48',
    swatches: ['Mango Glaze #F59E0B', 'Pop Rose #E11D48', 'Mirror Chrome #E4E4E7'],
    tldr: {
      challenge:
        'Rising Meta ad CAC made digital customer acquisition unprofitable for an indie eyewear & accessories label.',
      shift:
        'Engineered a 10-day "Edible Try-On" pop-up with a cult neighborhood bakery, turning coffee queues into a physical fitting room.',
      outcome: '₹0 paid ad spend,',
      highlight: '1,400+ walk-in try-ons & 31% QR conversion',
    },
    copyHook: {
      title: 'Pop-Up Mirror Sticker',
      beforeLabel: 'Digital Ad Problem',
      beforeText: 'High-CAC social ads scrolled past in 0.4 seconds.',
      afterLabel: 'Mirror Sticker Copy',
      afterText:
        "Take a bite. Try a frame. If your best friend doesn't hype you up, the coffee's on us.",
    },
    poster: {
      id: 'drip',
      typeLabel: 'Pop-Up Street Flyer',
      headline: 'BUY A CROISSANT. TRY A FRAME. STEAL THE LOOK.',
      subcopy: '10-Day Neighborhood Bakery × Eyewear Pop-Up.',
      stamp: '1 Free Espresso with Any Eyewear Try-On',
      rationale:
        'Pairs a low-friction daily habit (buying a pastry) with a high-margin product trial (eyewear), turning the tear-off coupon into a physical retargeting hook.',
    },
  },
  {
    id: 'chai-chronicle',
    title: 'Chai & Chronicle',
    category: 'Specialty Tea & Book Café Turnaround',
    polaroidHook:
      'Turning dead 4 PM café seats into the city’s loudest after-class book & chai club.',
    accent: '#b45309',
    swatches: ['Mustard #FBBF24', 'Masala Chai #B45309', 'Library Ink #18181B'],
    tldr: {
      challenge:
        'High afternoon table vacancy (3 PM–7 PM) as remote workers left and dinner crowds hadn’t arrived yet.',
      shift:
        'Replaced silent-laptop seating rules with an "After-Class Sip & Swap Pass"—unlimited cutting chai plus a community paperback swap shelf.',
      outcome: 'Lifted weekday 4–7 PM occupancy to',
      highlight: '68% (up from 22%) & 3.1x retention',
    },
    copyHook: {
      title: 'Bio & Positioning Audit',
      beforeLabel: 'Old Bio',
      beforeText: 'Artisanal loose-leaf teas and quiet reading space.',
      afterLabel: 'New Bio',
      afterText:
        'Bottomless masala chai, dog-eared thrillers, and zero Wi-Fi guilt after 4 PM.',
    },
    poster: {
      id: 'chai',
      typeLabel: 'College Noticeboard Flyer',
      headline: 'BORED AT 4 PM? TRADE YOUR PAPERBACK FOR BOTTOMLESS MASALA CHAI.',
      subcopy: 'After-Class Sip & Swap Pass · Community Book Shelf.',
      stamp: 'Mon–Fri | 4–7 PM Pass',
      rationale:
        'Targets the exact dead-hour timestamp ("4 PM") and pairs a zero-cash trade (a finished paperback) with an irresistible student reward (bottomless chai).',
    },
  },
  {
    id: 'solecraft-studio',
    title: 'SoleCraft Studio',
    category: '₹50K Guerrilla Sneaker Launch',
    polaroidHook:
      'Launching a modular sneaker drop on ₹50,000 using coffee sleeves and secret fitting rooms.',
    accent: '#65a30d',
    swatches: ['Acid Lime #A3E635', 'Asphalt #18181B', 'Chalk #F4F4F5'],
    tldr: {
      challenge:
        'Zero paid-media budget to launch a customizable sneaker & charm brand in a crowded streetwear market.',
      shift:
        'Built a 3-step street-to-feed hype loop partnering with 12 indie cafés via QR-coded cup sleeves that unlocked secret weekend fitting rooms.',
      outcome: 'Sold out 300-pair Drop #1 in 48 hrs at',
      highlight: '₹166 blended CAC (vs. ₹1,200+ avg)',
    },
    copyHook: {
      title: 'Coffee Sleeve Guerrilla Copy',
      beforeLabel: 'Standard Drop Copy',
      beforeText: 'New customizable sneakers available now on our website.',
      afterLabel: 'Coffee Sleeve Hook',
      afterText:
        'Your shoes look bored. Scan the cup to unlock Room 404 this Saturday—free shoe charms for the first 50.',
    },
    poster: {
      id: 'solecraft',
      typeLabel: 'Guerrilla Sticker & Subway Poster',
      headline: 'YOUR SNEAKERS LOOK BORED. UNLOCK ROOM 404 THIS SATURDAY.',
      subcopy: 'Free modular shoe charms for the first 50 scans.',
      stamp: 'DROP 01 · ROOM 404',
      rationale:
        'Uses playful provocation ("Your sneakers look bored") plus mystery & exclusivity ("Unlock Room 404") to turn a ₹5 coffee sleeve into a high-converting QR funnel.',
    },
  },
];
