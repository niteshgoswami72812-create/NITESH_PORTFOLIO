import {
  ATS_RESUME_URL,
  TEMPLATE_RESUME_URL,
  LINKEDIN_URL,
  GITHUB_URL,
  SMART_MATRIMONIAL_LIVE_URL,
  SMART_MATRIMONIAL_GITHUB_URL,
  NIT_CODERS_LIVE_URL,
  NIT_CODERS_GITHUB_URL,
  BOOKING_PLATFORM_LIVE_URL,
  BOOKING_PLATFORM_GITHUB_URL,
  PAISAFLOW_LIVE_URL,
  PAISAFLOW_GITHUB_URL,
  DOCTOR_APPOINTMENT_LIVE_URL,
  DOCTOR_APPOINTMENT_GITHUB_URL,
  PORTFOLIO_LIVE_URL,
  PORTFOLIO_GITHUB_URL,
} from '../config/portfolioUrls';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  greeting: 'Hi, I’m',
  name: 'Nitesh Goswami',
  title: 'Python Full Stack Developer',
  typingRoles: [
    'Python Full Stack Developer',
    'Django & DRF Architect',
    'React.js UI Engineer',
    'GenAI-Powered Builder',
  ],
  intro:
    'Passionate Python Full Stack Developer focused on building modern, responsive and scalable web applications. I love exploring new technologies, developing creative solutions and continuously improving my development skills.',
  profileImage: '/assets/nitesh-profile.jpg',
  location: 'Bhopal, Madhya Pradesh, India',
  availability: 'Available for Full-Stack Roles & Freelance Projects',
};

export const RESUME_OPTIONS = [
  {
    id: 'ats-resume',
    label: 'ATS RESUME',
    subtitle: 'Clean Single-Page ATS Format',
    description: 'Recruiter & applicant tracking optimized PDF version.',
    fileUrl: ATS_RESUME_URL,
    downloadName: 'Nitesh_Goswami_ATS_Resume.pdf',
    variant: 'royal',
  },
  {
    id: 'template-resume',
    label: 'TEMPLET RESUME',
    subtitle: 'Visual Designed Profile Resume',
    description: 'Modern structured layout with photo and visual hierarchy.',
    fileUrl: TEMPLATE_RESUME_URL,
    downloadName: 'Nitesh_Goswami_Template_Resume.pdf',
    variant: 'glass',
  },
];

