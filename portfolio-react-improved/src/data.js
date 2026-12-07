export const profile = {
  name: 'Yan Pich',
  role: 'Full-Stack Web Developer',
  location: 'Phnom Penh, Cambodia',
  phone: '+885 96 791 7453',
  email: 'yanpich154@gmail.com',
  github: 'https://github.com/yanpich',
  summary:
    'Computer science student and full-stack web developer focused on building reliable, end-to-end web applications. I create polished React interfaces, secure Spring Boot and PHP APIs, and well-structured relational database systems.',
};

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const stackStrip = [
  'React.js', 'JavaScript', 'HTML', 'CSS', 'Java', 'Spring Boot', 'PHP', 'JWT', 'Hibernate',
];

export const stats = [
  { value: '3', label: 'Full stack projects' },
  { value: '9+', label: 'Technologies used' },
  { value: '3.02', label: 'GPA / 4.0' },
  { value: '2', label: 'Languages spoken' },
];

export const education = [
  { school: 'RUPP University', period: '2022 – 2026', detail: 'BSc Computer Science · GPA 3.02/4.0' },
  { school: 'Phnom High School', period: '2021', detail: 'Grade C' },
];

export const languages = [
  { name: 'Khmer', level: 'Fluent' },
  { name: 'English', level: 'Intermediate' },
];

export const workApproach = [
  { title: 'Plan clearly', detail: 'Break the problem into focused, practical steps.' },
  { title: 'Work together', detail: 'Keep communication open and progress visible.' },
  { title: 'Improve continuously', detail: 'Refine details and learn from every build.' },
];

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Building the interfaces people actually use.',
    items: [
      { name: 'React.js', level: 'Comfortable' },
      { name: 'JavaScript', level: 'Comfortable' },
      { name: 'HTML5', level: 'Strong' },
      { name: 'CSS3', level: 'Strong' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'APIs, auth, and the logic that runs behind them.',
    items: [
      { name: 'Java', level: 'Strong' },
      { name: 'Spring Boot', level: 'Comfortable' },
      { name: 'PHP', level: 'Comfortable' },
      { name: 'JWT Authentication', level: 'Comfortable' },
      { name: 'Hibernate / JPA', level: 'Comfortable' },
    ],
  },
  {
    id: 'data-tools',
    label: 'Data & Tools',
    description: 'Where the data lives, and how the work ships.',
    items: [
      { name: 'MySQL', level: 'Comfortable' },
      { name: 'REST APIs', level: 'Comfortable' },
      { name: 'Git & GitHub', level: 'Comfortable' },
      { name: 'Postman', level: 'Comfortable' },
    ],
  },
];

export const projects = [
  {
    id: 'movieflix',
    name: 'MovieFlix REST API',
    tech: ['Java', 'Spring Boot', 'MySQL', 'JWT', 'Hibernate'],
    description: 'A layered REST API for browsing and managing a movie catalog, secured end to end.',
    features: [
      'Layered architecture with the DTO pattern',
      'Spring Security + JWT authentication',
      'Global exception handling with @ControllerAdvice',
      'JPA/Hibernate persistence over MySQL',
      'Input validation and safe error responses',
      'Tested with Postman, versioned with Git',
    ],
    link: { label: 'github.com/yanpich/movieflix', url: 'https://github.com/yanpich/movieflix', icon: 'github' },
  },
  {
    id: 'auto-spare-part',
    name: 'Auto Spare Part Car',
    tech: ['Java', 'HTML', 'CSS', 'JavaScript', 'Spring Boot','React', 'MySQL',],
    description: 'A full stack e-commerce platform for browsing and ordering vehicle spare parts.',
    features: [
      'Frontend built with HTML, CSS and JavaScript',
      'Java backend with a MySQL database',
      'Shopping cart and product search',
      'Admin panel for inventory management',
    ],
    link: { label: 'github.com/yanpich/Auto-Spare-Part-Car', url: 'https://github.com/yanpich/Auto-Spare-Part-Car', icon: 'github' },
  },
  {
    id: 'wooxtravel',
    name: 'WooxTravel',
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    description: 'A tour booking platform covering both the customer-facing site and admin tools.',
    features: [
      'End-to-end tour booking flow',
      'PHP + MySQL backend',
      'HTML/CSS/JS frontend',
      'Admin management dashboard',
    ],
    link: { label: 'yanpich.com/wooxtravel', url: 'https://yanpich.com/wooxtravel', icon: 'globe' },
  },
  {
    id: 'tour-trip-backend',
    name: 'Tour Trip Backend',
    tech: ['Java', 'Spring Boot', 'Maven'],
    description: 'A Java Spring backend for a tour-trip platform, structured for maintainable travel application services.',
    features: [
      'Spring Boot application architecture',
      'Java backend services for tour-trip workflows',
      'Maven-based project and dependency management',
      'Organized source structure for scalable development',
    ],
    link: {
      label: 'github.com/NalenSrin123/tour-trip-back-sun-2-spring',
      url: 'https://github.com/NalenSrin123/tour-trip-back-sun-2-spring',
      icon: 'github',
    },
  },
];

export const socialLinks = [
  { label: 'GitHub', url: 'https://github.com/yanpich', icon: 'github' },
  { label: 'Facebook', url: 'https://www.facebook.com/@yanpich99', icon: 'facebook' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@yanpich99', icon: 'tiktok' },
];
