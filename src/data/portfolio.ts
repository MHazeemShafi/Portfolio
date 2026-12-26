export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  repoUrl: string;
  image: string;
  plateNote: string;
}

export interface ServiceItem {
  number: string;
  shortTitle: string;
  title: string;
  tagline: string;
  deliverables: string[];
  previewImage: string;
}

export interface ExperienceItem {
  number: string;
  title: string;
  yearOrTag: string;
  category: string;
  role?: string;
  project?: string;
  summary: string;
  previewImage: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PERSONAL_INFO = {
  name: 'HAZEEM SHAFI',
  firstName: 'HAZEEM',
  lastName: 'SHAFI',
  roleLine: 'Computer Science Engineering Student · Software Developer · AI/ML Enthusiast',
  serviceLine: 'Building websites, applications and digital experiences.',
  philosophy: 'Willing to learn and trying to be Better every day.',
  bioParagraphs: [
    "I'm Hazeem Shafi, a Computer Science and Engineering student at P.A. College of Engineering (2025–2029), focused on Artificial Intelligence, Machine Learning, and Software Development.",
    'I enjoy exploring new technologies, building full-stack web applications and computer vision tools, and turning practical ideas into clean, responsive digital products.',
  ],
  education: [
    {
      period: '2025–2029',
      institution: 'P.A. College of Engineering',
      program: 'B.E. Computer Science & Engineering',
    },
    {
      period: '2024–2025',
      institution: 'GHSS Paravanadukam',
      program: 'Higher Secondary Education',
    },
  ],
  portrait: '/assets/images/personal/hero-wide.jpg',
  cutout: '/assets/images/personal/hero-cutout.png',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'findit',
    number: '01',
    category: 'Windows Desktop Search',
    title: 'FINDIT',
    description:
      'A local-first Windows search application designed to make finding files and their contents faster through a floating, keyboard-driven interface.',
    features: [
      'Quick search with the Alt + Space shortcut',
      'Exact, partial, prefix, and typo-tolerant file-name matching',
      'Full-text search across supported documents and code files',
      'Filters for file type, folder, size, and modified date',
      'Compact and expanded result previews',
      'Local indexing with portable mode',
    ],
    technologies: ['C#', '.NET 10', 'WPF', 'React', 'Vite', 'SQLite FTS5'],
    repoUrl: 'https://github.com/MHazeemShafi/FINDIT',
    image: '/assets/images/projects/findit.svg',
    plateNote: 'Windows desktop application · Local-first search',
  },
  {
    id: 'airmesh',
    number: '02',
    category: 'Air Quality Monitoring Platform',
    title: 'AIRMESH',
    description:
      'Environmental monitoring with interactive pollution maps, live data, analytics, and pollution alerts and notifications.',
    features: [
      'Interactive local pollution maps',
      'Live environmental data & analytics',
      'Pollution alerts and notifications',
      'AI-powered personalised recommendations',
    ],
    technologies: ['React', 'Vite', 'Supabase'],
    repoUrl: 'https://github.com/MHazeemShafi/air-mesh',
    image: '/assets/images/projects/airmesh.svg',
    plateNote: 'EmbedThon - Agentic AI Hackathon · Full Stack Developer',
  },
  {
    id: 'nexvision',
    number: '03',
    category: 'Computer Vision Application',
    title: 'NEXVISION',
    description:
      'Computer vision application focused on object detection, tracking, and visual analysis.',
    features: [
      'Real-time object detection and tracking',
      'Visual analysis across camera, image, and video feeds',
      'Desktop interface built with PySide6',
    ],
    technologies: ['Python', 'OpenCV', 'Ultralytics YOLO', 'PySide6'],
    repoUrl: 'https://github.com/MHazeemShafi/NexSight',
    image: '/assets/images/projects/nyxvision.svg',
    plateNote: 'Repository: MHazeemShafi/NexSight',
  },
  {
    id: 'pixelshrink',
    number: '04',
    category: 'Browser-Based Image Compression Tool',
    title: 'PIXELSHRINK',
    description:
      'Image compression with batch processing, local processing, and ZIP export.',
    features: [
      'Local client-side compression via Canvas API',
      'Batch processing workflow',
      'ZIP archive export via JSZip',
    ],
    technologies: ['JavaScript', 'Canvas API', 'Vite', 'JSZip'],
    repoUrl: 'https://github.com/MHazeemShafi/PixelShrink',
    image: '/assets/images/projects/pixel-shrink.svg',
    plateNote: 'Client-side browser image compression tool',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    shortTitle: 'WEBSITE DEV',
    title: 'WEBSITE DEVELOPMENT',
    tagline: 'Personal portfolio websites, business websites, landing pages, and custom interactive sites.',
    deliverables: [
      'Personal portfolio websites',
      'Business websites & landing pages',
      'Responsive websites',
      'Custom interactive websites',
    ],
    previewImage: '/assets/images/services/web-dev.svg',
  },
  {
    number: '02',
    shortTitle: 'APP DEV',
    title: 'APPLICATION DEVELOPMENT',
    tagline: 'Custom applications, application interfaces, and frontend-backend software integration.',
    deliverables: [
      'Custom applications',
      'Application interfaces',
      'Software solutions',
      'Frontend and backend integration',
    ],
    previewImage: '/assets/images/services/app-dev.svg',
  },
  {
    number: '03',
    shortTitle: 'UI & MOTION',
    title: 'UI & DIGITAL EXPERIENCES',
    tagline: 'Responsive interfaces, interactive layouts, and motion-driven web experiences.',
    deliverables: [
      'Responsive interfaces',
      'Interactive layouts',
      'Modern frontend development',
      'Creative web experiences',
    ],
    previewImage: '/assets/images/services/ui-exp.svg',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    number: '01',
    title: 'EMBEDTHON',
    yearOrTag: '2026',
    category: 'Agentic AI Hackathon',
    role: 'Full Stack Developer',
    project: 'AirMesh',
    summary:
      'Built AirMesh during the EmbedThon Agentic AI Hackathon as Full Stack Developer — an air pollution monitoring and alert platform.',
    previewImage: '/assets/images/experience/embedthon.svg',
  },
  {
    number: '02',
    title: "FOUNDER'S ARENA",
    yearOrTag: 'NOV 2026',
    category: 'Hackathon & Startup Pitch',
    summary:
      'Two-day Hackathon and Startup Pitch Competition (November 17–18, 2026) focused on product ideation and pitching.',
    previewImage: '/assets/images/experience/founders-arena.svg',
  },
  {
    number: '03',
    title: 'AUTONOMOUS ROBOTICS',
    yearOrTag: 'IEEE 2026',
    category: 'P.A. College of Engineering',
    summary:
      'Autonomous Mobile Robotics Workshop held during IEEE Week 2026 at P.A. College of Engineering.',
    previewImage: '/assets/images/experience/robotics.svg',
  },
  {
    number: '04',
    title: 'CODE IT. SECURE IT.',
    yearOrTag: 'WORKSHOP',
    category: 'Development & Cyber Awareness',
    summary:
      'Two-day Development and Cyber Awareness workshop covering practical software development and security fundamentals.',
    previewImage: '/assets/images/experience/cyber.svg',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'LANGUAGES',
    items: ['Python', 'JavaScript', 'Java', 'C', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'AI / ML',
    items: ['OpenCV', 'Ultralytics YOLO', 'Groq SDK', 'NumPy', 'Computer Vision'],
  },
  {
    category: 'WEB DEVELOPMENT',
    items: ['React', 'Vite', 'Supabase', 'Leaflet', 'Recharts', 'Canvas API', 'Tailwind CSS'],
  },
  {
    category: 'TOOLS & PLATFORMS',
    items: ['Git', 'GitHub', 'PySide6', 'MySQL', 'Vercel', 'GitHub Pages', 'VS Code', 'ESLint'],
  },
];

export const CONTACT_LINKS = {
  email: 'stryker461@gmail.com',
  emailHref: 'mailto:stryker461@gmail.com',
  github: 'https://github.com/MHazeemShafi',
  linkedin: 'https://in.linkedin.com/in/mohammed-hazeem-shafi-b06aa9386',
};
