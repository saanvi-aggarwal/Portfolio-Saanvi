export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  displayRole: string;
  roleWordAccent: string;
  homeQuote: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  timeZone: string;
  resumeSummary: string;
  shortBio: string;
  github: string;
  linkedin: string;
  leetcode: string;
  resumePath: string;
  currentStatus: string;
  studentId: string;
  department: string;
  validTill: string;
  institution: string;
  cgpa: string;
  interpersonalSkills: string[];
  interests: string[];
}

export interface NavItem {
  id: string;
  label: string;
  index: string;
  href: string;
}

export interface SkillItem {
  atomicNumber: number;
  symbol: string;
  name: string;
  family: 'Languages' | 'Concepts' | 'Databases' | 'Cloud' | 'Tools' | 'Interpersonal';
  isBrand: boolean;
  logoKey?: string;
  description: string;
  projects: string[];
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  repoName: string;
  mockupType: 'email-classifier' | 'medtrack' | 'alloy-marketplace';
}

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  code: string;
  issuer: string;
  year: string;
  description: string;
  imageUrl?: string;
  pdfUrl?: string;
  verificationCode?: string;
  verificationUrl?: string;
  issueDate?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  gradeType: 'CGPA' | 'Percentage';
  details: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  place: string;
  detail: string;
  category: 'education' | 'achievement' | 'next';
  highlight?: boolean;
}

export interface AchievementItem {
  id: string;
  index: string;
  metric?: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  platform: string;
  logoKey: string;
  brandColor: string;
  detail: string;
  badges?: string[];
  images?: string[];
  imageCaptions?: string[];
  imageType?: 'certificate' | 'photo';
  imageTypes?: ('certificate' | 'photo')[];
}

export const PROFILE: Profile = {
  name: 'Saanvi Aggarwal',
  firstName: 'Saanvi',
  lastName: 'Aggarwal',
  initials: 'SA',
  role: 'Computer Science & Engineering (AI) Student',
  displayRole:
    'Computer Science and Engineering (AI) undergraduate interested in Artificial Intelligence, Web Development and practical software solutions.',
  roleWordAccent: 'student',
  homeQuote: 'Building with curiosity, solving with logic, growing with every challenge.',
  email: 'saanviaggarwal62@gmail.com',
  phone: '+91 8679400062',
  phoneHref: 'tel:+918679400062',
  location: 'Chandigarh, India',
  timeZone: 'Asia/Kolkata',
  resumeSummary:
    'Computer Science and Engineering (AI) undergraduate at Chandigarh University with a foundation in Python, Java, SQL, Machine Learning and Data Analysis. Interested in Artificial Intelligence, Web Development and building practical software solutions, with experience in academic projects, AI-assisted development and competitive hackathons.',
  shortBio:
    'Interested in Artificial Intelligence, Web Development and building practical software solutions, with experience in academic projects, AI-assisted development and competitive hackathons.',
  github: 'https://github.com/saanvi-aggarwal',
  linkedin: 'https://www.linkedin.com/in/saanvi-aggarwal019/',
  leetcode: 'https://leetcode.com/u/Saanvi-Aggarwal/',
  resumePath: '/Saanvi_Aggarwal_Resume.pdf',
  currentStatus: 'B.E. CSE (AI) · Chandigarh University · CGPA 9.37',
  studentId: '25BAI10045',
  department: 'Computer Science & Engineering (AI)',
  validTill: '2029',
  institution: 'Chandigarh University, Mohali, Punjab',
  cgpa: '9.37',
  interpersonalSkills: [
    'Leadership',
    'Critical Thinking',
    'Quick Learner',
    'Goal-Oriented',
    'Collaboration',
    'Adaptability',
  ],
  interests: ['Writing', 'Dancing', 'Travelling'],
};

export const NAV: NavItem[] = [
  { id: 'home', label: 'Home', index: '00', href: '/' },
  { id: 'about', label: 'About', index: '01', href: '/about' },
  { id: 'skills', label: 'Skills', index: '02', href: '/skills' },
  { id: 'work', label: 'Work', index: '03', href: '/work' },
  { id: 'education', label: 'Education', index: '04', href: '/education' },
  { id: 'achievements', label: 'Achievements', index: '05', href: '/achievements' },
  { id: 'contact', label: 'Contact', index: '06', href: '/contact' },
];

