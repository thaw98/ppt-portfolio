export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const personalInfo = {
  name: 'Pyae Phyo Thaw',
  logoText: 'PPT',
  title: 'Software Engineer',
  subtitle: 'Software Engineer | Full-Stack Developer',
  tagline:
    "I'm Pyae Phyo Thaw - a passionate software engineer focused on building scalable solutions",
  location: 'Yangon, Myanmar',
  email: 'ppthaw1998@gmail.com',
  github: 'https://github.com/thaw98',
  linkedin: 'https://www.linkedin.com/in/pyae-phyo-thaw/',
}

export const aboutBio = [
  "I'm a software engineer with a strong focus on the Java and Spring ecosystem, building reliable server-side systems and full-stack products.",
  'I value clean architecture, testable code, and clear collaboration across design, development, and deployment.',
  "I'm always learning—whether it's new framework features, design patterns, or ways to make applications faster and easier to maintain.",
]

export const aboutPoints = [
  {
    title: 'Full-stack & backend focus',
    items: [
      'Full-stack developer with a strong backend focus.',
      'Designing and building robust server-side applications.',
    ],
    icon: 'fa-solid fa-server',
  },
  {
    title: 'Java & Spring ecosystem',
    items: [
      'Deep expertise in the Java + Spring stack.',
      'Spring Boot, Spring MVC, Spring Security, and Hibernate/JPA.',
    ],
    icon: 'fa-brands fa-java',
  },
  {
    title: 'Scalable architecture',
    items: [
      'Scalable architecture and clean code practices.',
      'Performance optimization for enterprise-grade systems.',
    ],
    icon: 'fa-solid fa-diagram-project',
  },
  {
    title: 'Continuous learning',
    items: [
      'Exploring new technologies and design patterns.',
      'Staying current with best engineering practices.',
    ],
    icon: 'fa-solid fa-lightbulb',
  },
]

export const skillCategories = [
  {
    title: 'Languages',
    icon: 'fa-solid fa-code',
    skills: [
      { name: 'Java', icon: 'fa-brands fa-java' },
      { name: 'JavaScript', icon: 'fa-brands fa-js' },
      { name: 'TypeScript', icon: 'fa-solid fa-code' },
      { name: 'MySQL', icon: 'fa-solid fa-database' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'fa-solid fa-palette',
    skills: [
      { name: 'HTML', icon: 'fa-brands fa-html5' },
      { name: 'CSS', icon: 'fa-brands fa-css3-alt' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind' },
      { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap' },
    ],
  },
  {
    title: 'Backend',
    icon: 'fa-solid fa-server',
    skills: [
      { name: 'Spring Boot', icon: 'fa-solid fa-leaf' },
      { name: 'Spring MVC', icon: 'fa-solid fa-server' },
      { name: 'Spring Security', icon: 'fa-solid fa-shield-halved' },
      { name: 'Hibernate', icon: 'fa-solid fa-database' },
      { name: 'JPA', icon: 'fa-solid fa-table' },
      { name: 'JSP', icon: 'fa-solid fa-file-code' },
      { name: 'Servlets', icon: 'fa-solid fa-bolt' },
      { name: 'RESTful API', icon: 'fa-solid fa-cubes' },
      { name: 'WebSocket', icon: 'fa-solid fa-plug' },
      { name: 'JSON', icon: 'fa-solid fa-code' },
    ],
  },
  {
    title: 'Tools',
    icon: 'fa-solid fa-wrench',
    skills: [
      { name: 'Git', icon: 'fa-brands fa-git-alt' },
      { name: 'GitHub', icon: 'fa-brands fa-github' },
      { name: 'Postman', icon: 'fa-solid fa-paper-plane' },
      { name: 'Apache Tomcat', icon: 'fa-solid fa-globe' },
      { name: 'Jaspersoft Studio', icon: 'fa-solid fa-chart-column' },
    ],
  },
]

export const projects = [
  {
    title: 'Employee Performance Management System',
    role: 'Team Project',
    secondaryRole: 'OJT Project',
    description:
      'Enterprise HR system designed to streamline and automate the entire employee performance lifecycle with comprehensive analytics and reporting.',
    features: [
      'KPI Management',
      '360 Feedback',
      'Continuous Performance Feedback',
      'Performance Rating System',
      'Appraisal Cycle',
      'Goal Setting',
      'Performance Improvement Plan (PIP)',
      'Reporting & Analytics',
    ],
    github: 'https://github.com/thaw98/employee-performance-management-system/',
    tags: ['Spring Boot', 'Java', 'Hibernate', 'MySQL'],
    featured: true,
  },
  {
    title: 'YouTube Clone (Spring Boot + JPA + OAuth2 + Stripe)',
    role: 'Solo Project',
    secondaryRole: 'OJT Project',
    description:
      'Full-featured video platform clone with secure authentication, subscription billing, and RESTful API design.',
    features: [
      'Secure authentication (JWT + OAuth2)',
      'Stripe subscription system',
      'RESTful APIs',
    ],
    github: 'https://github.com/thaw98',
    tags: ['Spring Boot', 'JPA', 'OAuth2', 'Stripe', 'JWT'],
    featured: false,
  },
  {
    title: 'YouTube Clone (Spring MVC + Hibernate)',
    role: 'Solo Project',
    secondaryRole: 'OJT Project',
    description:
      'Video platform clone built with a layered architecture approach using Spring MVC and Hibernate ORM integration.',
    features: [
      'Layered architecture (Controller, Service, DAO)',
      'Hibernate ORM integration',
      'Scalable backend design',
    ],
    github: 'https://github.com/thaw98',
    tags: ['Spring MVC', 'Hibernate', 'Java'],
    featured: false,
  },
  {
    title: 'YouTube Clone (Servlet-Based)',
    role: 'Solo Project',
    secondaryRole: 'OJT Project',
    description:
      'Foundational video streaming application built with Java Servlets and JSP following the MVC pattern.',
    features: [
      'Java Servlets + JSP',
      'MVC architecture',
      'Session management and streaming',
    ],
    github: 'https://github.com/thaw98',
    tags: ['Servlets', 'JSP', 'Java'],
    featured: false,
  },
  {
    title: 'Blood Donation Management System',
    role: 'Team Project',
    secondaryRole: 'JWD-64 Project',
    secondaryRoleTone: 'amber',
    description:
      'A platform connecting blood donors and receivers with hospital-linked matching, request workflows, and donor certification.',
    features: [
      'Donor search and registration',
      'Receiver search and registration',
      'Blood request management system',
      'Urgent blood request fulfillment',
      'Hospital-connected donor–receiver matching system',
      'Donor certificate issuance',
    ],
    github: 'https://github.com/thaw98',
    tags: ['Java', 'Spring Boot', 'MySQL'],
    featured: false,
  },
]

export const education = [
  {
    degree: 'BSc (Hons) Computer Science',
    institution: 'Coventry University',
    location: 'United Kingdom',
    startYear: 2018,
    endYear: 2021,
    icon: 'fa-solid fa-graduation-cap',
  },
  {
    degree: 'Diploma in InfoComm Technology',
    institution: 'PSB Academy',
    location: 'Singapore',
    startYear: 2017,
    endYear: 2018,
    icon: 'fa-solid fa-award',
  },
]
