/**
 * All projects. The page lists the ones in `featured` first, in that order,
 * then the rest in the order below.
 *
 * `description` of the first eight is the resume's wording. The rest, and every
 * `tech` list, come from the projects' own code and documentation or from the
 * fuller edition of the resume. Don't add a technology, number or link that
 * can't be pointed to in one of those.
 */

export const categories = [
  "Enterprise",
  "AI & ML",
  "Full Stack",
  "Cloud & DevOps",
] as const;

export type Category = (typeof categories)[number];

type Entry = {
  id: string;
  name: string;
  kind: string;
  categories: readonly Category[];
  /** Still being worked on. */
  current?: boolean;
  /** One line for the card. */
  summary: string;
  description: string;
  highlights?: readonly string[];
  /** The best known first: a card shows only the first few. */
  tech: readonly string[];
  links?: readonly { label: string; href: string }[];
};

export const projects = [
  {
    id: "beetloop",
    name: "Beetloop",
    kind: "Procurement & Enterprise Management",
    categories: ["Enterprise", "Full Stack"],
    current: true,
    summary:
      "Procurement workflows for onboarding, RFQ, inventory and project management.",
    description:
      "Developing enterprise workflows across onboarding, RFQ, inventory, product and services, and project management. Working on React interfaces, backend API integration, module testing, and deployment support.",
    highlights: [
      "Buyer and vendor onboarding",
      "RFQ, inventory, and product and services modules",
      "Approval workflows with role-based access",
      "Dashboards and REST API integrations",
    ],
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Spring Boot",
      "Hibernate",
      "RTK Query",
      "Oracle",
    ],
  },
  {
    id: "mirador",
    name: "Mirador AI",
    kind: "AI Video Analytics",
    categories: ["AI & ML"],
    summary: "Web interfaces and dashboards for AI-powered video analytics.",
    description:
      "Contributed to web application interfaces for AI-powered video analytics, including dashboard components and integration with application services.",
    highlights: [
      "Live monitoring and incident detection views",
      "Camera management and event logs",
    ],
    tech: ["React.js", "TypeScript", "Spring Boot", "AI APIs", "ECharts"],
  },
  {
    id: "twilio",
    name: "Twilio AI",
    kind: "AI Voice Calling",
    categories: ["AI & ML", "Full Stack"],
    summary: "Interfaces and integration workflows for AI-based voice calling.",
    description:
      "Contributed to application interfaces and integration workflows for an AI-based voice calling solution.",
    highlights: [
      "Call history and analytics dashboards",
      "Agent monitoring and notifications",
      "Twilio APIs and webhooks",
    ],
    tech: ["React.js", "Node.js", "Spring Boot", "Twilio APIs", "Webhooks"],
  },
  {
    id: "traqops",
    name: "TraqOps",
    kind: "CMRL & BMRL Operations Monitoring",
    categories: ["Enterprise", "Full Stack"],
    summary:
      "Operational monitoring and management interfaces for CMRL and BMRL.",
    description:
      "Worked on application features and user interfaces for operational monitoring and management workflows.",
    highlights: [
      "Asset management and inspections",
      "Maintenance scheduling and incident tracking",
      "Dashboards, reports and approvals",
    ],
    tech: ["React.js", "TypeScript", "Spring Boot", "REST APIs"],
  },
  {
    id: "plato",
    name: "PLATO",
    kind: "Enterprise Components & Integrations",
    categories: ["Enterprise", "Full Stack"],
    summary:
      "Reusable components and backend integration for an enterprise application.",
    description:
      "Contributed to frontend application development, reusable components, and integration of backend services.",
    tech: ["React.js", "Next.js", "TypeScript", "Spring Boot", "MongoDB"],
  },
  {
    id: "toss",
    name: "TOSS",
    kind: "Croma Business Workflows",
    categories: ["Enterprise"],
    summary:
      "Business application interfaces and enterprise workflows for Croma.",
    description:
      "Worked on business application interfaces and frontend functionality for enterprise workflows.",
    tech: ["React.js", "TypeScript", "Redux Toolkit", "RTK Query", "Spring Boot"],
  },
  {
    id: "cogent",
    name: "Cogent AI",
    kind: "AI Application Development",
    categories: ["AI & ML"],
    summary:
      "Web development and feature integration for an AI-focused solution.",
    description:
      "Contributed to web application development and integration of application features for an AI-focused solution.",
    highlights: [
      "Dashboards, charts and filters",
      "Reusable visualization components",
    ],
    tech: ["React.js", "TypeScript", "Spring Boot", "MongoDB", "ECharts"],
  },
  {
    id: "healthcare",
    name: "Healthcare Applications",
    kind: "Healthcare Dashboards & Integrations",
    categories: ["Enterprise", "Full Stack"],
    summary:
      "Interfaces, dashboards, forms and API-integrated features across projects.",
    description:
      "Developed and maintained healthcare-related web application interfaces, dashboards, forms, and API-integrated features across multiple projects.",
    highlights: [
      "Patient registration and appointments",
      "Medical records and reporting",
    ],
    tech: ["React.js", "TypeScript", "JavaScript", "Spring Boot", "REST APIs"],
  },
  {
    id: "talentflow",
    name: "TalentFlow AI",
    kind: "AI Resume Analysis & Scoring",
    categories: ["AI & ML", "Full Stack"],
    summary:
      "Scores a resume out of 100, explains every lost point and compares each new version.",
    description:
      "Checks a PDF or Word resume the way applicant tracking systems read it, scores it out of 100 and explains every lost point. Fix the resume, upload it again and compare the versions. The score comes from fixed rules; AI suggests better wording and never changes it.",
    highlights: [
      "Scoring in eight categories, with a checklist of improvements",
      "Version history and comparison",
      "Optional match against a job description",
      "Mock interviews, career roadmaps and cover letters",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Google Gemini",
    ],
    links: [
      {
        label: "Open TalentFlow AI",
        href: "https://talentflow-interview-ai.netlify.app/",
      },
      {
        label: "View the code",
        href: "https://github.com/selva-personal/talentflow-ai",
      },
    ],
  },
  {
    id: "attendance",
    name: "AI Attendance & PPE Detection",
    kind: "Face Recognition & PPE Monitoring",
    categories: ["AI & ML", "Full Stack"],
    summary:
      "Attendance from face recognition, with hard hat and safety vest checks on live cameras.",
    description:
      "A workplace platform that records attendance from face recognition on cameras and checks for protective equipment on live video. It works out shifts, late arrivals and time outside, and gives HR one dashboard to review it all.",
    highlights: [
      "Face detection and recognition on webcams and IP cameras",
      "Detection of hard hats, safety vests, masks, gloves and goggles",
      "Shifts, overtime and corrections with an audit trail",
      "Reports in CSV, Excel and PDF",
    ],
    tech: [
      "Next.js",
      "Python",
      "OpenCV",
      "Spring Boot",
      "MongoDB",
      "FastAPI",
      "ONNX Runtime",
    ],
  },
  {
    id: "studyplaze",
    name: "Studyplaze",
    kind: "CBSE Educational Learning Platform",
    categories: ["Full Stack"],
    summary:
      "Short, narrated video lessons for CBSE Class 10 Science and Maths.",
    description:
      "Learning content for CBSE Class 10 students. Short narrated videos explain Science and Maths chapter by chapter, from the activities to the answers of the exercises.",
    highlights: [
      "Lessons organised by subject and chapter",
      "Animated diagrams and 3D scenes",
      "Captions alongside the videos",
      "An automated pipeline from script to finished video",
    ],
    tech: ["Python", "Node.js", "Blender", "Git LFS"],
  },
  {
    id: "vidai",
    name: "VidAI",
    kind: "Video Management & Cloud Infrastructure",
    categories: ["Cloud & DevOps"],
    summary: "Organises, uploads and verifies a video library in cloud storage.",
    description:
      "Video management and the cloud storage behind it. Videos and captions are organised by subject and chapter, uploaded with scripts, and checked file by file against the originals.",
    highlights: [
      "Uploads that never overwrite an existing file",
      "Size and checksum verification after every upload",
    ],
    tech: ["Cloudflare R2", "Python", "S3 API"],
  },
  {
    id: "cloud",
    name: "AWS / Azure Cloud Infrastructure",
    kind: "Cloud & DevOps",
    categories: ["Cloud & DevOps"],
    summary: "Hosting, CI/CD pipelines and release support for web applications.",
    description:
      "Cloud and release work for web applications on AWS and Azure, from CI/CD pipelines to support after a release.",
    highlights: [
      "Production deployments on AWS EC2",
      "Jenkins CI/CD pipelines",
      "Build troubleshooting and production support",
    ],
    tech: ["AWS EC2", "Azure", "Jenkins", "CI/CD"],
  },
  {
    id: "vigilon",
    name: "Vigilon",
    kind: "Employee Activity & Operations Tracking",
    categories: ["Enterprise"],
    summary:
      "One dashboard for daily activity, team performance and project health.",
    description:
      "A frontend operations dashboard for managers and team leads. It brings daily work logs, team performance, project health and developer activity together, with filters and reports.",
    highlights: [
      "Key figures, charts and an attendance heatmap",
      "Views for teams, employees and projects",
      "A daily activity log with filtering and sorting",
      "Reports by team, employee, project or day",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "Recharts",
    ],
  },
  {
    id: "dass",
    name: "Dass Portfolio",
    kind: "Developer Portfolio",
    categories: ["Full Stack"],
    summary:
      "Portfolio website of a UI/UX designer and animator, with a timeline, a work gallery and a resume page.",
    description:
      "Portfolio website of a UI/UX designer and animator, with an experience timeline, a showreel, galleries of design and animation work, and an online resume.",
    tech: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "tamil",
    name: "Tamil MakeOver Studio",
    kind: "Web Application",
    categories: ["Full Stack"],
    summary:
      "Website for a makeup studio in Chennai, with services, testimonials and enquiries.",
    description:
      "Website for a makeup studio in Chennai. It presents the services and testimonials, takes enquiries through WhatsApp, and carries the structured data search engines read.",
    tech: ["React.js", "JavaScript", "Vite", "React Router"],
  },
  {
    id: "entitleguard",
    name: "EntitleGuard",
    kind: "Builder Frontend Application",
    categories: ["Enterprise"],
    summary:
      "Builder application screens, from onboarding and eligibility to budgets and approvals.",
    description:
      "Frontend of a builder application, covering onboarding, eligibility, planning, budget estimation, document management and approval workflows.",
    highlights: ["Dynamic calculations", "Reusable forms"],
    tech: ["React.js", "TypeScript", "REST APIs"],
  },
  {
    id: "anpr",
    name: "ANPR",
    kind: "Automatic Number Plate Recognition",
    categories: ["AI & ML", "Full Stack"],
    summary:
      "Vehicle monitoring with number plate recognition, history, alerts and reports.",
    description:
      "A vehicle monitoring platform built around automatic number plate recognition. Its dashboards cover camera integration, vehicle history, search, alerts, reports and analytics.",
    highlights: [
      "Vehicle monitoring dashboards",
      "Camera integration",
      "Vehicle history and search",
      "Alerts, reports and analytics",
    ],
    tech: ["React.js", "Spring Boot", "Hibernate", "REST APIs", "ECharts"],
  },
] as const satisfies readonly Entry[];

export type ProjectId = (typeof projects)[number]["id"];
export type Project = Entry & { id: ProjectId };

/** Shown before "View all": the first two get the large cards. */
export const featured: readonly ProjectId[] = [
  "beetloop",
  "talentflow",
  "attendance",
  "studyplaze",
  "anpr",
  "vigilon",
];
