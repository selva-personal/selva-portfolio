/**
 * The resume, as data. It follows public/resume/Selvakumar-S-Resume.pdf; when
 * that changes, change this too. Don't add numbers, clients or stacks the PDF
 * doesn't list. The README names the few sentences written outside this file.
 */

export const profile = {
  name: "Selvakumar",
  titles: ["Senior Software Engineer", "Senior Frontend Developer"],
  location: "Chennai, India",
  experience: "6+ years",
  email: "selvakumarbcask72000@gmail.com",
  linkedin: "https://linkedin.com/in/selvakumar-dev",
  github: "https://github.com/selva-personal",
  resumePath: "/resume/Selvakumar-S-Resume.pdf",
  openTo: ["Senior Frontend Developer", "Senior Software Engineer"],
} as const;

/** The skills table, in the resume's own groups and order. */
export const skillGroups = [
  {
    name: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
    ],
  },
  { name: "State management", items: ["Redux Toolkit", "RTK Query"] },
  {
    name: "UI technologies",
    items: ["Tailwind CSS", "Bootstrap", "Ant Design", "Material UI"],
  },
  {
    name: "Backend",
    items: [
      "Java 17",
      "Spring Boot",
      "Hibernate",
      "JPA",
      "Node.js",
      "Express.js",
    ],
  },
  {
    name: "API and security",
    items: ["REST APIs", "JWT Authentication", "Role-Based Access Control"],
  },
  { name: "Databases", items: ["PostgreSQL", "Oracle", "MySQL", "MongoDB"] },
  {
    name: "Tools and platforms",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Postman",
      "Swagger",
      "Maven",
      "Jenkins",
      "AWS EC2",
    ],
  },
  {
    name: "Testing and practices",
    items: ["JUnit", "Mockito", "SonarQube", "Agile", "Scrum", "CI/CD"],
  },
] as const;

/** The ten shown as cards. `icon` is a file in public/icons. */
export const topSkills = [
  { name: "React.js", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Redux", icon: "redux" },
  { name: "Java 17", icon: "java" },
  { name: "Spring Boot", icon: "spring" },
  { name: "Node.js", icon: "nodejs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "AWS EC2", icon: "aws" },
  { name: "Git", icon: "git" },
] as const;

/** Newest first. */
export const roles = [
  {
    id: "mindbridges-senior",
    company: "MindBridges Technologies",
    title: "Senior Software Engineer",
    location: "Chennai, India",
    period: "Apr 2025 – Present",
    points: [
      "Develop and maintain enterprise applications using React.js, Next.js, TypeScript, and Java Spring Boot.",
      "Build reusable UI components, dynamic forms, dashboards, and business workflows using modern frontend technologies.",
      "Integrate REST APIs and manage application state using Redux Toolkit and RTK Query.",
      "Work on enterprise modules including onboarding, RFQ, inventory, product and services, and project management.",
      "Handle debugging, performance optimization, code reviews, production support, and application releases.",
    ],
  },
  {
    id: "encipher",
    company: "ENCIPHER HEALTH Inc.",
    title: "Frontend Developer",
    location: "India",
    period: "Mar 2024 – Apr 2025",
    points: [
      "Developed responsive healthcare application interfaces using React.js, JavaScript, and TypeScript.",
      "Created reusable components, dashboards, multi-step forms, and interactive data visualizations.",
      "Integrated REST APIs and implemented state management, form validation, and authentication workflows.",
      "Collaborated with backend developers, QA teams, and designers to deliver application features.",
    ],
  },
  {
    id: "mindbridges",
    company: "MindBridges Technologies",
    title: "Software Engineer",
    location: "Chennai, India",
    period: "Jul 2020 – Mar 2024",
    points: [
      "Developed web application features using React.js, JavaScript, HTML5, CSS3, and Bootstrap.",
      "Built reusable components, responsive pages, dynamic forms, and dashboard interfaces.",
      "Integrated backend services developed using Java, Spring Boot, and Hibernate.",
      "Participated in debugging, testing, API integration, and application maintenance.",
    ],
  },
] as const;

/**
 * `summary` and `tags` condense `description`, which is the resume's wording.
 * The resume doesn't list a stack per project, so neither do the tags: add one
 * only when the PDF does. The first four are the featured cards.
 */
export const projects = [
  {
    id: "beetloop",
    name: "Beetloop",
    kind: "Enterprise procurement platform",
    current: true,
    summary:
      "Procurement workflows for onboarding, RFQ, inventory and project management.",
    tags: ["React", "APIs", "Testing"],
    description:
      "Developing enterprise workflows across onboarding, RFQ, inventory, product and services, and project management. Working on React interfaces, backend API integration, module testing, and deployment support.",
  },
  {
    id: "mirador",
    name: "Mirador AI",
    kind: "Video analytics platform",
    current: false,
    summary:
      "Web interfaces and dashboards for AI-powered video analytics.",
    tags: ["Video analytics", "Dashboards"],
    description:
      "Contributed to web application interfaces for AI-powered video analytics, including dashboard components and integration with application services.",
  },
  {
    id: "twilio",
    name: "Twilio AI",
    kind: "Voice calling platform",
    current: false,
    summary:
      "Interfaces and integration workflows for AI-based voice calling.",
    tags: ["Voice AI", "Integrations"],
    description:
      "Contributed to application interfaces and integration workflows for an AI-based voice calling solution.",
  },
  {
    id: "traqops",
    name: "TraqOps",
    kind: "CMRL / BMRL",
    current: false,
    summary:
      "Operational monitoring and management interfaces for CMRL and BMRL.",
    tags: ["Monitoring", "Operations"],
    description:
      "Worked on application features and user interfaces for operational monitoring and management workflows.",
  },
  {
    id: "plato",
    name: "PLATO",
    kind: "Enterprise application",
    current: false,
    summary:
      "Reusable components and backend integration for an enterprise application.",
    tags: ["Components", "Integrations"],
    description:
      "Contributed to frontend application development, reusable components, and integration of backend services.",
  },
  {
    id: "toss",
    name: "TOSS",
    kind: "Croma",
    current: false,
    summary:
      "Business application interfaces and enterprise workflows for Croma.",
    tags: ["Frontend", "Workflows"],
    description:
      "Worked on business application interfaces and frontend functionality for enterprise workflows.",
  },
  {
    id: "cogent",
    name: "Cogent AI",
    kind: null,
    current: false,
    summary:
      "Web development and feature integration for an AI-focused solution.",
    tags: ["AI", "Integrations"],
    description:
      "Contributed to web application development and integration of application features for an AI-focused solution.",
  },
  {
    id: "healthcare",
    name: "Healthcare applications",
    kind: null,
    current: false,
    summary:
      "Interfaces, dashboards, forms and API-integrated features across projects.",
    tags: ["Dashboards", "Forms", "APIs"],
    description:
      "Developed and maintained healthcare-related web application interfaces, dashboards, forms, and API-integrated features across multiple projects.",
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];

export const contributions = [
  "Developed reusable and maintainable frontend components for enterprise applications.",
  "Integrated RESTful APIs and handled application state, authentication, and role-based access workflows.",
  "Built responsive dashboards, dynamic forms, and data-driven user interfaces.",
  "Improved application usability through debugging, optimization, and code quality practices.",
  "Collaborated with backend, QA, and product teams throughout development and release cycles.",
] as const;

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Kalasalingam University",
  period: "2017 – 2020",
} as const;

export const awards = [
  "One Year Excellence Award",
  "Above and Beyond Award",
  "Together We Rise Award",
] as const;
