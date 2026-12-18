/**
 * Central portfolio data for the data analyst portfolio.
 * Every fact on the site comes from this file, so the experience remains consistent.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Rohan Suresh Gaikwad',
  displayName: 'Rohan Gaikwad',
  firstName: 'ROHAN',
  portfolioLabel: 'DATA ANALYTICS & BUSINESS INTELLIGENCE',
  introLabel: 'ROHAN SURESH GAIKWAD',
  role: 'Data Analyst | SQL | Python | Excel | Power BI',
  tagline: ['SQL', 'Python', 'Excel', 'Power BI'],
  intro:
    'I turn raw data into meaningful business insights through data cleaning, exploratory analysis, SQL queries, Python analysis, and interactive dashboards.',
  location: 'Chhatrapati Sambhaji Nagar',
  email: 'rohangaikwad2707@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/igrohan45/',
    github: 'https://github.com/Rohan0527',
    hackerrank: 'https://www.hackerrank.com/profile/rohangaikwad2707',
    leetcode: 'https://leetcode.com/u/igrohan27/',
  },
  resumePdf: '/assets/DA.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Rohan Gaikwad',
  },
  interests: ['Data Visualization', 'Business Intelligence', 'SQL Analysis', 'Data Storytelling'],
};

export const experience = [
  {
    role: 'UI/UX Designer Intern',
    company: 'Codec Technologies Pvt. Ltd.',
    period: 'September 2025 – October 2025',
    description: 'Completed a one-month AICTE & ICAC-approved internship focused on UI/UX design and created the UI for a healthcare appointment booking application with a structured, consistent booking experience.',
  },
];

export const certifications = [
  'Complete Figma Megacourse: UI/UX Design - Udemy',
  'AI Tools Workshop - be10X',
  'HTML, CSS & JavaScript Certification - Unstop',
];

export const education = [
  {
    school: 'Deogiri Institute of Engineering & Management Studies',
    place: 'Chhatrapati Sambhaji Nagar',
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    period: 'August 2023 – August 2027',
    score: 'CGPA 6.36',
  },
  {
    school: 'Dnyankunj Arts, Commerce & Science Junior College',
    place: 'Chhatrapati Sambhaji Nagar',
    degree: 'HSC (12th) — PCMB',
    period: '2022 – 2023',
    score: '74.33%',
  },
  {
    school: 'Varad Vidya Mandir & Rajhans Madhyamic Vidyalay',
    place: 'Chhatrapati Sambhaji Nagar',
    degree: 'SSC (10th)',
    period: 'June 2020 – June 2021',
    score: '91.80%',
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year?: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  projectUrl?: string;
  githubUrl?: string;
  dashboardUrl?: string;
  thumbnail?: string;
  palette: Palette;
  motif: 'commerce' | 'sales' | 'churn' | 'hr';
};

export const projects: Project[] = [
  {
    id: 'retail-sales-performance',
    title: 'Retail Sales & Performance Analysis | Sales Analytics Dashboard',
    genre: 'RETAIL SALES • MICROSOFT EXCEL • SQL • POWER BI',
    logline: 'Analyzed retail sales data to evaluate revenue trends, product performance, customer purchasing patterns, and monthly sales growth. Cleaned and transformed raw datasets, performed SQL queries, and calculated KPIs to identify business trends in an interactive Power BI dashboard.',
    stack: ['Microsoft Excel', 'SQL', 'Power BI'],
    build: ['Cleaned and transformed raw datasets', 'Performed SQL queries for sales analysis', 'Calculated KPIs for business trends', 'Built an interactive sales dashboard'],
    metrics: [],
    features: ['Revenue trends', 'Product performance', 'Customer purchasing patterns', 'Monthly sales growth', 'Regional and category-wise sales insights'],
    palette: { from: '#071727', via: '#155A7A', to: '#090909', accent: '#35C4F0' },
    motif: 'commerce',
  },
  {
    id: 'personal-finance-expense',
    title: 'Personal Finance & Expense Analysis | Financial Analytics Dashboard',
    genre: 'FINANCIAL ANALYSIS • MICROSOFT EXCEL • SQL • POWER BI',
    logline: 'Analyzed personal financial transactions to track monthly expenses, recurring payments, spending patterns, and budget allocation. Categorized transaction data and built an interactive dashboard for monthly expenses, category-wise spending, and financial summaries.',
    stack: ['Microsoft Excel', 'SQL', 'Power BI'],
    build: ['Categorized financial transaction data', 'Analyzed spending patterns and recurring payments', 'Monitored budget utilization', 'Built an interactive financial dashboard'],
    metrics: [],
    features: ['Monthly expenses', 'Recurring payments', 'Spending patterns', 'Budget allocation', 'Category-wise financial summaries'],
    palette: { from: '#071B25', via: '#0B6685', to: '#090909', accent: '#20D4C9' },
    motif: 'sales',
  },
  {
    id: 'healthcare-operations',
    title: 'Healthcare Appointment & Operations Analysis | Healthcare Analytics Dashboard',
    genre: 'HEALTHCARE ANALYSIS • PYTHON • SQL • POWER BI',
    logline: 'Analyzed healthcare appointment data to examine booking trends, patient appointment patterns, and department-wise demand. Used Python and SQL to clean datasets and identify cancellations, peak periods, and operational trends in an interactive Power BI dashboard.',
    stack: ['Python', 'Pandas', 'SQL', 'Power BI'],
    build: ['Cleaned and processed appointment datasets', 'Used Python and SQL for operational analysis', 'Analyzed cancellations and peak booking periods', 'Built an interactive healthcare dashboard'],
    metrics: [],
    features: ['Booking trends', 'Patient appointment patterns', 'Department-wise demand', 'Appointment cancellations', 'Peak booking periods'],
    palette: { from: '#081F20', via: '#147268', to: '#090909', accent: '#38D3AE' },
    motif: 'hr',
  },
];

export const projectHighlights = projects;

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Query Languages',
    subtitle: 'Analysis and database work',
    skills: [{ name: 'Python', mono: 'Py' }, { name: 'SQL', mono: 'SQ' }, { name: 'Java', mono: 'Ja' }],
  },
  {
    id: 'libraries',
    title: 'Python Libraries',
    subtitle: 'Cleaning and visualization',
    skills: [{ name: 'Pandas', mono: 'Pd' }, { name: 'NumPy', mono: 'Np' }, { name: 'Matplotlib', mono: 'Mp' }, { name: 'Seaborn', mono: 'Sb' }],
  },
  {
    id: 'analysis',
    title: 'Data Analytics',
    subtitle: 'From raw data to insights',
    skills: [{ name: 'Data Cleaning', mono: 'DC' }, { name: 'Exploratory Data Analysis', mono: 'EDA' }, { name: 'Data Analysis', mono: 'DA' }, { name: 'Data Interpretation', mono: 'DI' }, { name: 'Statistical Analysis', mono: 'SA' }, { name: 'KPI Analysis', mono: 'KP' }],
  },
  {
    id: 'bi',
    title: 'Visualization & BI',
    subtitle: 'Dashboards and reporting',
    skills: [{ name: 'Microsoft Excel', mono: 'Ex' }, { name: 'Power BI', mono: 'BI' }, { name: 'Data Visualization', mono: 'Viz' }, { name: 'Dashboard Development', mono: 'DD' }, { name: 'Reporting', mono: 'Rp' }],
  },
  {
    id: 'database',
    title: 'Databases',
    subtitle: 'Structured and document data',
    skills: [{ name: 'MySQL', mono: 'My' }, { name: 'MongoDB', mono: 'Mg' }],
  },
  {
    id: 'ai-tools',
    title: 'AI-Assisted Analysis',
    subtitle: 'Supported analytical workflows',
    skills: [{ name: 'ChatGPT', mono: 'CG' }, { name: 'Google Gemini', mono: 'GM' }, { name: 'Claude', mono: 'Cl' }, { name: 'Claude Code', mono: 'CC' }, { name: 'Cursor', mono: 'Cu' }, { name: 'Codex', mono: 'Co' }, { name: 'Antigravity', mono: 'Ag' }],
  },
  {
    id: 'professional',
    title: 'Tools & Platforms',
    subtitle: 'Development and collaboration',
    skills: [{ name: 'Jupyter Notebook', mono: 'Jn' }, { name: 'Google Colab', mono: 'Gc' }, { name: 'VS Code', mono: 'VS' }, { name: 'Git', mono: 'Gt' }, { name: 'GitHub', mono: 'GH' }],
  },
];

/**
 * Cross-references shown when a skill card is hovered/tapped.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Data analysis', 'EDA workflows'],
  SQL: ['Querying', 'Data aggregation'],
  Pandas: ['Cleaning', 'Data transformation'],
  NumPy: ['Numerical analysis', 'Array operations'],
  Matplotlib: ['Analytical charts', 'Trend plots'],
  Seaborn: ['Statistical visualization', 'Distribution analysis'],
  'Microsoft Excel': ['Reporting', 'Data preparation'],
  'Pivot Tables': ['Summarizing data', 'Business reporting'],
  'XLOOKUP / VLOOKUP': ['Data lookup', 'Table analysis'],
  'Power Query': ['Data extraction', 'Transformation workflows'],
  'Data Cleaning': ['Missing values', 'Consistent datasets'],
  'Data Validation': ['Accuracy checks', 'Constraint verification'],
  'Microsoft Power BI': ['Dashboard development', 'Data modeling'],

  'Data Modeling': ['Relationships', 'Analytical tables'],
  'Interactive Dashboards': ['Slicers', 'Drill-down views'],
  'KPI Reporting': ['Business metrics', 'Performance monitoring'],
  MySQL: ['Relational querying', 'Reporting'],
  PostgreSQL: ['Advanced SQL', 'Analytical queries'],
  Joins: ['Combining tables', 'Relationship analysis'],
  Subqueries: ['Filtered analysis', 'Nested logic'],
  CTEs: ['Readable queries', 'Layered analysis'],
  'Window Functions': ['Ranking', 'Running totals'],
  'Aggregate Functions': ['Summaries', 'Grouped metrics'],
  'Exploratory Data Analysis': ['Distributions', 'Pattern discovery'],
  'Data Transformation': ['Reshaping', 'Feature preparation'],
  'Statistical Analysis': ['Summary statistics', 'Outlier checks'],
  'Data Visualization': ['Charts', 'Insight communication'],
  'Trend Analysis': ['Time-series patterns', 'Period comparison'],
  'Business Reporting': ['Decision support', 'Clear summaries'],
  'Problem Solving': ['Business questions', 'Analytical framing'],
  'Data Storytelling': ['Context', 'Actionable insights'],
  Git: ['Version control', 'Project history'],
  GitHub: ['Code sharing', 'Project documentation'],
  'Jupyter Notebook': ['Reproducible analysis', 'EDA workflow'],
  'Google Sheets': ['Spreadsheet analysis', 'Collaborative reporting'],
  Communication: ['Technical summaries', 'Stakeholder-ready findings'],
  'Critical Thinking': ['Evidence review', 'Assumption checks'],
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

const orange: Palette = { from: '#24140c', via: '#6b3517', to: '#090909', accent: '#FF8733' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#FFB36B' };
const copper: Palette = { from: '#20120b', via: '#68402b', to: '#090909', accent: '#FF9D52' };
const umber: Palette = { from: '#1c140f', via: '#5a3520', to: '#090909', accent: '#C95D1B' };
const bronze: Palette = { from: '#17110c', via: '#4d351f', to: '#090909', accent: '#FFB36B' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Analytical Foundation',
    period: 'Learning the data workflow',
    synopsis: 'Building fundamentals in Excel, SQL, Python, statistics, and structured problem solving.',
    episodes: [{ code: '01', title: 'Data Fundamentals', description: 'Practicing data cleaning, validation, summaries, and clear business questions before analysis.', tags: ['Excel', 'SQL'], runtime: 'Learning phase', palette: amber }],
  },
  {
    number: 2,
    title: 'Data Exploration',
    period: 'Finding patterns',
    synopsis: 'Using Python libraries and SQL to explore datasets and identify meaningful trends.',
    episodes: [{ code: '01', title: 'Exploratory Analysis', description: 'Applying Pandas and SQL workflows to inspect distributions, outliers, relationships, and missing values.', tags: ['Pandas', 'EDA'], runtime: 'Discovery', palette: copper }, { code: '02', title: 'Visual Analysis', description: 'Using charts and comparisons to communicate patterns and support analytical questions.', tags: ['Seaborn', 'Matplotlib'], runtime: 'Insight', palette: orange }],
  },
  {
    number: 3,
    title: 'Business Intelligence',
    period: 'From rows to dashboards',
    synopsis: 'Building interactive reports that monitor KPIs and support practical decisions.',
    episodes: [{ code: '01', title: 'Power BI Modeling', description: 'Designing analytical relationships, measures, and report views for consistent KPI reporting.', tags: ['Power BI', 'Data Modeling'], runtime: 'BI workflow', palette: umber }, { code: '02', title: 'Dashboard Design', description: 'Organizing metrics and filters into focused dashboards that are easy to scan and explore.', tags: ['KPIs', 'Dashboards'], runtime: 'Reporting', palette: bronze }],
  },
  {
    number: 4,
    title: 'Practical Projects',
    period: 'Applying analysis end to end',
    synopsis: 'Planning project narratives from business problem through cleaning, analysis, visualization, and recommendations.',
    episodes: [{ code: '01', title: 'Analytics Portfolio', description: 'Developing retail sales, personal finance, and healthcare operations projects that demonstrate the full data analysis workflow.', tags: ['Python', 'SQL', 'Power BI'], runtime: 'In progress', palette: orange }],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Core language', title: 'SQL', detail: 'Joins, CTEs, and analytical queries', palette: amber },
  { label: 'Python workflow', title: 'Pandas', detail: 'Cleaning and transforming datasets', palette: orange },
  { label: 'Visualization', title: 'Power BI', detail: 'Interactive KPI dashboards', palette: umber },
  { label: 'Spreadsheets', title: 'Excel', detail: 'Pivot tables and reporting', palette: copper },
  { label: 'Data prep', title: 'Data Cleaning', detail: 'Consistent, analysis-ready data', palette: bronze },
  { label: 'Exploration', title: 'EDA', detail: 'Patterns and distributions', palette: amber },
  { label: 'Statistical view', title: 'NumPy', detail: 'Numerical analysis and summaries', palette: orange },
  { label: 'Reporting', title: 'Reporting', detail: 'Clear, decision-ready summaries', palette: umber },
  { label: 'Communication', title: 'Data Storytelling', detail: 'Insights with business context', palette: bronze },
  { label: 'Current focus', title: 'Portfolio Projects', detail: 'End-to-end analytical case studies', palette: copper },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'Approach', title: 'Start with a business question', lines: ['Frame the decision, define the metrics, and understand what data is required.', 'A clear question makes analysis more focused and useful.'], chips: ['Problem Framing', 'Requirements'] },
  { kicker: 'Data preparation', title: 'Clean before analysis', lines: ['Prepare and validate source data for consistent, reliable exploration.', 'Document transformations so the analytical workflow remains reproducible.'], chips: ['SQL', 'Python', 'Cleaning'] },
  { kicker: 'Exploration', title: 'Find patterns in the data', lines: ['Use summaries, distributions, comparisons, and trends to uncover meaningful signals.', 'Statistical and visual checks help separate useful patterns from noise.'], chips: ['EDA', 'Visualization'] },
  { kicker: 'Reporting', title: 'Build decision-ready views', lines: ['Create dashboards and reports around relevant KPIs and practical filters.', 'Keep metrics consistent and results easy to scan.'], chips: ['Power BI', 'Excel', 'Reporting'] },
  { kicker: 'Communication', title: 'Translate findings into actions', lines: ['Explain what changed, why it matters, and what a stakeholder can do next.', 'Strong data storytelling connects evidence to business context.'], chips: ['Insights', 'Recommendations'] },
  { kicker: 'Current focus', title: 'Growing as a data analyst', lines: ['Developing an end-to-end portfolio across SQL, Python, Excel, and Power BI.', 'Documenting retail sales, personal finance, and healthcare operations analysis.'], chips: ['Portfolio', 'Business Intelligence'] },
];

export type ProfileId = 'main' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'main',
    name: 'Rohan Gaikwad',
    blurb: 'The Data Analyst',
    color: '#35C4F0',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, skills & projects first',
    color: '#20D4C9',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Analyst',
    blurb: 'Projects, queries & analysis first',
    color: '#6F9EFF',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'BI Viewer',
    blurb: 'Dashboards and insights first',
    color: '#38D3AE',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'Data analysis and business intelligence', palette: copper },
  journey: { nav: 'Learning', card: 'My Learning Journey', meta: `${seasons.length} analytics stages`, palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} planned data projects`, palette: orange },
  picks: { nav: 'Analyst Focus', card: 'Analyst Focus', meta: 'Selected analytical skills and tools', palette: bronze },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} skill categories`, palette: umber },
  moments: { nav: 'Projects', card: 'Project Highlights', meta: `${projectHighlights.length} planned portfolio projects`, palette: orange },
  story: { nav: 'Resume', card: 'Professional Profile', meta: 'Resume • View & download', palette: copper },
};
