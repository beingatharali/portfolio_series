/**
 * Central portfolio data for AThar Ali, based on his LinkedIn profile
 * (linkedin.com/in/beingatharali). Every fact on the site comes from this file.
 * Forked from Sushmitadasari/Portfolio_series — original design by Sushmita Dasari.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'AThar Ali',
  displayName: 'AThar Ali',
  firstName: 'ATHAR',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'AN ATHAR ALI ORIGINAL',
  role: 'Software Engineer',
  tagline: ['Software Engineer', 'Automotive HMI Validation', 'Embedded Software Testing'],
  intro:
    'Automotive HMI validation and embedded software testing engineer at Embitel Technologies, working on Audi HMI and cluster systems — test strategy, planning and execution, CANoe/CAPL simulation, ODIS, EsoTrace/Simui, log analysis and defect validation in ASPICE-aligned processes. Interested in AI tools and automation to improve testing productivity, and learning Python in public.',
  location: 'Bengaluru, Karnataka, India',
  // TODO: add AThar's public email here when he shares one.
  email: '',
  links: {
    linkedin: 'https://www.linkedin.com/in/beingatharali',
    github: 'https://github.com/beingatharali',
  },
  // TODO: point this at AThar's resume PDF once it is uploaded to public/assets/.
  resumePdf: 'assets/Athar_Ali_Resume.pdf',
  portrait: {
    // TODO: replace public/assets/portrait-*.webp with AThar's photo (binary upload).
    src: 'assets/portrait-720.webp',
    srcSet: 'assets/portrait-420.webp 420w, assets/portrait-720.webp 720w, assets/portrait-1100.webp 1100w',
    alt: 'Portrait of AThar Ali',
  },
  interests: ['AI & Automation', 'Python', 'Quality Engineering'],
};

export const education = [
  {
    school: 'Visvesvaraya Technological University',
    place: 'Karnataka',
    degree: 'Bachelor of Engineering — Mechanical Engineering',
    period: '2012 – 2016',
    score: '',
  },
];

export const experience = [
  {
    company: 'Embitel Technologies',
    role: 'Software Engineer for AUDI_HMI',
    place: 'Bengaluru, Karnataka, India · Hybrid',
    period: 'September 2025 – Present',
    points: [
      'Automotive HMI validation for Audi HMI and cluster systems — test strategy, planning and execution.',
      'CANoe/CAPL simulation, ODIS diagnostics, EsoTrace/Simui trace and log analysis, and defect validation.',
      'ASPICE-aligned processes, collaborating with development, requirements and QA teams.',
    ],
  },
  {
    company: 'APAGCoSyst Electronic Control Systems',
    role: 'Associate Software Engineer',
    place: 'Bengaluru, Karnataka, India · On-site',
    period: 'July 2023 – September 2025',
    points: [
      'Embedded software testing for automotive electronic control systems.',
      'System testing, black box testing, test execution and test requirements work.',
    ],
  },
  {
    company: 'Embitel Technologies',
    role: 'Trainee SW Engineer — Embedded Software',
    place: 'Bengaluru, Karnataka, India',
    period: 'June 2022 – July 2023',
    points: [
      'Trainee software engineer in embedded software, building the foundation in automotive systems and testing.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'learn-python-with-athar',
    title: 'Learn Python with AThar',
    year: '2026',
    genre: 'Python • Learning in Public',
    logline: 'A public Python learning journey — module-wise practice code from basics to OOP and beyond.',
    stack: ['Python'],
    build: [
      'Module-wise practice code covering Python basics, strings, lists, tuples, sets, dictionaries, loops, functions, OOP, file handling and more.',
      'Every doubt becomes interview-ready notes, so the same mistake never happens twice.',
    ],
    features: [
      'Module-wise practice code',
      'Basics to OOP, step by step',
      'Doubt-driven notes',
      'Interview preparation',
    ],
    metrics: [
      { value: '25+', label: 'topic modules' },
      { value: 'Daily', label: 'practice habit' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'python-simplified',
    title: 'Python Simplified',
    year: '2026',
    genre: 'Python • Notes • Hinglish',
    logline: 'Interview-ready Python doubt notes in simple Hinglish — comparison tables, code examples and interview traps.',
    stack: ['Python', 'Markdown'],
    build: [
      'Har Python doubt ka simple, interview-ready jawab: easy Hinglish notes, comparison tables, code examples aur interview traps.',
      'Topics so far include List/Tuple/Set, Python methods and shallow vs deep copy.',
    ],
    features: [
      'Hinglish explanations',
      'Comparison tables',
      'Code examples',
      'Interview traps',
    ],
    metrics: [
      { value: '3', label: 'note topics published' },
      { value: 'Hinglish', label: 'simple language' },
    ],
    github: 'https://github.com/beingatharali/python-simplified',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'python-automation',
    title: 'Python Automation',
    year: '2026',
    genre: 'Python • Automation',
    logline: 'Automation practice with Python — small scripts that remove repetitive work.',
    stack: ['Python', 'Automation'],
    build: [
      'Hands-on automation practice, connecting day-to-day testing work with Python scripting.',
      'Part of a wider interest in AI tools and automation to improve testing productivity.',
    ],
    features: [
      'Automation scripts',
      'Testing productivity',
      'AI-assisted workflows',
    ],
    metrics: [
      { value: 'Ongoing', label: 'practice project' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'audi-hmi-cluster-ivi',
    title: 'Audi HMI — Cluster & IVI Validation',
    year: '2024 – Present',
    genre: 'Automotive • HMI Validation',
    logline: 'Validation of Audi digital cockpit cluster and IVI modules — HUD, telltales, warnings, gauges and ADAS features.',
    stack: ['CANoe','CAPL','ODIS','EsoTrace','Simui','KPM'],
    build: ['Test bench setup with ODIS and CANoe to replicate real-world scenarios for cluster and HMI validation.','Defect reporting and tracking in KPM across the full defect life cycle.'],
    features: ['Instrument cluster & HMI testing','HUD, telltales, warnings, gauges','ADAS feature validation','Graphics / UI comparison'],
    metrics: [{ value: '2024 – Present', label: 'project period' }],
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'malm-calm',
    title: 'MALM / CALM — Ambient Light Module',
    year: '2023 – 2024',
    genre: 'Automotive • Lighting • Hella & Forvia',
    logline: 'Ambient light module validation for Hella and Forvia.',
    stack: ['Embedded C','Tessy','Polyspace','Jira'],
    build: ['Embedded C unit testing & static analysis — Tessy, Polyspace, Jira, Confluence, SVN.'],
    features: ['Unit testing with Tessy','Static analysis with Polyspace','Defect tracking in Jira'],
    metrics: [{ value: '2023 – 2024', label: 'project period' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'osh',
    title: 'OSH — Outside Door Handle',
    year: '2024',
    genre: 'Automotive • Body • Lucid',
    logline: 'Outside door handle module for Lucid (Novares).',
    stack: ['Embedded C','Tessy','Polyspace','Jira'],
    build: ['Embedded C unit testing & static analysis — Tessy, Polyspace, Jira, Confluence, SVN.'],
    features: ['Unit testing with Tessy','Static analysis with Polyspace','Defect tracking in Jira'],
    metrics: [{ value: '2024', label: 'project period' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'lcpi',
    title: 'LCPI — RGBW Light Project',
    year: '2024',
    genre: 'Automotive • Lighting • Ford',
    logline: 'RGBW light project for Ford Motor Company.',
    stack: ['Embedded C','Tessy','Polyspace','Jira'],
    build: ['Embedded C unit testing & static analysis — Tessy, Polyspace, Jira, Confluence, SVN.'],
    features: ['Unit testing with Tessy','Static analysis with Polyspace','Defect tracking in Jira'],
    metrics: [{ value: '2024', label: 'project period' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'blv',
    title: 'BLV — Battery Management',
    year: '2024',
    genre: 'Automotive • BMS • BMW',
    logline: 'Battery management project for BMW.',
    stack: ['Embedded C','Tessy','Polyspace','Jira'],
    build: ['Embedded C unit testing & static analysis — Tessy, Polyspace, Jira, Confluence, SVN.'],
    features: ['Unit testing with Tessy','Static analysis with Polyspace','Defect tracking in Jira'],
    metrics: [{ value: '2024', label: 'project period' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'audi-hmi',
    title: 'Audi HMI Validation',
    org: 'Embitel Technologies',
    detail: 'Software Engineer validating Audi HMI and cluster systems with CANoe/CAPL simulation and ASPICE-aligned processes.',
    laurel: 'Current Role',
  },
  {
    id: 'embedded-testing',
    title: 'Embedded Software Testing',
    org: 'Automotive Domain',
    detail: 'System testing, black box testing, log analysis and defect validation across automotive ECUs and HMI systems since 2022.',
    laurel: 'Since 2022',
  },
  {
    id: 'python-public',
    title: 'Learning Python in Public',
    org: 'GitHub',
    detail: 'Documenting the Python journey openly — module-wise practice code and interview-ready Hinglish notes.',
    laurel: 'Open Learning',
    link: 'https://github.com/beingatharali/python-simplified',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation Enthusiast',
    org: 'Quality Engineering',
    detail: 'Exploring AI tools, prompt engineering and automation to improve testing productivity.',
    laurel: 'AI & Automation',
  },
];

export type Certification = { issuer: string; name: string; link: string };

/** No certifications listed on LinkedIn yet — add them here as they are earned. */
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'hmi-validation',
    title: 'HMI Validation',
    subtitle: 'Audi HMI & cluster systems',
    skills: [
      { name: 'CANoe', mono: 'Cn', note: 'Primary' },
      { name: 'CAPL', mono: 'Cp' },
      { name: 'HMI Panels', mono: 'Hm' },
      { name: 'Cluster Analysis', mono: 'Cl' },
      { name: 'CANEasy', mono: 'Ce' },
    ],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics & Traces',
    subtitle: 'Logs, traces & defect analysis',
    skills: [
      { name: 'ODIS', mono: 'Od' },
      { name: 'EsoTrace', mono: 'Et' },
      { name: 'Simui', mono: 'Si' },
      { name: 'Logging Traces', mono: 'Lt' },
      { name: 'KPM', mono: 'Kp', note: 'Defect management' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality',
    subtitle: 'ASPICE-aligned quality engineering',
    skills: [
      { name: 'ASPICE', mono: 'As' },
      { name: 'System Testing', mono: 'St' },
      { name: 'Black Box Testing', mono: 'Bb' },
      { name: 'Test Execution', mono: 'Te' },
      { name: 'Test Requirements', mono: 'Tr' },
      { name: 'Functional Testing', mono: 'Ft' },
      { name: 'Regression Testing', mono: 'Rt' },
      { name: 'SWE.4 / SWE.6', mono: 'Sw' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Static analysis & APIs',
    skills: [
      { name: 'Postman API', mono: 'Pm' },
      { name: 'Tessy', mono: 'Ts' },
      { name: 'Polyspace', mono: 'Ps' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Jira', mono: 'Ji' },
      { name: 'Confluence', mono: 'Cf' },
      { name: 'SVN', mono: 'Sv' },
      { name: 'RTRT', mono: 'Rt' },
      { name: 'PuTTY', mono: 'Pu' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Embedded roots, Python growth',
    skills: [
      { name: 'C', mono: 'C' },
      { name: 'Embedded C', mono: 'Ec' },
      { name: 'C++', mono: 'C+', note: 'Basics' },
      { name: 'Python', mono: 'Py', note: 'Learning in public' },
    ],
  },
  {
    id: 'domain',
    title: 'Domain',
    subtitle: 'Automotive embedded systems',
    skills: [
      { name: 'Automotive', mono: 'Au' },
      { name: 'Problem Solving', mono: 'Pr' },
      { name: 'CAN / LIN / UDS', mono: 'Pr' },
      { name: 'UART / I2C', mono: 'Ui' },
      { name: 'AUTOSAR', mono: 'At', note: 'Basics' },
      { name: 'V-Model / Agile', mono: 'Vm' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'AI & Automation', mono: 'Ai' },
      { name: 'Quality Engineering', mono: 'Qe' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the experience or projects above.
 */
export const skillEvidence: Record<string, string[]> = {
  CANoe: ['Audi HMI validation at Embitel Technologies'],
  CAPL: ['CANoe simulation for Audi HMI/cluster'],
  'HMI Panels': ['Audi HMI validation at Embitel Technologies'],
  'Cluster Analysis': ['Audi cluster systems at Embitel Technologies'],
  ODIS: ['Offboard diagnostics in HMI validation'],
  EsoTrace: ['Trace and log analysis at Embitel Technologies'],
  Simui: ['Simulation work at Embitel Technologies'],
  ASPICE: ['ASPICE-aligned test processes'],
  'System Testing': ['Embedded software testing since 2022'],
  'Black Box Testing': ['APAGCoSyst Electronic Control Systems'],
  Python: ['Learn Python with AThar', 'Python Simplified notes', 'Python Automation'],
  C: ['Embedded software background'],
  'Git / GitHub': ['github.com/beingatharali'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2012 – 2016',
    synopsis: 'Bachelor of Engineering in Mechanical Engineering at Visvesvaraya Technological University.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Engineer',
        description: 'B.E. in Mechanical Engineering from Visvesvaraya Technological University — the engineering foundation.',
        tags: ['B.E.', 'Mechanical', 'VTU'],
        runtime: '2012 – 2016',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Embedded Software',
    period: '2022 – 2023',
    synopsis: 'Trainee SW Engineer in embedded software at Embitel Technologies, Bengaluru.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Trainee',
        description: 'Started in embedded software as a Trainee SW Engineer — automotive systems, testing basics and quality processes.',
        tags: ['Embedded Software', 'Automotive'],
        runtime: 'Jun 2022 – Jul 2023',
        palette: violet,
      },
    ],
  },
  {
    number: 3,
    title: 'Testing Real Systems',
    period: '2023 – 2025',
    synopsis: 'Associate Software Engineer at APAGCoSyst Electronic Control Systems, Bengaluru.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Tester',
        description: 'Embedded software testing for automotive electronic control systems — system testing, black box testing and defect validation.',
        tags: ['System Testing', 'Black Box Testing', 'ECU'],
        runtime: 'Jul 2023 – Sep 2025',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'The Audi HMI Chapter',
    period: '2025 – Present',
    synopsis: 'Software Engineer for AUDI_HMI at Embitel Technologies — HMI validation for Audi systems.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Validator',
        description: 'Validating Audi HMI and cluster systems — CANoe/CAPL simulation, ODIS, EsoTrace/Simui log analysis and ASPICE-aligned processes.',
        tags: ['Audi HMI', 'CANoe', 'CAPL', 'ASPICE'],
        runtime: 'Sep 2025 – Present',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Python Arc',
        description: 'Learning Python in public — module-wise practice code and interview-ready Hinglish notes on GitHub.',
        tags: ['Python', 'GitHub', 'Automation'],
        runtime: 'Now streaming',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'AI tools and automation to make testing faster and smarter.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Exploring AI & automation for testing productivity, and growing as a Python developer alongside quality engineering.',
        tags: ['AI & Automation', 'Python', 'Quality Engineering'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'Software Engineer', detail: 'Embitel Technologies • Audi HMI', palette: crimson },
  { label: 'Primary tool', title: 'CANoe / CAPL', detail: 'HMI simulation & validation', palette: amber },
  { label: 'Domain', title: 'Automotive HMI', detail: 'Cluster systems • ASPICE', palette: ocean },
  { label: 'Diagnostics', title: 'ODIS', detail: 'Offboard diagnostic information system', palette: violet },
  { label: 'Trace analysis', title: 'EsoTrace / Simui', detail: 'Log analysis & defect validation', palette: jade },
  { label: 'Experience', title: 'Since 2022', detail: 'Embedded software testing', palette: amber },
  { label: 'Learning in public', title: 'Python', detail: 'Module-wise practice on GitHub', palette: crimson },
  { label: 'Notes series', title: 'Python Simplified', detail: 'Hinglish interview-ready notes', palette: ocean },
  { label: 'Education', title: 'B.E. Mechanical', detail: 'Visvesvaraya Technological University', palette: jade },
  { label: 'Current focus', title: 'AI & Automation', detail: 'Testing productivity', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Now',
    title: 'Software Engineer',
    lines: ['Embitel Technologies, Bengaluru', 'Audi HMI validation · September 2025 – Present'],
    chips: ['CANoe', 'CAPL', 'ASPICE'],
  },
  {
    kicker: 'Skills',
    title: 'HMI first.',
    lines: ['CANoe, CAPL, ODIS · EsoTrace, Simui', 'System testing, black box testing · C, Python'],
    chips: ['CANoe', 'CAPL', 'ODIS', 'ASPICE', 'Python', 'C'],
  },
  {
    kicker: 'Journey',
    title: 'The Embedded Arc',
    lines: ['Trainee SW Engineer · Embitel · 2022 – 2023', 'Associate Software Engineer · APAGCoSyst · 2023 – 2025', 'Software Engineer · Embitel · 2025 – Present'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['Learn Python with AThar — module-wise practice', 'Python Simplified — Hinglish interview notes', 'Python Automation — scripts that save time'],
  },
  {
    kicker: 'Education',
    title: 'B.E. Mechanical',
    lines: ['Visvesvaraya Technological University', '2012 – 2016'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['AI & Automation · Python · Quality Engineering'],
  },
];

export type ProfileId = 'athar' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'athar',
    name: 'AThar',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Role & education', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • Python`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Highlights', meta: `${achievements.length} Moments`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
