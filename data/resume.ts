/**
 * The resume, as data. It follows public/resume/Selvakumar-S-Resume.pdf; when
 * that changes, change this too. Don't add numbers, clients or stacks the PDF
 * doesn't list. The README names the few sentences written outside this file.
 * Projects are in projects.ts.
 */

export const profile = {
  name: "Selvakumar",
  titles: ["Senior Software Engineer", "Senior Frontend Developer"],
  location: "Chennai, India",
  experience: "6+ years",
  email: "selvakumarbcask72000@gmail.com",
  whatsapp: {
    display: "+91 8248941687",
    href: "https://wa.me/918248941687",
    message:
      "Hi Selvakumar, I visited your portfolio and would like to discuss a project opportunity.",
  },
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
    // The PDF still says "Frontend Developer".
    title: "Software Engineer",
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
