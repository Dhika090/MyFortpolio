import {
  IAwardOrLeadership,
  IEducation,
  IExperience,
  IProfile,
  IProject,
  IService,
  ISkillGroup,
} from "./type";
import { RiLayout4Line, RiDatabase2Line } from "react-icons/ri";
import { FaServer } from "react-icons/fa";
import { VscVerified } from "react-icons/vsc";

export const profile: IProfile = {
  name: "Andika Bagus Pambudi",
  firstName: "Andika",
  lastName: "Bagus Pambudi",
  role: "Full-Stack Software Engineer",
  headline: "React / TypeScript • Laravel • .NET",
  availability: "Open to Remote Global",
  location: "Depok, Indonesia",
  email: "andikabaguspambudi09@gmail.com",
  phone: "+62 896-7788-0780",
  phoneHref: "tel:+6289677880780",
  linkedin: "https://www.linkedin.com/in/andika-bagus-pambudi",
  github: "https://github.com/Dhika090",
  portfolioUrl: "https://my-fortpolio-andika.vercel.app",
  cvPath: "/CV_Andika_Bagus_Pambudi.pdf",
  cvDownloadName: "CV_Andika_Bagus_Pambudi.pdf",
  summary:
    "Full-Stack Software Engineer experienced in building scalable web applications and enterprise operational systems using React, TypeScript, .NET, and Laravel. Proven track record delivering high-reliability solutions for major organizations including PGN, MUF Bank Mandiri, and Home Credit Indonesia, with strong expertise in relational database optimization (SQL Server, PostgreSQL, MySQL) and responsive UI architecture.",
};

export const trustedOrganizations: { name: string; role: string }[] = [
  { name: "PGN (OMM - MESI)", role: ".NET & SQL Server" },
  { name: "MUF Bank Mandiri", role: "Laravel & React.js" },
  { name: "Home Credit Indonesia", role: "Java Spring Boot" },
  { name: "Bapanas Indonesia", role: "Laravel & MySQL" },
];

export const services: IService[] = [
  {
    Icon: FaServer,
    title: "Enterprise Backend Systems",
    about:
      "Architecting maintainable backend services and RESTful APIs with .NET, Laravel, and Java Spring Boot for operational data platforms, risk workflows, and audit automation.",
    tags: [".NET", "Laravel", "Spring Boot", "REST API"],
  },
  {
    Icon: RiLayout4Line,
    title: "Frontend & Interactive UI",
    about:
      "Building responsive, scalable web applications and interactive data grids using React.js, TypeScript, Angular, and Tabulator.js with code splitting and Redux state management.",
    tags: ["React.js", "TypeScript", "Tabulator.js", "Redux"],
  },
  {
    Icon: RiDatabase2Line,
    title: "Relational Database Tuning",
    about:
      "Designing normalized schemas and optimizing large operational datasets across SQL Server, PostgreSQL, and MySQL via targeted indexing, query caching, and execution plan analysis.",
    tags: ["SQL Server", "PostgreSQL", "MySQL", "Query Tuning"],
  },
  {
    Icon: VscVerified,
    title: "Testing, DevOps & Agile",
    about:
      "Ensuring production reliability through JUnit unit and integration testing, code reviews, Docker, CI/CD pipelines, and cross-functional collaboration in Agile/Scrum teams.",
    tags: ["Docker", "CI/CD", "JUnit", "Agile/Scrum"],
  },
];

export const skillGroups: ISkillGroup[] = [
  {
    category: "Languages",
    items: [
      "JavaScript",
      "TypeScript",
      "C#",
      "PHP",
      "Java",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Redux",
      "Angular",
      "Ionic",
      "Tabulator.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: [".NET", "Laravel", "Java Spring Boot", "RESTful APIs"],
  },
  {
    category: "Databases & Tuning",
    items: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Indexing",
      "Query Caching",
      "Execution Plan Analysis",
    ],
  },
  {
    category: "DevOps & Practices",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "Jira",
      "CI/CD",
      "Unit & Integration Testing (JUnit)",
      "Agile/Scrum",
    ],
  },
];