export function getNextRoute(pathname: string): { label: string; href: string } {
  const currentIndex = NAV.findIndex((item) => item.href === pathname);
  if (currentIndex === -1 || currentIndex === NAV.length - 1) {
    return { label: NAV[1].label, href: NAV[1].href };
  }
  const nextItem = NAV[currentIndex + 1];
  return { label: nextItem.label, href: nextItem.href };
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Programming & Markup Languages',
    skills: ['C', 'C++', 'Python', 'Java', 'SQL', 'HTML'],
  },
  {
    name: 'Core Concepts',
    skills: [
      'Data Structures and Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Database Management Systems (DBMS)',
      'Operating Systems',
    ],
  },
  {
    name: 'AI & Data Analysis',
    skills: [
      'Machine Learning',
      'Natural Language Processing (NLP)',
      'Exploratory Data Analysis (EDA)',
      'Data Preprocessing',
      'Data Visualization',
    ],
  },
  {
    name: 'Libraries & Frameworks',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Streamlit'],
  },
  {
    name: 'Tools & Platforms',
    skills: ['MariaDB', 'MySQL', 'Microsoft Azure', 'Git', 'GitHub', 'Jupyter Notebook', 'n8n'],
  },
];

export const SKILLS: SkillItem[] = [
  {
    atomicNumber: 1,
    symbol: 'Py',
    name: 'Python',
    family: 'Languages',
    isBrand: true,
    logoKey: 'python',
    description:
      'Applied across Machine Learning, NLP, and Data Analysis pipelines using NumPy, Pandas, Scikit-learn, and Streamlit.',
    projects: ['AI Email Priority Classifier', 'Data Analysis & EDA'],
  },
  {
    atomicNumber: 2,
    symbol: 'Ja',
    name: 'Java',
    family: 'Languages',
    isBrand: true,
    logoKey: 'java',
    description:
      'Object-oriented desktop engineering with Java Swing and JDBC for inventory, batch, and expiry monitoring.',
    projects: ['MedTrack – Medicine Expiry & Stock Monitoring'],
  },
  {
    atomicNumber: 3,
    symbol: 'Cp',
    name: 'C++',
    family: 'Languages',
    isBrand: true,
    logoKey: 'cpp',
    description:
      'Used for algorithmic problem solving, STL-powered data structures, and competitive programming.',
    projects: ['200+ LeetCode Solutions', 'Data Structures & Algorithms'],
  },
  {
    atomicNumber: 4,
    symbol: 'C',
    name: 'C',
    family: 'Languages',
    isBrand: true,
    logoKey: 'c',
    description:
      'Foundational systems programming covering memory structures, pointers, arrays, structs, and file handling.',
    projects: ['Core Programming Foundations'],
  },
  {
    atomicNumber: 5,
    symbol: 'Sq',
    name: 'SQL',
    family: 'Languages',
    isBrand: true,
    logoKey: 'sql',
    description:
      'Relational query language used for schema design, transactional querying, and inventory persistence.',
    projects: ['MedTrack', 'Database Management Systems'],
  },
  {
    atomicNumber: 6,
    symbol: 'Ht',
    name: 'HTML',
    family: 'Languages',
    isBrand: false,
    logoKey: 'oop',
    description:
      'Semantic web markup for structuring interfaces, prototypes, and interactive web applications.',
    projects: ['ALLOY – AI Creator Marketplace', 'Web Prototyping'],
  },
  {
    atomicNumber: 7,
    symbol: 'Ds',
    name: 'Data Structures & Algorithms',
    family: 'Concepts',
    isBrand: false,
    logoKey: 'dsa',
    description:
      'Strong algorithmic problem-solving across arrays, trees, graphs, stacks, queues, and dynamic programming.',
    projects: ['200+ LeetCode Solutions', 'MedTrack (FEFO Allocation)'],
  },
  {
    atomicNumber: 8,
    symbol: 'Oo',
    name: 'Object-Oriented Programming',
    family: 'Concepts',
    isBrand: false,
    logoKey: 'oop',
    description:
      'Modular software architecture applying encapsulation, inheritance, polymorphism, and abstraction.',
    projects: ['MedTrack', 'AI Email Priority Classifier'],
  },
  {
    atomicNumber: 9,
    symbol: 'Db',
    name: 'Database Management Systems',
    family: 'Concepts',
    isBrand: false,
    logoKey: 'dbms',
    description:
      'Relational schemas, normalization, ACID transactions, batch tracking, and query optimization.',
    projects: ['MedTrack', 'Azure DP-900'],
  },
  {
    atomicNumber: 10,
    symbol: 'Ml',
    name: 'Machine Learning',
    family: 'Concepts',
    isBrand: false,
    logoKey: 'ml',
    description:
      'Supervised classification, Logistic Regression, model evaluation, and Scikit-learn pipelines.',
    projects: ['AI Email Priority Classifier', 'Azure AI-900'],
  },
  {
    atomicNumber: 11,
    symbol: 'Nl',
    name: 'Natural Language Processing',
    family: 'Concepts',
    isBrand: false,
    logoKey: 'nlp',
    description:
      'Text preprocessing, tokenization, TF-IDF vectorization, and automated priority classification.',
    projects: ['AI Email Priority Classifier'],
  },
  {
    atomicNumber: 12,
    symbol: 'Ed',
    name: 'Data Analysis & EDA',
    family: 'Concepts',
    isBrand: false,
    logoKey: 'ml',
    description:
      'Exploratory Data Analysis, data preprocessing, and visualization with NumPy, Pandas, and Matplotlib.',
    projects: ['AI Email Priority Classifier', 'Jupyter Notebook Workflows'],
  },
  {
    atomicNumber: 13,
    symbol: 'Sk',
    name: 'Scikit-learn & Streamlit',
    family: 'Tools',
    isBrand: false,
    logoKey: 'ml',
    description:
      'Building end-to-end ML models with TF-IDF and Logistic Regression and shipping interactive Streamlit UIs.',
    projects: ['AI Email Priority Classifier'],
  },
  {
    atomicNumber: 14,
    symbol: 'Np',
    name: 'NumPy, Pandas & Matplotlib',
    family: 'Tools',
    isBrand: false,
    logoKey: 'ml',
    description:
      'Numerical computation, tabular data manipulation, cleaning, and statistical visualization.',
    projects: ['AI Email Priority Classifier', 'Exploratory Data Analysis'],
  },
  {
    atomicNumber: 15,
    symbol: 'Md',
    name: 'MariaDB',
    family: 'Databases',
    isBrand: false,
    logoKey: 'dbms',
    description:
      'Relational database engine powering batch management, expiry monitoring, and purchase/sale tracking via JDBC.',
    projects: ['MedTrack – Medicine Expiry & Stock Monitoring'],
  },
  {
    atomicNumber: 16,
    symbol: 'My',
    name: 'MySQL',
    family: 'Databases',
    isBrand: true,
    logoKey: 'mysql',
    description:
      'Open-source relational database management system for structured querying and schema modeling.',
    projects: ['Database Management Systems'],
  },
  {
    atomicNumber: 17,
    symbol: 'Az',
    name: 'Microsoft Azure',
    family: 'Cloud',
    isBrand: true,
    logoKey: 'azure',
    description:
      'Triple-certified across Azure Fundamentals (AZ-900), Azure AI Fundamentals (AI-900), and Azure Data Fundamentals (DP-900).',
    projects: ['AZ-900', 'AI-900', 'DP-900'],
  },
  {
    atomicNumber: 18,
    symbol: 'Gt',
    name: 'Git',
    family: 'Tools',
    isBrand: true,
    logoKey: 'git',
    description:
      'Distributed version control for atomic commits, branching, and collaborative development.',
    projects: ['AI Email Priority Classifier', 'MedTrack', 'ALLOY'],
  },
  {
    atomicNumber: 19,
    symbol: 'Gh',
    name: 'GitHub',
    family: 'Tools',
    isBrand: true,
    logoKey: 'github',
    description:
      'Repository hosting, team collaboration, and versioned project delivery.',
    projects: ['AI Email Priority Classifier', 'MedTrack', 'ALLOY'],
  },
  {
    atomicNumber: 20,
    symbol: 'Jn',
    name: 'Jupyter Notebook',
    family: 'Tools',
    isBrand: false,
    logoKey: 'nlp',
    description:
      'Interactive notebook environment for exploratory data analysis, preprocessing, and model experimentation.',
    projects: ['AI Email Priority Classifier', 'EDA & Prototyping'],
  },
  {
    atomicNumber: 21,
    symbol: 'N8',
    name: 'n8n & Automation',
    family: 'Tools',
    isBrand: false,
    logoKey: 'automation',
    description:
      'Workflow automation and AI-assisted prototyping to connect APIs and streamline operational pipelines.',
    projects: ['ALLOY – AI Creator Marketplace', 'Workflow Automation'],
  },
  {
    atomicNumber: 22,
    symbol: 'Ld',
    name: 'Leadership',
    family: 'Interpersonal',
    isBrand: false,
    logoKey: 'leadership',
    description:
      'Leading hackathon teams and coordinating product ideation, execution, and final pitches.',
    projects: ['HacXLerate 2026 (Team PILRS)', 'Bharat Buildathon', 'byteBuilt 1.0'],
  },
  {
    atomicNumber: 23,
    symbol: 'Ct',
    name: 'Critical Thinking',
    family: 'Interpersonal',
    isBrand: false,
    logoKey: 'critical-thinking',
    description:
      'Evaluating algorithmic trade-offs, edge cases, and practical system constraints under deadlines.',
    projects: ['200+ LeetCode Solutions', 'MedTrack (FEFO Logic)'],
  },
  {
    atomicNumber: 24,
    symbol: 'Cb',
    name: 'Collaboration',
    family: 'Interpersonal',
    isBrand: false,
    logoKey: 'collaboration',
    description:
      'Cross-functional teamwork on product ideation, rapid prototyping, and competitive hackathons.',
    projects: ['ALLOY (Team PILRS)', 'HacXLerate 2026', 'byteBuilt 1.0'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-email-priority-classifier',
    number: '01',
    title: 'AI Email Priority Classifier',
    kicker: 'Python · Machine Learning · NLP',
    description:
      'Developed an email classification system using TF-IDF and Logistic Regression to categorize emails into High, Medium and Low priority. Developed an interactive Streamlit interface for real-time email priority prediction.',
    features: [
      'Categorizes incoming emails into High, Medium, and Low priority tiers',
      'TF-IDF text vectorization and NLP preprocessing pipeline',
      'Logistic Regression classification model trained on email text features',
      'Interactive Streamlit interface for real-time email priority prediction',
    ],
    technologies: ['Python', 'Machine Learning', 'NLP', 'TF-IDF', 'Logistic Regression', 'Streamlit'],
    githubUrl: 'https://github.com/saanvi-aggarwal/AI-Email-Classifier',
    repoName: 'AI-Email-Classifier',
    mockupType: 'email-classifier',
  },
  {
    id: 'medtrack',
    number: '02',
    title: 'MedTrack – Medicine Expiry & Stock Monitoring',
    kicker: 'Java Swing · JDBC · MariaDB',
    description:
      'Developed a desktop application using Java Swing, JDBC and MariaDB for medicine inventory, batch management and expiry monitoring. Implemented First Expiry, First Out (FEFO) stock allocation, low-stock alerts and purchase and sale tracking.',
    features: [
      'Desktop inventory application built with Java Swing and JDBC',
      'First Expiry, First Out (FEFO) stock allocation engine',
      'Batch management with real-time expiry monitoring and low-stock alerts',
      'Persistent purchase and sale tracking backed by MariaDB',
    ],
    technologies: ['Java', 'Java Swing', 'JDBC', 'MariaDB', 'SQL', 'FEFO'],
    githubUrl: 'https://github.com/saanvi-aggarwal/MedTrack',
    repoName: 'MedTrack',
    mockupType: 'medtrack',
  },
  {
    id: 'alloy-marketplace',
    number: '03',
    title: 'ALLOY – AI Creator Marketplace',
    kicker: 'React · Node.js · Supabase · PostgreSQL · Groq LLaMA',
    description:
      'Collaborated on an AI-assisted marketplace prototype connecting AI content creators with brands and agencies. Contributed to campaign-first user workflows, creator matching, feature planning and rapid prototyping as part of Team PILRS.',
    features: [
      'AI-assisted marketplace connecting AI content creators with brands and agencies',
      'Campaign-first user workflows and intelligent creator matching powered by Groq LLaMA',
      'Full-stack prototype built with React, Node.js, Supabase, and PostgreSQL',
      'Collaborative feature planning and rapid prototyping delivered with Team PILRS',
    ],
    technologies: ['React', 'Node.js', 'Supabase', 'PostgreSQL', 'Groq LLaMA', 'Team PILRS'],
    githubUrl: 'https://github.com/gabalaxya108-stack/ALLOY_marketplace',
    repoName: 'ALLOY_marketplace',
    mockupType: 'alloy-marketplace',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'az-900',
    number: '01',
    title: 'Microsoft Azure Fundamentals',
    code: 'AZ-900',
    issuer: 'Microsoft',
    year: '2025',
    issueDate: 'November 19, 2025',
    description:
      'Foundational validation of cloud services, security, privacy, compliance, Azure architecture, and cloud computing principles.',
    imageUrl: '/certificates/azure-az900.png',
    pdfUrl: '/certificates/azure-az900.pdf',
  },
  {
    id: 'ai-900',
    number: '02',
    title: 'Microsoft Azure AI Fundamentals',
    code: 'AI-900',
    issuer: 'Microsoft',
    year: '2026',
    issueDate: 'April 28, 2026',
    description:
      'Demonstrated knowledge of Machine Learning workloads, Computer Vision, Natural Language Processing, and Conversational AI solutions on Azure.',
    imageUrl: '/certificates/azure-ai-fundamentals.png',
    pdfUrl: '/certificates/azure-ai-fundamentals.pdf',
  },
  {
    id: 'dp-900',
    number: '03',
    title: 'Microsoft Azure Data Fundamentals',
    code: 'DP-900',
    issuer: 'Microsoft',
    year: '2026',
    issueDate: 'November 18, 2026',
    verificationCode: 'wB2QU-2FMV',
    description:
      'Validated foundational knowledge of core data concepts, relational and non-relational data workloads, and analytics services on Microsoft Azure.',
    imageUrl: '/certificates/azure-dp900.png',
    pdfUrl: '/certificates/azure-dp900.pdf',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering – Computer Science and Engineering (AI)',
    institution: 'Chandigarh University, Mohali, Punjab',
    period: '2025 – 2029',
    grade: 'CGPA: 9.37',
    gradeType: 'CGPA',
    details:
      'Specializing in Artificial Intelligence with core coursework in Python, Java, C++, Data Structures & Algorithms, DBMS, Machine Learning, and Data Analysis.',
  },
  {
    degree: 'Senior Secondary (Class XII) – CBSE',
    institution: "St. Luke's Senior Secondary School, Solan",
    period: '2024 – 2025',
    grade: '93.6%',
    gradeType: 'Percentage',
    details: 'Completed senior secondary education under CBSE board with distinction in science and mathematics.',
  },
  {
    degree: 'Secondary (Class X) – CBSE',
    institution: "St. Luke's Senior Secondary School, Solan",
    period: '2022 – 2023',
    grade: '90.8%',
    gradeType: 'Percentage',
    details: 'Completed secondary schooling under CBSE curriculum with high academic honors.',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 't-1',
    year: '2022 – 2023',
    title: 'Secondary (Class X) – CBSE',
    place: "St. Luke's Senior Secondary School, Solan",
    detail: 'Achieved 90.8% in CBSE Class X board examinations.',
    category: 'education',
  },
  {
    id: 't-2',
    year: '2024 – 2025',
    title: 'Senior Secondary (Class XII) – CBSE',
    place: "St. Luke's Senior Secondary School, Solan",
    detail: 'Graduated with 93.6% in CBSE Class XII board examinations.',
    category: 'education',
  },
  {
    id: 't-3',
    year: '2025 – 2029',
    title: 'B.E. Computer Science and Engineering (AI)',
    place: 'Chandigarh University, Mohali, Punjab',
    detail:
      'Pursuing undergraduate degree in CSE (AI) with a 9.37/10 CGPA. Focusing on Python, Java, SQL, Data Structures & Algorithms, Operating Systems, Machine Learning, and Data Analysis.',
    category: 'education',
    highlight: true,
  },
  {
    id: 't-9',
    year: 'Future',
    title: 'Next — Your team?',
    place: 'AI, Web Development & Software Engineering',
    detail:
      'Open for Artificial Intelligence, Machine Learning, Web Development, and Software Development internships. Ready to contribute from day one.',
    category: 'next',
    highlight: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    index: '01 / 04',
    metric: 'Top 1%',
    numericTarget: 1,
    prefix: 'Top ',
    suffix: '% of ~800 Teams',
    label: 'Grand Finalist – HacXLerate 2026',
    platform: 'HacXLerate 2026 · byteXL',
    logoKey: 'ideathon',
    brandColor: '#0d0d0d',
    detail: 'Top 1% of approximately 800 teams, Team PILRS (October 2026).',
    images: [
      '/achievements/hacxlerate-1.jpg',
      '/achievements/hacxlerate-2.jpg',
    ],
    imageCaptions: [
      'Certificate of Excellence — HacXLerate 2026 Grand Finale',
      'Grand Finale Trophy & Certificate Presentation',
    ],
    imageTypes: ['certificate', 'photo'],
  },
  {
    id: 'ach-2',
    index: '02 / 04',
    metric: '1',
    numericTarget: 1,
    suffix: 'st Runner-Up',
    label: 'First Runner-Up – Bharat Buildathon: Data to Quest 2026',
    platform: 'Bharat Buildathon',
    logoKey: 'ideathon',
    brandColor: '#f59e0b',
    detail: 'Secured First Runner-Up position at Bharat Buildathon: Data to Quest 2026 (August 2026).',
    images: [
      '/achievements/bharat-buildathon-1.jpg',
      '/achievements/bharat-buildathon-2.jpg',
    ],
    imageCaptions: [
      '1st Runner-Up Trophy Presentation',
      'Team Felicitation with Faculty Mentors',
    ],
    imageType: 'photo',
  },
  {
    id: 'ach-3',
    index: '03 / 04',
    metric: '10',
    numericTarget: 10,
    suffix: ' (Top 10)',
    label: 'Top 10 Finalist – byteBuilt 1.0',
    platform: 'byteXL & Chandigarh University',
    logoKey: 'ideathon',
    brandColor: '#8b5cf6',
    detail: '24-hour hackathon by byteXL and Chandigarh University (September 2026).',
    images: [
      '/achievements/bytebuilt-1.jpg',
      '/achievements/bytebuilt-2.jpg',
    ],
    imageCaptions: [
      'Certificate of Participation (byteBuilt 1.0)',
      'Live Project Pitch in front of Judges',
    ],
    imageTypes: ['certificate', 'photo'],
  },
  {
    id: 'ach-4',
    index: '04 / 04',
    metric: '3',
    numericTarget: 3,
    suffix: 'rd Position',
    label: '3rd Position – Integrated Green Mobility Ideathon 2026',
    platform: 'Ideathon 2026',
    logoKey: 'ideathon',
    brandColor: '#10b981',
    detail: 'Proposed a hybrid road energy harvesting system.',
    images: [
      '/achievements/integrated-ideathon-1.jpg',
      '/achievements/integrated-ideathon-2.jpg',
    ],
    imageCaptions: [
      'Stage Award Ceremony with Dignitaries',
      'Team Members with Certificates of Achievement',
    ],
    imageType: 'photo',
  },
];