export const ABOUT_DATA = {
  heading: 'About Me',
  paragraphs: [
    'I’m Nitesh Goswami, a passionate Python Full Stack Developer with knowledge of frontend and backend technologies. I enjoy creating responsive web applications, working with databases, designing user-friendly interfaces and exploring Generative AI tools.',
    'My goal is to become a skilled software developer by continuously learning, building real-world projects and improving my technical abilities.',
  ],
  highlights: [
    {
      label: 'Core Stack',
      value: 'Python • Django • React.js',
      detail: 'End-to-end architecture from relational schemas to responsive interfaces.',
    },
    {
      label: 'API & Data',
      value: 'DRF • REST API • MySQL',
      detail: 'Clean endpoints, validation, and reliable query structures.',
    },
    {
      label: 'UI Craft',
      value: 'Figma • Modern CSS',
      detail: 'User-first interfaces designed for clarity across mobile and desktop.',
    },
    {
      label: 'AI Edge',
      value: 'Prompt Engineering • GenAI',
      detail: 'Accelerating ideation, debugging, and intelligent product features.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'FRONTEND DEVELOPMENT',
    badge: 'UI & Client Layer',
    accent: 'blue',
    skills: [
      { name: 'Figma', iconKey: 'figma' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND DEVELOPMENT',
    badge: 'Server & Database',
    accent: 'navy',
    skills: [
      { name: 'Core Python', iconKey: 'python' },
      { name: 'Advanced Python', iconKey: 'pythonAdv' },
      { name: 'Django', iconKey: 'django' },
      { name: 'Django REST Framework (DRF)', iconKey: 'drf' },
      { name: 'REST API', iconKey: 'api' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS & TECHNOLOGIES',
    badge: 'Workflow & Delivery',
    accent: 'sky',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Agile Scrum', iconKey: 'agile' },
    ],
  },
  {
    id: 'genai',
    title: 'GENAI – SUPERPOWER',
    badge: 'AI Productivity',
    accent: 'gradient',
    skills: [
      { name: 'Prompt Engineering', iconKey: 'prompt' },
      { name: 'AI Tools', iconKey: 'ai' },
      { name: 'ChatGPT', iconKey: 'chatgpt' },
      { name: 'Google Gemini', iconKey: 'gemini' },
      { name: 'Other Generative AI Tools', iconKey: 'sparkles' },
    ],
  },
];

export const SERVICES_DATA = [
  {
    id: 'fullstack-python',
    title: 'Full Stack Python Development',
    description:
      'Complete end-to-end web applications combining Django backends, RESTful APIs, MySQL databases, and modern React frontends.',
    iconKey: 'layers',
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description:
      'Interactive, component-driven React.js interfaces with smooth transitions, clean state management, and fast rendering.',
    iconKey: 'layout',
  },
  {
    id: 'backend-dev',
    title: 'Backend Development',
    description:
      'Secure, maintainable server-side architectures engineered with Python, Django, authentication flows, and business logic.',
    iconKey: 'server',
  },
  {
    id: 'responsive-web',
    title: 'Responsive Website Development',
    description:
      'Pixel-accurate layouts crafted to feel effortless across smartphones, tablets, laptops, and high-resolution displays.',
    iconKey: 'smartphone',
  },
  {
    id: 'rest-api',
    title: 'REST API Development',
    description:
      'Well-structured Django REST Framework endpoints with serialization, filtering, clean status handling, and seamless integration.',
    iconKey: 'webhook',
  },
  {
    id: 'mysql-db',
    title: 'Database Management with MySQL',
    description:
      'Normalized relational data modeling, efficient queries, schema design, and reliable persistence for growing web apps.',
    iconKey: 'database',
  },
  {
    id: 'figma-ui',
    title: 'UI Design with Figma',
    description:
      'Modern wireframes, glassmorphic design systems, and user-centered prototypes before a single line of code is written.',
    iconKey: 'penTool',
  },
  {
    id: 'ai-assisted',
    title: 'AI-Assisted Development',
    description:
      'Leveraging Prompt Engineering, ChatGPT, and Google Gemini to accelerate delivery, automate workflows, and enhance app UX.',
    iconKey: 'sparkles',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'smart-matrimonial-saas',
    number: '01',
    title: 'Smart Matrimonial SaaS Platform',
    category: 'Full Stack SaaS',
    description:
      'Intelligent matchmaking SaaS platform featuring verified profile management, compatibility scoring filters, preference matching, and modern responsive dashboards.',
    image: '/assets/projects/matrimonial-saas.png',
    technologies: ['Python', 'Django', 'DRF', 'React.js', 'MySQL'],
    liveUrl: SMART_MATRIMONIAL_LIVE_URL,
    // githubUrl: SMART_MATRIMONIAL_GITHUB_URL,
  },
  {
    id: 'nit-coders',
    number: '02',
    title: 'E-Learning Platform – NIT CODERS',
    category: 'EdTech Web Application',
    description:
      'Full-stack e-learning platform featuring 4 core modules — course browsing, cart, checkout, and comparison — plus a 10-question quiz-based career recommendation engine.',
    image: '/assets/projects/nitcoders.png',
    technologies: ['Django', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    liveUrl: NIT_CODERS_LIVE_URL,
    // githubUrl: NIT_CODERS_GITHUB_URL,
  },
  {
    id: 'booking-platform',
    number: '03',
    title: 'Booking Platform',
    category: 'Booking Pro Web App',
    description:
      'Component-based booking management web application handling Axios-driven dynamic scheduling, real-time availability, and streamlined reservation flows across 5+ views.',
    image: '/assets/projects/bookingpro.png',
    technologies: ['React.js', 'JavaScript', 'Axios', 'CSS3'],
    liveUrl: BOOKING_PLATFORM_LIVE_URL,
    // githubUrl: BOOKING_PLATFORM_GITHUB_URL,
  },
  {
    id: 'paisaflow',
    number: '04',
    title: 'PaisaFlow – Expense Tracker',
    category: 'FinTech Productivity App',
    description:
      'Mobile-optimized expense tracker with 6+ modules — authentication, transaction CRUD, budgeting, analytics charts, search/filter, and CSV export using custom React hooks.',
    image: '/assets/projects/paisaflow.png',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'Vite'],
    liveUrl: PAISAFLOW_LIVE_URL,
    // githubUrl: PAISAFLOW_GITHUB_URL,
  },
  {
    id: 'doctor-appointment',
    number: '05',
    title: 'Doctor Appointment Booking System',
    category: 'Healthcare Platform',
    description:
      'Mobile-friendly healthcare booking application with 5+ routed pages via React Router DOM and 4+ integrated RESTful API endpoints managed seamlessly through Axios.',
    image: '/assets/projects/doctor.png',
    technologies: ['React.js', 'React Router DOM', 'Axios', 'REST API'],
    liveUrl: DOCTOR_APPOINTMENT_LIVE_URL,
    // githubUrl: DOCTOR_APPOINTMENT_GITHUB_URL,
  },
  {
    id: 'personal-portfolio',
    number: '06',
    title: 'Personal Portfolio Website',
    category: 'Personal Brand & UI',
    description:
      'Modern personal developer portfolio engineered to present technical capabilities, interactive projects, services, and direct client communication channels.',
    image: '/assets/projects/portfolio.png',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: PORTFOLIO_LIVE_URL,
    // githubUrl: PORTFOLIO_GITHUB_URL,
  },
];

export const EDUCATION_DATA = [
  {
    id: 'btech',
    degree: 'B.Tech – Computer Science Engineering',
    institution: 'Bansal College of Engineering, Mandideep',
    board: 'RGPV, Bhopal',
    period: 'Pursuing – Expected 2029',
    status: 'In Progress',
    description:
      'Focused on computer science fundamentals, full-stack software engineering, database systems, and AI-enabled application development.',
  },
  {
    id: 'diploma',
    degree: 'Polytechnic Diploma – Computer Science Engineering',
    institution: 'Government Polytechnic College, Itarsi',
    board: 'RGPV, Bhopal',
    period: '2024',
    status: 'Completed',
    description:
      'Built strong hands-on engineering foundations in programming, web technologies, relational databases, and software development workflows.',
  },
  {
    id: 'schooling',
    degree: 'Class XII – 2021 & Class X – 2019',
    institution: 'MPBSE, Bhopal',
    board: 'Pt. RLS English Medium Higher Secondary School',
    period: '2019 – 2021',
    status: 'Completed',
    description:
      'Completed higher secondary and secondary education under the Madhya Pradesh Board of Secondary Education.',
  },
];

export const TRAINING_INTERNSHIP_DATA = [
  {
    id: 'edzor-training',
    type: 'Hands-On Training',
    role: 'Full Stack Development with Generative AI',
    organization:
      'EDZOR – Center of AI and Technological Excellence, in collaboration with TIH Foundation for IoT and IoE, IIT Bombay (via Cybrom Technology)',
    duration: '6+2 Months | 2026',
    highlights: [
      'Mastered full-stack web engineering using Python, Django, DRF, React.js, and MySQL.',
      'Integrated Generative AI workflows, prompt engineering, and modern API architectures into real-world projects.',
    ],
  },
  {
    id: 'code-alpha-internship',
    type: 'Internship Experience',
    role: 'Frontend Development Intern – Code Alpha',
    organization: 'Code Alpha',
    duration: 'July 2026 and October 2026 | 1 Month each',
    highlights: [
      'Built and styled 5+ responsive UI components using HTML5, CSS3, and JavaScript.',
      'Ensured consistent, accessible layouts and smooth visual polish across 3+ screen sizes.',
    ],
  },
];

export const CONTACT_DATA = {
  heading: 'Let’s Work Together!',
  description:
    'Have a project in mind or looking for a passionate developer? Let’s connect and build something amazing together.',
  email: 'niteshgoswami72812@gmail.com',
  phone: '9406635112',
  location: 'Bhopal, Madhya Pradesh, India',
  socialLinks: {
    linkedin: LINKEDIN_URL,
    github: GITHUB_URL,
  },
};