export const experiences: IExperience[] = [
  {
    id: "pgn",
    role: "Software Developer",
    company: "PGN (OMM - MESI)",
    period: "Mar 2025 – Present",
    isCurrent: true,
    highlights: [
      "Architect and develop backend services using .NET and SQL Server for the Tabulator Miracle operational data management platform.",
      "Build interactive, responsive data grids and user workflows with Tabulator.js and JavaScript, streamlining data entry, advanced filtering, and multi-format export processes.",
      "Optimize SQL Server performance on large operational datasets through targeted indexing, query caching, and execution plan tuning.",
      "Partner with business stakeholders to translate operational requirements into maintainable technical solutions, ensuring high reliability via systematic testing and debugging.",
    ],
    techs: [".NET", "C#", "SQL Server", "Tabulator.js", "JavaScript"],
  },
  {
    id: "muf",
    role: "Software Engineer",
    company: "PT Vesperia",
    clientOrUnit: "Client: MUF Bank Mandiri",
    period: "Oct 2024 – Jan 2025",
    highlights: [
      "Engineered a Laravel backend powering operational risk workflows, including compliance incident tracking and automated audit report generation.",
      "Built dynamic, responsive front-end interfaces using React.js to improve usability for internal risk and compliance teams.",
      "Designed and tuned PostgreSQL schemas and complex reporting queries to ensure fast, reliable retrieval across growing audit records.",
    ],
    techs: ["Laravel", "PHP", "React.js", "PostgreSQL"],
  },
  {
    id: "home-credit",
    role: "Software Developer Intern (MSIB Batch 6)",
    company: "Home Credit Indonesia",
    clientOrUnit: "Opex",
    period: "Feb 2024 – Jun 2024",
    highlights: [
      "Developed internal IST backend modules using Java Spring Boot, supporting core operational workflows.",
      "Authored unit tests (JUnit) and integration tests to uphold code quality and reduce regression risk during module integration.",
      "Collaborated with cross-functional teams under Agile/Scrum (sprint planning, daily stand-ups) to diagnose system bottlenecks and implement performance improvements.",
    ],
    techs: ["Java Spring Boot", "JUnit", "SQL", "Agile/Scrum"],
  },
  {
    id: "bapanas",
    role: "Web Developer Intern",
    company: "Bapanas Indonesia (National Food Agency)",
    period: "Jun 2023 – Sep 2023",
    highlights: [
      "Designed and built a scalable service departure web application using Laravel and MySQL to digitize and streamline agency operational workflows.",
      "Maintained clean MVC architecture and contributed to shared team Git repositories following collaborative code quality standards.",
    ],
    techs: ["Laravel", "PHP", "MySQL", "Git"],
  },
  {
    id: "freelance",
    role: "Freelance Front-End & Mobile Developer",
    company: "Independent",
    period: "Jun 2020 – Jun 2022",
    highlights: [
      "Delivered responsive React.js web applications with reusable component libraries, optimizing runtime performance via code splitting, lazy loading, and Redux state management (Mar–Jun 2022).",
      "Built cross-platform mobile apps using Ionic and Angular with REST API integrations, iterating directly on client feedback in weekly reviews (Jun–Aug 2020).",
    ],
    techs: ["React.js", "Redux", "Ionic", "Angular", "REST API"],
  },
];

export const education: IEducation = {
  degree: "Bachelor of Informatics Engineering",
  institution: "Universitas Muhammadiyah Prof. Dr. Hamka (UHAMKA)",
  period: "Oct 2020 – Aug 2024",
  gpa: "3.53 / 4.00",
  thesis:
    "Academic Assignment Plagiarism Detection Using Natural Language Processing and Jaccard Similarity Algorithm",
};

export const leadershipAndAwards: IAwardOrLeadership[] = [
  {
    title: "Community Leader – Web Programming",
    period: "Oct 2022 – Jan 2023",
    description:
      "Led a developer community, designed curricula in HTML, CSS, JavaScript, and React, and hosted regular knowledge-sharing sessions.",
  },
  {
    title: "Communications Division (Div. IV) – HimaTI UHAMKA",
    period: "Oct 2021 – Sep 2022",
    description:
      "Managed the organization’s website, CMS, and digital communication channels.",
  },
  {
    title: "2nd Place – Robotic Embedded System Wall Follower",
    period: "Jan 2020",
    description: "Gunadarma University (Jabodetabek).",
  },
];

