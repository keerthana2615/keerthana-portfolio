export interface SkillItem {
  name: string;
  category: 'Programming' | 'Web Development' | 'AI & Data' | 'Tools & Technologies' | 'Professional Skills';
  level: number;
  note: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  githubUrl: string;
  image: string;
  imageAlt: string;
  description: string;
  techStack: string[];
  editable: boolean;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  period: string;
  summary: string;
}

export const PROFILE = {
  name: 'HG KEERTHANA',
  shortName: 'HG Keerthana',
  role: 'B.Tech Artificial Intelligence and Machine Learning Student',
  headline: 'Aspiring AI & ML Engineer | Web Developer | Tech Enthusiast',
  university: 'REVA University',
  previousEducation: 'VISION PU College',
  email: 'keerthanahg26@gmail.com',
  github: 'https://github.com/hgKeerthana',
  linkedin: 'https://www.linkedin.com/in/keerthana-hg-183bb7444/',
  defaultPortrait: '/assets/aistudio/WhatsApp_Image_2026-10-31_at_9.34.09_AM_3b60202b.jpeg',
  heroIntro:
    'Building thoughtful software at the intersection of artificial intelligence, data analysis, and modern web engineering. Currently pursuing my B.Tech in AI & ML at REVA University.',
  aboutBio:
    'I am HG Keerthana, currently pursuing B.Tech in Artificial Intelligence and Machine Learning at REVA University. I am passionate about technology, programming, artificial intelligence, and web development. I enjoy exploring new technologies, learning new skills, and developing innovative projects that solve real-world problems. My goal is to continuously improve my technical knowledge and grow as a technology professional.',
};

export const INTERESTS: { title: string; detail: string }[] = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    detail: 'Designing intelligent models and studying supervised and unsupervised learning workflows.',
  },
  {
    title: 'Web Development',
    detail: 'Crafting responsive, accessible interfaces with modern React, HTML, CSS, and JavaScript.',
  },
  {
    title: 'Programming & Problem Solving',
    detail: 'Applying structured algorithmic thinking across C, Python, and JavaScript.',
  },
  {
    title: 'Data Analysis',
    detail: 'Transforming raw datasets into clear visual insights and actionable conclusions.',
  },
  {
    title: 'Exploring New AI Tools',
    detail: 'Evaluating emerging developer utilities, workflows, and applied AI ecosystems.',
  },
  {
    title: 'Building Innovative Projects',
    detail: 'Shipping practical applications that address real academic and everyday challenges.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech – Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    status: 'Currently Pursuing',
    period: 'Undergraduate Engineering',
    summary:
      'Focused on machine learning foundations, data structures, programming systems, data visualization, and full-stack web engineering.',
  },
  {
    id: 'puc',
    degree: 'Pre-University Course (PUC)',
    institution: 'VISION PU College',
    status: 'Completed',
    period: 'Higher Secondary Education',
    summary:
      'Built a strong analytical foundation in mathematics, core sciences, and logical problem solving prior to undergraduate engineering.',
  },
];

