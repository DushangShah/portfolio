import type {
  NavItem,
  HeroStat,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  EducationItem,
  ContactLink,
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const HERO_STATS: HeroStat[] = [
  { target: 3, suffix: '+', label: 'Years Experience' },
  { target: 10, suffix: 'M+', label: 'Records Processed on AWS' },
  { target: 35, suffix: '%', label: 'Pipeline Reliability Improvement' },
];

export const HERO_ROLES: string[] = [
  'Data Engineer',
  'Data Analyst',
  'ML Enthusiast',
];

export const HERO_LOCATION = 'Boston, MA, USA';
export const HERO_INITIALS = 'DS';
export const RESUME_URL = '/resume.pdf'; // drop your resume PDF in /public/resume.pdf

export interface SocialIconLink {
  id: string;
  icon: string; // font-awesome class
  href: string;
  label: string;
}

export const SOCIAL_ICON_LINKS: SocialIconLink[] = [
  { id: 'github', icon: 'fab fa-github', href: 'https://github.com/DushangShah', label: 'GitHub' },
  { id: 'linkedin', icon: 'fab fa-linkedin', href: 'https://www.linkedin.com/in/dushang-shah', label: 'LinkedIn' },
  { id: 'email', icon: 'fas fa-envelope', href: 'mailto:shah.dus@northeastern.edu', label: 'Email' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'imex-cargo',
    role: 'Data Analyst and Web Development Co-op',
    company: 'ImEx Cargo LLC',
    location: 'Boston, MA (Remote)',
    dateRange: 'Apr 2026 — Jun 2026',
    bullets: [
      'Built a Zoho-based logistics application with 4 linked forms and 3 automated workflows to streamline data entry and reporting',
    ],
    tags: ['Zoho Creator', 'Automation', 'Logistics Data'],
  },
  {
    id: 'realm-music-group',
    role: 'Data Analyst and Web Development Co-op',
    company: 'Realm Music Group',
    location: 'Boston, MA',
    dateRange: 'Jan 2026 — Mar 2026',
    bullets: [
      'Delivered web and reporting solutions on weekly release cycles by translating business requirements from Product and Marketing stakeholders into functional technical specifications',
      'Cut manual pricing errors by 30% by designing and launching a custom License Calculator web tool that automated pricing logic for licensing quotes',
      'Reduced licensing and fan-club signup processing time by 40% by configuring Zoho Creator forms and automation scripts that eliminated manual data entry',
    ],
    tags: ['Zoho Creator', 'JavaScript', 'REST APIs', 'Automation'],
  },
  {
    id: 'techie-brothers-engineer',
    role: 'Data Engineer',
    company: 'Techie Brothers',
    location: 'Vadodara, India',
    dateRange: 'Sep 2021 — Apr 2024',
    bullets: [
      'Accelerated stakeholder decision-making speed by 80% by designing dimensional data models and building Power BI and Tableau dashboards that surfaced trends in core KPIs for cross-functional teams',
      'Reduced recurring report turnaround time by 50% by writing complex SQL queries and applying statistical analysis to large relational datasets, delivering insights for finance and operations stakeholders',
      'Reduced manual data processing time by 35% by designing and owning automated ETL pipelines in Python and SQL, integrating data from multiple systems for consistency and integrity',
      'Strengthened pipeline reliability and meaningfully cut deployment issues by building automated test coverage and CI/CD workflows for production data pipelines',
      'Lowered data errors by 12% by implementing data quality checks, validation rules, and governance documentation to keep downstream data trustworthy and compliant',
      'Broadened available data sources for client-facing analytics by integrating multiple third-party REST APIs into internal reporting workflows, partnering cross-functionally to define data needs',
    ],
    tags: ['Python', 'SQL', 'ETL', 'CI/CD', 'Power BI', 'Tableau', 'REST APIs'],
  },
  {
    id: 'techie-brothers-analyst',
    role: 'Data Analyst Intern',
    company: 'Techie Brothers',
    location: 'Vadodara, India',
    dateRange: 'Mar 2021 — Sep 2021',
    bullets: [
      'Accelerated stakeholder decision cycles by 30% by developing self-service Tableau dashboards for daily KPI tracking, giving business teams direct access to performance metrics',
      'Strengthened monthly financial and operational reporting accuracy by building SQL and Python ETL pipelines with automated data profiling and anomaly detection',
    ],
    tags: ['SQL', 'Python', 'Tableau', 'ETL'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pipeline-observability-copilot',
    number: '01',
    featured: true,
    category: 'Data Engineering',
    title: 'Pipeline Observability Copilot',
    description:
      'A streaming data pipeline built on **Redpanda, Postgres, dbt, and Airflow**, with automated anomaly detection and a natural-language query interface (powered by the Gemini API) for asking questions about pipeline health in plain English.',
    tech: ['Redpanda', 'Postgres', 'dbt', 'Airflow', 'Gemini API'],
    codeUrl: 'https://github.com/DushangShah/pipeline-observability-copilot',
  },
  {
    id: 'fraud-detection-pipeline',
    number: '02',
    category: 'Data Engineering',
    title: 'Real-Time Fraud Detection Pipeline',
    description:
      'Built a real-time data pipeline using PySpark, Kafka, and Airflow to process streaming data and flag anomalies with **sub-second latency**. Implemented automated data quality checks with Great Expectations across ingestion stages to ensure clean, validated data for downstream models.',
    tech: ['PySpark', 'Kafka', 'Airflow', 'Great Expectations'],
    codeUrl: 'https://github.com/DushangShah',
  },
  {
    id: 'bank-marketing-analytics',
    number: '03',
    category: 'Machine Learning & Analytics',
    title: 'Bank Marketing Predictive Analytics',
    description:
      'Built a predictive analytics pipeline analyzing 45,000+ records using Python and scikit-learn, achieving **92.3% ROC-AUC** to identify high-conversion customer segments. Applied K-means clustering and correlation analysis for segmentation, then built Tableau dashboards to communicate findings to non-technical stakeholders.',
    tech: ['Python', 'scikit-learn', 'Tableau', 'SQL'],
    codeUrl: 'https://github.com/DushangShah',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    id: 'cloud-data-stack',
    icon: 'fa-cloud',
    title: 'Cloud & Data Stack',
    tags: ['Snowflake', 'AWS S3', 'AWS Redshift', 'AWS Lambda', 'AWS SageMaker', 'dbt'],
  },
  {
    id: 'languages-databases',
    icon: 'fa-code',
    title: 'Languages & Databases',
    tags: ['Python (pandas, SQLAlchemy)', 'SQL', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'pipelines-governance',
    icon: 'fa-cogs',
    title: 'Data Pipelines & Governance',
    tags: ['ETL/ELT', 'Dimensional Modeling', 'Data Quality Validation', 'Apache Airflow', 'PySpark', 'Kafka'],
  },
  {
    id: 'bi-reporting',
    icon: 'fa-chart-bar',
    title: 'BI & Reporting',
    tags: ['Tableau', 'Power BI', 'Excel'],
  },
  {
    id: 'engineering-practices',
    icon: 'fa-wrench',
    title: 'Engineering Practices',
    tags: ['CI/CD', 'Automated Testing', 'Documentation', 'REST API Integration'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'northeastern',
    degree: 'Master of Science in Informatics',
    school: 'Northeastern University',
    location: 'Boston, MA',
    dateRange: 'Sep 2024 — Dec 2026',
    gpa: 'GPA: 3.9 / 4.0',
    courses: ['Data Analytics', 'Cloud Computing', 'Data Mining Application', 'Big Data Architecture'],
  },
  {
    id: 'aiet',
    degree: "Bachelor's in Computer Science",
    school: 'AIET University',
    location: 'Jaipur, India',
    dateRange: 'Sep 2015 — May 2019',
    gpa: '',
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  { id: 'email', icon: 'fas fa-envelope', label: 'shah.dus@northeastern.edu', href: 'mailto:shah.dus@northeastern.edu' },
  { id: 'phone', icon: 'fas fa-phone', label: '857-421-9890', href: 'tel:+18574219890' },
  { id: 'linkedin', icon: 'fab fa-linkedin', label: 'linkedin.com/in/dushang-shah', href: 'https://www.linkedin.com/in/dushang-shah' },
  { id: 'github', icon: 'fab fa-github', label: 'github.com/dushang-shah', href: 'https://github.com/DushangShah' },
];