export const projects: IProject[] = [
  {
    id: 1,
    name: "Tabulator Miracle — Operational Data Platform",
    organization: "PGN (OMM - MESI)",
    period: "Mar 2025 – Present",
    category: ["Enterprise", "Full-Stack"],
    description:
      "Enterprise operational data management platform featuring interactive high-volume data grids, advanced filtering, and multi-format export workflows backed by tuned .NET services and SQL Server.",
    highlights: [
      "Architected .NET backend services and SQL Server data access layer.",
      "Built interactive Tabulator.js grids with multi-format exports and streamlined data entry.",
      "Tuned SQL Server performance using targeted indexing, query caching, and execution plan analysis.",
    ],
    key_techs: [".NET", "C#", "SQL Server", "Tabulator.js", "JavaScript"],
    isConfidential: true,
  },
  {
    id: 2,
    name: "Operational Risk & Audit Reporting Platform",
    organization: "PT Vesperia (Client: MUF Bank Mandiri)",
    period: "Oct 2024 – Jan 2025",
    category: ["Enterprise", "Full-Stack"],
    description:
      "Internal operational risk and compliance platform enabling incident tracking, audit trail management, and automated audit report generation for banking risk teams.",
    highlights: [
      "Engineered Laravel backend APIs for compliance incident workflows and automated report generation.",
      "Built responsive React.js interfaces tailored for internal risk and compliance analysts.",
      "Designed and optimized PostgreSQL schemas and reporting queries for growing audit datasets.",
    ],
    key_techs: ["Laravel", "React.js", "PostgreSQL", "REST API"],
    isConfidential: true,
  },
  {
    id: 3,
    name: "Internal IST Backend Modules",
    organization: "Home Credit Indonesia (Opex)",
    period: "Feb 2024 – Jun 2024",
    category: ["Enterprise"],
    description:
      "Core internal operational backend modules built with Java Spring Boot, backed by comprehensive JUnit unit and integration test coverage.",
    highlights: [
      "Developed internal IST backend modules supporting core operational workflows.",
      "Authored JUnit unit and integration tests to prevent regressions during module integration.",
      "Collaborated in Agile/Scrum sprints to diagnose bottlenecks and improve system throughput.",
    ],
    key_techs: ["Java Spring Boot", "JUnit", "SQL", "Agile/Scrum"],
    isConfidential: true,
  },
  {
    id: 4,
    name: "Service Departure Management System",
    organization: "Bapanas Indonesia (National Food Agency)",
    period: "Jun 2023 – Sep 2023",
    category: ["Full-Stack"],
    description:
      "Agency web application built to digitize and streamline official service departure workflows with structured MVC architecture and relational reporting.",
    highlights: [
      "Designed and implemented end-to-end service departure workflows using Laravel and MySQL.",
      "Maintained clean MVC architecture within shared team Git repositories.",
    ],
    key_techs: ["Laravel", "PHP", "MySQL", "MVC"],
    isConfidential: true,
  },
  {
    id: 5,
    name: "Pangandaran Mart — Regional E-Commerce",
    organization: "Freelance Client Project",
    period: "2023",
    image_path: "/image/pangandaranmart.jpg",
    deployed_url: "https://www.pengandaranmart.com/",
    github_url: "https://github.com/Dhika090/Pengandaran-Mart",
    category: ["Frontend"],
    description:
      "Responsive regional e-commerce storefront showcasing specialty culinary products from Pangandaran, tailored for local marketplace discovery and streamlined checkout.",
    highlights: [
      "Built modular React.js storefront components styled with Tailwind CSS.",
      "Optimized responsive layouts for mobile shoppers.",
    ],
    key_techs: ["React.js", "Tailwind CSS", "JavaScript"],
  },
  {
    id: 6,
    name: "Mojak — Multiplayer Tax Monopoly Game",
    organization: "Web Game Project",
    period: "2023",
    image_path: "/image/mojak.jpg",
    deployed_url: "https://www.mojak.id/#/",
    github_url: "https://github.com/Dhika090/monopoly-pajak",
    category: ["Frontend"],
    description:
      "Interactive multiplayer tax-education board game modeled after Monopoly, enabling real-time multi-user gameplay directly in the browser.",
    highlights: [
      "Implemented turn-based multiplayer game mechanics and interactive board UI.",
      "Bundled with Vite and Vue.js for fast client-side responsiveness.",
    ],
    key_techs: ["Vue.js", "Vite", "JavaScript"],
  },
  {
    id: 7,
    name: "Macrame Storefront E-Commerce",
    organization: "Academic Capstone Project",
    period: "2022",
    image_path: "/image/macrame.png",
    deployed_url: "https://meshop-dhika.vercel.app/",
    github_url: "https://github.com/Dhika090/eshop",
    category: ["Frontend"],
    description:
      "E-commerce web application built for browsing and purchasing handcrafted macrame collections with reusable UI components and cart state management.",
    highlights: [
      "Built reusable React.js component architecture with code splitting and lazy loading.",
      "Deployed production storefront to Vercel.",
    ],
    key_techs: ["React.js", "Redux", "CSS3"],
  },
  {
    id: 8,
    name: "Kanze Reload — Mobile PPOB App",
    organization: "Freelance Mobile Project",
    period: "2020",
    image_path: "/image/ionic1.png",
    deployed_url:
      "https://play.google.com/store/apps/details?id=com.kanze.reload.app",
    category: ["Mobile"],
    description:
      "Cross-platform Android PPOB (Payment Point Online Bank) mobile application published on Google Play, integrating RESTful payment APIs and customer-driven UI iterations.",
    highlights: [
      "Developed cross-platform mobile views with Ionic and Angular.",
      "Integrated live REST APIs for digital billing and reload transactions.",
    ],
    key_techs: ["Ionic", "Angular", "TypeScript", "REST API"],
  },
  {
    id: 9,
    name: "P3K Learning Classroom Portal",
    organization: "Freelance Web Project",
    period: "2023",
    image_path: "/image/kemendagri.jpg",
    category: ["Full-Stack"],
    description:
      "Web-based classroom and learning management portal developed for ministry civil-service exam (P3K) preparation and participant progress tracking.",
    highlights: [
      "Built server-rendered PHP classroom modules and structured user access flows.",
    ],
    key_techs: ["PHP", "MySQL", "HTML5", "CSS3"],
  },
];
