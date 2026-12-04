/**
 * Structured portfolio data for Dhruv Kumar Singh.
 * Keeps copy, technical skills, education timeline, projects, and certifications
 * cleanly separated from presentational components.
 */

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  status: string;
  gradeLabel: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'ai-fullstack' | 'utility';
  featured: boolean;
  description: string;
  techStack: string[];
  githubUrl: string;
  image?: string;
  imageAlt?: string;
  architectureHighlights: string[];
  interactiveType: 'code-review' | 'assistant' | 'invoice' | 'spendwise' | 'tasknest';
}

export interface CredentialItem {
  index: string;
  type: 'Certification' | 'Community' | 'Competition';
  title: string;
  organization: string;
  detail: string;
}

export const PROFILE = {
  name: 'Dhruv Kumar Singh',
  title: 'AI/ML and Full Stack Developer',
  tagline: 'Building AI-powered applications with Python, JavaScript and FastAPI',
  location: 'Bangalore, Karnataka',
  email: 'dhruvsingh0721@gmail.com',
  linkedin: 'https://linkedin.com/in/dhruvkumarsingh',
  github: 'https://github.com/dhruvkumarsingh',
  resumePath: '/resume.pdf',
  heroImage: '/src/assets/images/hero_ai_workspace_1796382947283.jpg',
  heroImageAlt:
    'Minimalist software engineering workspace displaying geometric data structures and code architecture',
  aboutParagraphs: [
    'Computer Science & Engineering (AI & ML) undergraduate at REVA University, building on a strong technical foundation from a Diploma in Computer Science & Engineering. Focused on Python, JavaScript, and AI-powered application development.',
    'Experienced in building full-stack applications using React.js, Next.js, and FastAPI, designing clean RESTful APIs, and integrating NLP-driven analysis features. Seeking an AI/ML or Full Stack internship to contribute to real-world AI development workflows and production-ready systems.',
  ],
};

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'btech-reva',
    degree: 'Bachelor of Technology in Computer Science & Engineering (AI & ML)',
    institution: 'REVA University',
    location: 'Bangalore, Karnataka',
    duration: '2026 – 2029',
    status: 'Currently Pursuing',
    gradeLabel: 'Current CGPA: In Progress',
    highlights: [
      'Specializing in Artificial Intelligence, Machine Learning, and scalable full-stack software engineering.',
      'Applying Python, FastAPI, and modern React architectures to automated code analysis and workflow tools.',
    ],
  },
  {
    id: 'diploma-cse',
    degree: 'Diploma in Computer Science & Engineering',
    institution: 'Previous Degree',
    location: 'Karnataka',
    duration: 'Completed Prior to B.Tech',
    status: 'Graduated',
    gradeLabel: 'CGPA: 8.4 / 10',
    highlights: [
      'Built core engineering fundamentals across Data Structures & Algorithms, Operating Systems, Java, and relational databases.',
      'Achieved an 8.4 / 10 CGPA before transitioning into B.Tech CSE (AI & ML) at REVA University.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    summary: 'Core programming languages for backend AI logic, web systems, and object-oriented design.',
    items: ['Python', 'JavaScript', 'Java'],
  },
  {
    id: 'frameworks',
    category: 'Frameworks & Libraries',
    summary: 'Modern component interfaces paired with high-throughput Python API services and NLP pipelines.',
    items: ['React.js', 'Next.js', 'FastAPI', 'NLP libraries'],
  },
  {
    id: 'databases',
    category: 'Databases',
    summary: 'Relational schema modeling and flexible document storage for full-stack applications.',
    items: ['MySQL', 'MongoDB'],
  },
  {
    id: 'devops',
    category: 'Cloud & DevOps',
    summary: 'Version control workflows, collaborative branching, and reproducible containerized builds.',
    items: ['Git', 'GitHub', 'Docker'],
  },
  {
    id: 'concepts',
    category: 'Core Concepts',
    summary: 'Computer science fundamentals powering reliable architecture and low-latency APIs.',
    items: ['Data Structures & Algorithms', 'RESTful APIs', 'Operating Systems'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-code-review-platform',
    title: 'AI-Powered Code Review & Optimization Platform',
    category: 'ai-fullstack',
    featured: true,
    description:
      'A full-stack AI platform that analyzes and improves code quality across Java, Python, and JavaScript. Uses rule-based and NLP-driven techniques to detect code smells, bugs, and inefficiencies, with RESTful APIs for real-time analysis, a code quality scoring system, and Docker deployment.',
    techStack: ['Next.js', 'FastAPI', 'Python', 'MongoDB', 'Docker'],
    githubUrl: 'https://github.com/dhruvkumarsingh',
    image: '/src/assets/images/project_code_review_1796382947788.jpg',
    imageAlt: 'AI-Powered Code Review & Optimization Platform diff and scoring interface',
    architectureHighlights: [
      'Multi-language static + NLP inspection pipeline covering Python, Java, and JavaScript.',
      'Weighted code quality scoring model persisted in MongoDB per repository snapshot.',
      'Containerized Next.js frontend and FastAPI inference service orchestrated via Docker.',
    ],
    interactiveType: 'code-review',
  },
  {
    id: 'ai-code-review-assistant',
    title: 'AI Code Review Assistant',
    category: 'ai-fullstack',
    featured: true,
    description:
      'A full-stack app that gives automated quality improvement suggestions for source code, with a FastAPI backend and a rule-based engine that detects code smells and anti-patterns through low-latency REST APIs.',
    techStack: ['JavaScript', 'FastAPI', 'Python', 'REST APIs'],
    githubUrl: 'https://github.com/dhruvkumarsingh',
    image: '/src/assets/images/project_review_assistant_1796382947644.jpg',
    imageAlt: 'AI Code Review Assistant showing REST API latency metrics and quality diagnostics',
    architectureHighlights: [
      'Low-latency FastAPI endpoints returning structured AST and anti-pattern diagnostics.',
      'Actionable refactoring recommendations mapped line-by-line to submitted snippets.',
      'Clean JavaScript client interface built for rapid iteration during local development.',
    ],
    interactiveType: 'assistant',
  },
  {
    id: 'invoice-quotation-system',
    title: 'Invoice & Quotation Generator System',
    category: 'ai-fullstack',
    featured: true,
    description:
      'A full-stack web app to create, manage, and export invoices and quotations in real time, with RESTful APIs, billing logic, and a responsive UI.',
    techStack: ['Python', 'React.js', 'Next.js', 'MySQL', 'MongoDB', 'Git'],
    githubUrl: 'https://github.com/dhruvkumarsingh',
    image: '/src/assets/images/project_invoice_system_1796382948401.jpg',
    imageAlt: 'Invoice & Quotation Generator System displaying structured billing tables',
    architectureHighlights: [
      'Real-time line-item calculations, tax rules, and instant quotation-to-invoice conversion.',
      'Hybrid relational (MySQL) and document (MongoDB) persistence backed by Python REST APIs.',
      'Responsive Next.js and React.js document preview ready for immediate client export.',
    ],
    interactiveType: 'invoice',
  },
  {
    id: 'spendwise-expense-tracker',
    title: 'SpendWise: Expense Tracker',
    category: 'utility',
    featured: false,
    description:
      'Client-side personal expense tracker with full CRUD operations, monthly budget tracking, and category-wise spending summaries persisted in browser localStorage.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    githubUrl: 'https://github.com/dhruvkumarsingh',
    architectureHighlights: [
      'Instant add, edit, and delete transaction ledger persisted locally without backend overhead.',
      'Dynamic budget utilization bar and category breakdown recalculated on every update.',
    ],
    interactiveType: 'spendwise',
  },
  {
    id: 'tasknest-todo-list',
    title: 'TaskNest: To-Do List',
    category: 'utility',
    featured: false,
    description:
      'Clean productivity task manager supporting task creation, inline editing, completion toggles, deletion, and status filtering powered by browser localStorage.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    githubUrl: 'https://github.com/dhruvkumarsingh',
    architectureHighlights: [
      'Zero-latency task creation, inline editing, and completion state synchronization.',
      'Filter views across All, Active, and Completed tasks stored reliably in localStorage.',
    ],
    interactiveType: 'tasknest',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    index: '01',
    type: 'Certification',
    title: 'Full Stack Development',
    organization: 'JB Portals',
    detail: 'Completed hands-on training across frontend interfaces, backend APIs, and database integration.',
  },
  {
    index: '02',
    type: 'Certification',
    title: 'Testing and Automation Testing',
    organization: 'JB Portals',
    detail: 'Trained in structured software QA methodologies, test case design, and automated verification.',
  },
  {
    index: '03',
    type: 'Community',
    title: 'Technical Club — Active Member',
    organization: 'Dayananda Sagar University',
    detail: 'Collaborated with peers on coding workshops, technical discussions, and student developer initiatives.',
  },
  {
    index: '04',
    type: 'Competition',
    title: 'National-Level Online Hackathons',
    organization: 'Unstop',
    detail: 'Regular participant building rapid full-stack and AI prototypes under competitive time constraints.',
  },
];