export const ACHIEVEMENTS: { title: string; context: string; year: string }[] = [
  {
    title: 'Applied Software & Systems Portfolio',
    context: 'Developed and published 5 open-source repositories spanning C graphics, attendance tracking, and web engineering.',
    year: '2025–2026',
  },
  {
    title: 'B.Tech AI & ML Academic Track',
    context: 'Pursuing specialized coursework in Artificial Intelligence, Machine Learning, and Data Analysis at REVA University.',
    year: 'Ongoing',
  },
  {
    title: 'Full-Stack & Database Integration',
    context: 'Hands-on experience pairing responsive frontend architectures with MySQL and Supabase data backends.',
    year: '2025–2026',
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Programming',
  'Web Development',
  'AI & Data',
  'Tools & Technologies',
  'Professional Skills',
] as const;

export type SkillCategoryFilter = (typeof SKILL_CATEGORIES)[number];

export const SKILLS: SkillItem[] = [
  // Programming
  { name: 'C Programming', category: 'Programming', level: 85, note: 'Procedural systems & memory logic' },
  { name: 'Python', category: 'Programming', level: 88, note: 'Data workflows & ML scripting' },
  { name: 'JavaScript', category: 'Programming', level: 84, note: 'Interactive web applications' },

  // Web Development
  { name: 'HTML', category: 'Web Development', level: 92, note: 'Semantic document architecture' },
  { name: 'CSS', category: 'Web Development', level: 88, note: 'Responsive layouts & styling' },
  { name: 'JavaScript (DOM & ES6)', category: 'Web Development', level: 84, note: 'Client-side logic & APIs' },
  { name: 'React', category: 'Web Development', level: 82, note: 'Component-driven UI engineering' },

  // AI & Data
  { name: 'Artificial Intelligence', category: 'AI & Data', level: 80, note: 'Core AI concepts & problem framing' },
  { name: 'Machine Learning', category: 'AI & Data', level: 78, note: 'Model training & evaluation' },
  { name: 'Data Analysis', category: 'AI & Data', level: 83, note: 'Structured exploration & metrics' },
  { name: 'Data Visualization using Python', category: 'AI & Data', level: 82, note: 'Charting & visual storytelling' },

  // Tools & Technologies
  { name: 'Git', category: 'Tools & Technologies', level: 85, note: 'Version control & branching' },
  { name: 'GitHub', category: 'Tools & Technologies', level: 88, note: 'Open-source collaboration' },
  { name: 'VS Code', category: 'Tools & Technologies', level: 92, note: 'Primary development environment' },
  { name: 'MySQL', category: 'Tools & Technologies', level: 80, note: 'Relational schema & queries' },
  { name: 'Supabase', category: 'Tools & Technologies', level: 76, note: 'Backend & database services' },

  // Professional Skills
  { name: 'Problem Solving', category: 'Professional Skills', level: 90, note: 'Analytical breakdown of tasks' },
  { name: 'Communication', category: 'Professional Skills', level: 88, note: 'Clear technical articulation' },
  { name: 'Teamwork', category: 'Professional Skills', level: 90, note: 'Collaborative project delivery' },
  { name: 'Project Management', category: 'Professional Skills', level: 84, note: 'Planning milestones & execution' },
  { name: 'Adaptability', category: 'Professional Skills', level: 90, note: 'Quickly adopting new tools' },
  { name: 'Time Management', category: 'Professional Skills', level: 87, note: 'Consistent deadline delivery' },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'classtrack',
    title: 'ClassTrack – Attendance Tracker',
    category: 'Web Application · Academic Tooling',
    githubUrl: 'https://github.com/keerthana2615/ClassTrack-Attendance-TrackerUPDATED',
    image: '/src/assets/images/project_classtrack_1796205983990.jpg',
    imageAlt: 'ClassTrack student attendance analytics interface displayed on a laptop',
    description:
      'A student attendance management application designed to simplify attendance tracking and management. It helps organize attendance records and provides an efficient way to monitor student attendance.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Database Management'],
    editable: false,
    featured: true,
  },
  {
    id: 'trueflow',
    title: 'TrueFlow',
    category: 'Software Engineering · Editable Entry',
    githubUrl: 'https://github.com/keerthana2615/TrueFlow',
    image: '/src/assets/images/project_trueflow_1796205984709.jpg',
    imageAlt: 'TrueFlow modular workflow architecture visualization',
    description:
      'A streamlined workflow and process management project built to organize tasks cleanly and improve productivity. Click "Edit Description" to customize this summary anytime.',
    techStack: ['JavaScript', 'Web Architecture', 'UI Engineering'],
    editable: true,
    featured: true,
  },
  {
    id: 'canvas-editor',
    title: '2D Character Canvas Editor',
    category: 'Systems & C Programming · Mini Project',
    githubUrl: 'https://github.com/keerthana2615/ACP_mini_project',
    image: '/src/assets/images/project_canvas_editor_1796205985383.jpg',
    imageAlt: 'Technical drafting grid and geometric shapes representing the 2D Character Canvas Editor',
    description:
      'A C-based text drawing application that allows users to create, display, modify, and delete different shapes using character-based graphics.',
    techStack: ['C Programming', '2D Character Graphics', 'CLI'],
    editable: false,
    featured: false,
  },
  {
    id: 'web-dev-project',
    title: 'Web Development Project',
    category: 'Frontend Engineering · Editable Entry',
    githubUrl: 'https://github.com/keerthana2615/activity11webdevlopment0084',
    image: '/src/assets/images/project_webdev_1796205985417.jpg',
    imageAlt: 'Responsive web layout grid displayed on a minimalist desktop monitor',
    description:
      'A responsive web development project exploring structured page layouts, semantic markup, and clean interactive styling. Click "Edit Description" to tailor these details.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    editable: true,
    featured: false,
  },
  {
    id: 'personal-project',
    title: 'Personal Project',
    category: 'Exploration & Coding · Editable Entry',
    githubUrl: 'https://github.com/keerthana2615/HGKeerthana0084',
    image: '/src/assets/images/project_personal_1796205986198.jpg',
    imageAlt: 'Isometric neural network and crystalline data visualization',
    description:
      'An independent software and problem-solving repository showcasing ongoing experiments, coding practice, and new technology explorations. Click "Edit Description" to update.',
    techStack: ['Python', 'Git & GitHub', 'Problem Solving'],
    editable: true,
    featured: false,
  },
];
