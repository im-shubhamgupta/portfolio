/* Personal portfolio configuration — edit this file to update site content */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

const PUBLIC = process.env.PUBLIC_URL || "";
const IS_PRODUCTION = process.env.NODE_ENV === "production";
const RESUME_DRIVE_LINK =
  "https://drive.google.com/file/d/1dlE0FpIMPZ3bCXYnGK3du8jyad8Q2SGY/view?usp=sharing";

const splashScreen = {
  enabled: false,
  animation: splashAnimation,
  duration: 1200
};

const illustration = {
  animated: false
};

const greeting = {
  username: "Shubham Gupta",
  title: "Shubham Gupta",
  roleTitle: "AI-Enabled Backend Engineer",
  roleBadge: "Backend · SaaS · LLM Applications",
  subTitle:
    "4.5+ years building scalable APIs and SaaS backends with Laravel, Node.js, MySQL, and DynamoDB — now integrating **LLMs, embeddings, and AI-powered workflows** into production products.",
  profileImage: `${PUBLIC}/shubham/sg-white-bg.png`,
  email: "shubhamkumargupta8@gmail.com",
  phone: "+91 7004083341",
  // Live: /api/resume serves the Google Doc's resume tab as a PDF (see api/resume.js).
  // Local `npm start` has no /api, so it uses the Drive copy instead.
  resumeLink: IS_PRODUCTION ? "/api/resume" : RESUME_DRIVE_LINK,
  resumeDownloadLink: IS_PRODUCTION ? "/api/resume?download=1" : undefined,
  displayGreeting: true
};

const aboutSection = {
  display: true,
  title: "About Me",
  summaryTitle: "Professional Summary",
  paragraphs: [
    "**AI-Enabled Backend Engineer** with 4.5+ years of experience building scalable web and SaaS applications. Specialized in Laravel, PHP, Node.js, and API-driven systems with strong focus on clean architecture, performance, and secure integrations.",
    "Experienced in marketplace platforms, CRM systems, e-commerce backends, and education SaaS — from database design to production deployment. Now bringing **AI** into the backend: integrating **LLM APIs**, building **embedding-based semantic search**, and using **AI-assisted development** to ship faster with better quality."
  ],
  stats: [
    {value: "4.5+", label: "Years Experience"},
    {value: "10+", label: "Products & Projects"},
    {value: "10+", label: "Core Technologies"},
    {value: "Up to 30%", label: "Faster Response Times"}
  ],
  coreTechnologies: [
    "PHP",
    "Laravel",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MySQL",
    "MariaDB",
    "DynamoDB",
    "REST APIs",
    "AWS",
    "Docker",
    "Git"
  ],
  aiTitle: "AI & LLM Engineering",
  aiTechnologies: [
    "LLM Applications",
    "Embeddings & Vector Search",
    // Hidden until the user is ready to show RAG again:
    // "RAG (Retrieval-Augmented Generation)",
    "OpenAI, Claude & Gemini APIs",
    "MCP (Model Context Protocol)",
    "MariaDB Vector Search",
    "Prompt Engineering",
    "Structured Outputs & Function Calling",
    "AI-Assisted Development",
    "AI-Generated Docs & VAPT Reports"
  ],
  keyExpertise: [
    "SaaS backend development & multi-tenant workflows",
    "REST API design & third-party integrations",
    "MySQL schema design & query optimization",
    "DynamoDB & cloud-ready data modeling",
    "Node.js microservices & modular Laravel architecture",
    "Authentication, webhooks & payment gateways",
    "Scalable architecture & system maintainability",
    "**LLM-powered features & AI integration** into existing products",
    // RAG hidden for now; restore: "**Embeddings, semantic search & RAG pipelines**",
    "**Embeddings & semantic search**",
    "**AI-assisted development** & workflow automation"
  ]
};

const socialMediaLinks = {
  github: "https://github.com/im-shubhamgupta",
  linkedin: "https://www.linkedin.com/in/shubham-gupta-200761191",
  gmail: "shubhamkumargupta8@gmail.com",
  display: true
};

const skillsSection = {
  title: "Technical Expertise",
  subTitle: "AI-ENABLED BACKEND ENGINEERING · SAAS · LLM APPLICATIONS",
  skills: [
    emoji(
      "Design and ship scalable REST APIs, background jobs, and domain-driven backend modules"
    ),
    emoji(
      "Build and maintain SaaS products — auth, billing hooks, admin workflows, and integrations"
    ),
    emoji(
      "Model data in MySQL and DynamoDB with performance, consistency, and migration discipline"
    ),
    emoji(
      "Integrate LLMs, embeddings, and RAG into backend services for smarter product capabilities"
    )
  ],
  softwareSkills: [
    {skillName: "Laravel", fontAwesomeClassname: "fab fa-laravel"},
    {skillName: "PHP", fontAwesomeClassname: "fab fa-php"},
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "Node.js", fontAwesomeClassname: "fab fa-node"},
    {skillName: "Express", fontAwesomeClassname: "fas fa-server"},
    {skillName: "MySQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "DynamoDB", fontAwesomeClassname: "fab fa-aws"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "Docker", fontAwesomeClassname: "fab fa-docker"},
    {skillName: "AWS", fontAwesomeClassname: "fab fa-aws"}
  ],
  display: false
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "NIELIT",
      logo: require("./assets/images/logo/nielit-logo.webp"),
      subHeader: "O Level — Information Technology",
      duration: "2021 – 2022",
      desc: "Foundation in IT with 71% — strengthened fundamentals in computing and software concepts."
    },
    {
      schoolName: "Vinoba Bhave University",
      logo: require("./assets/images/logo/vbu-logo.png"),
      subHeader: "Bachelor's Degree (Commerce)",
      duration: "2014 – 2017",
      desc: "Bachelor's in Commerce with 69% from Hazaribagh, Jharkhand."
    }
  ]
};

const techStack = {
  viewSkillBars: false,
  title: "Core Proficiency",
  experience: [
    {Stack: "Laravel / PHP", progressPercentage: "95%"},
    {Stack: "Node.js / Express.js", progressPercentage: "85%"},
    {Stack: "MySQL", progressPercentage: "90%"},
    {Stack: "DynamoDB", progressPercentage: "75%"},
    {Stack: "API Design & System Architecture", progressPercentage: "88%"},
    {Stack: "LLM Applications & AI Integration", progressPercentage: "75%"}
  ],
  displayCodersrank: false
};

const workExperiences = {
  display: true,
  title: "Experience",
  subtitle:
    "Building backend systems and SaaS features for product teams across industries.",
  experience: [
    {
      role: "PHP Developer (AI-Enabled Backend)",
      company: "Talentrack",
      companylogo: require("./assets/images/logo/talentrack-logo.avif"),
      href: "https://talentrack.in",
      date: "February 2025 – Present",
      desc: "Backend developer on a content marketplace CRM connecting brands, agencies, and artists — architecture, security, and **AI integration**.",
      descBullets: [
        "Integrated **LLM-powered services** (**OpenAI, Claude, Gemini**) for **content generation, AI seller recommendations, vendor matching, scoring, and rationale generation**",
        "Built a **Gemini-based AI WhatsApp assistant** that automates creator outreach, with **guardrails** and **human escalation**",
        "Built an **AI assistant for the CRM** that answers team questions in plain language by fetching the relevant data",
        "Built **MCP (Model Context Protocol) tools** that connect Talentrack's marketplace data to **Claude**, including **Claude Artifacts**",
        "Built **embedding-based semantic search** using **OpenAI embeddings** and **MariaDB vector storage**, ranked by cosine similarity with category, location, and expertise filters",
        "Member of the backend code-review team, reviewing **AI-generated code** for correctness, security, and maintainability before release",
        "Designed a **modular Laravel architecture** with a fine-grained **role-based permission system (RBAC)**",
        "**Hardened security**: fixed **Broken Access Control**, brute-force and clickjacking issues; added **API request signatures** and encrypted auto-login tokens",
        "Optimized SQL queries and caching for **up to 30% faster response times**"
      ]
    },
    {
      role: "Software Developer",
      company: "RJS Tech Solutions",
      href: "https://rjs.in/",
      companylogo: require("./assets/images/logo/rjs-logo3.jpg"),
      date: "July 2023 – January 2025",
      desc: "Backend developer across Node.js microservices and PHP platforms — APIs, caching, automation, and data sync.",
      descBullets: [
        "Worked on backend services for **Satvic Movement**, an e-commerce platform on **Node.js microservices** with **AWS Lambda, EC2, DynamoDB, and S3**",
        "Built **multi-level approval workflows** with role-based validation for **Bazaloni** (PHP, MySQL)",
        "Designed **REST APIs** with **Memcache caching** to cut response latency",
        "Built **Google Sheets ↔ DynamoDB data sync** and a **GST billing system** for B2B and B2C",
        "Automated recurring tasks with **dynamic cron jobs**"
      ]
    },
    {
      role: "Software Developer",
      company: "iSoftcare Technology",
      href: "https://isoftcare.com/",
      companylogo: require("./assets/images/logo/isoft-logo.png"),
      date: "August 2022 – June 2023",
      desc: "Built SaaS and CRM backends for clients in education, manufacturing, and e-commerce.",
      descBullets: [
        "Led end-to-end backend of **Abhigya**, a **multi-tenant SaaS** letting multiple schools manage students, teachers, subjects, and attendance",
        "Designed **RBAC** and **multi-tenant data separation** with Laravel and MySQL",
        "Built inventory, order-workflow, and **dynamic QR-label** modules for the **Harrison Locks** sales & inventory CRM",
        "Integrated **SMS and WhatsApp APIs** for notifications",
        "Worked on product listing and cart features for **PhindBooks**, a book e-commerce site, and **handled communication and delivery with the Dubai-based client**"
      ]
    },
    {
      role: "PHP Developer (Intern)",
      company: "Jharkhand IT Solutions",
      href: "https://www.jharkhanditsolutions.com/",
      companylogo: require("./assets/images/logo/jis-web-logo.png"),
      date: "May 2022 – July 2022",
      desc: "**Full-stack** internship on live client projects — PHP and Node.js backends, React.js frontends, and WordPress sites.",
      descBullets: [
        "Worked on a **School Management System** for a live client",
        "Built a project in **React.js** and created its **REST APIs**",
        "Built and maintained client websites on **WordPress**",
        "Integrated **Razorpay, CCAvenue, and Stripe** with webhook validation, signature verification, and transaction-status handling"
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: "true",
  display: false
};

const bigProjects = {
  title: "Featured Projects",
  subtitle:
    "SaaS and product platforms where I contributed backend architecture, APIs, and scalable delivery.",
  projects: [
    {
      image: require("./assets/images/logo/talentrack-logo.avif"),
      projectName: "Talentrack — AI-Powered Content Marketplace",
      category: "AI · SaaS Marketplace",
      projectDesc:
        "Content marketplace connecting brands with agencies and artists. I built **AI features** end to end — **LLM-generated content**, **semantic search**, **AI seller recommendations and vendor matching**, a **CRM AI assistant**, and **MCP tools** connecting marketplace data to **Claude** — using **OpenAI, Claude, and Gemini** with **MariaDB vector search**.",
      tags: [
        "PHP",
        "Laravel",
        "Node.js",
        "OpenAI",
        "Claude",
        "Gemini",
        "MCP",
        "MariaDB Vector"
      ],
      footerLink: [{name: "Visit Website", url: "https://talentrack.in/"}]
    },
    {
      image: require("./assets/images/logo/satvic-logo.avif"),
      projectName: "Satvic Movement",
      category: "E-commerce · Health & Wellness",
      projectDesc:
        "E-commerce platform for a large online wellness community. I worked on its backend — Node.js microservices running on AWS Lambda and EC2, with DynamoDB and S3 for data and storage.",
      tags: ["Node.js", "Microservices", "AWS Lambda", "EC2", "DynamoDB", "S3", "Razorpay"],
      footerLink: [{name: "Visit Website", url: "https://satvicmovement.org/"}]
    },
    {
      image: require("./assets/images/logo/bazaloni.png"),
      projectName: "Bazaloni CRM",
      category: "SaaS · CRM",
      projectDesc:
        "Built the backend of a CRM that runs tea auction and trade operations across India — sales, purchase, and inventory workflows, with multi-level approvals and role-based access for each team.",
      tags: ["PHP", "MySQL", "REST APIs", "RBAC"],
      footerLink: [{name: "Visit Website", url: "http://www.bazaloni.com/"}]
    },
    {
      image: require("./assets/images/logo/abhigya-logo.png"),
      projectName: "Abhigya — Institute Management SaaS",
      category: "SaaS · EdTech",
      projectDesc:
        "Led end-to-end backend of Abhigya, a multi-tenant SaaS where multiple schools manage students, teachers, subjects, and attendance — with role-based logins and reports for each institute.",
      tags: [
        "PHP",
        "Laravel",
        "MySQL",
        "Multi-tenant SaaS",
        "RBAC",
        "REST APIs"
      ],
      footerLink: [{name: "Visit Website", url: "http://www.abhigya.in/"}]
    },
    {
      image: require("./assets/images/logo/phindbooks-logo.png"),
      projectName: "PhindBooks",
      category: "E-commerce",
      projectDesc:
        "Developed the e-commerce backend for a Dubai-based online and retail bookstore — product catalog, categories, and shopping cart.",
      tags: [
        "Core PHP",
        "MVC",
        "MySQL",
        "JavaScript",
        "jQuery / AJAX",
        "Bootstrap",
        "Payment Gateway"
      ],
      footerLink: [{name: "Visit Website", url: "https://phindbooks.ae/"}]
    },
    {
      image: require("./assets/images/logo/hotel-managment-system.png"),
      projectName: "Hotel Management System",
      category: "Operations SaaS",
      projectDesc:
        "Built a hotel management system that automates reservations, check-in/out, billing, and room inventory for hotel staff.",
      tags: [
        "Core PHP",
        "MVC",
        "MySQL",
        "JavaScript",
        "jQuery / AJAX",
        "Bootstrap"
      ],
      footerLink: [
        {
          name: "View Demo",
          url: "https://isoftcare.in/demo/hotel/index.php"
        }
      ]
    }
  ],
  display: true
};

const awardsSection = {
  display: true,
  title: "Awards & Recognition",
  subtitle: "Recognition for impact, ownership, and teamwork.",
  awards: [
    {
      title: "Trailblazer Award",
      issuer: "Talentrack",
      date: "March 2026",
      image: `${PUBLIC}/shubham/trailblazer.webp`,
      imageAlt: "Talentrack Trailblazer Award for Shubham Gupta, March 2026",
      description:
        "Recognised at Talentrack for continuous learning, improvement, teamwork, and contribution toward impactful and scalable solutions."
    }
  ]
};

const achievementSection = {
  title: emoji("Certifications"),
  subtitle: "Professional credentials and continuous learning.",
  achievementsCards: [
    {
      title: "be10X AI Tools Workshop",
      subtitle:
        "Hands-on **AI training** (Jan 2026) — using **ChatGPT and AI tools** to code and debug faster, analyse data, and speed up everyday engineering workflows.",
      image: `${PUBLIC}/shubham/b10x.png`,
      imageAlt: "be10X AI Tools Workshop Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: `${PUBLIC}/shubham/b10x.png`
        }
      ]
    },
    {
      title: "Multi-Cloud DevOps",
      subtitle:
        "Cloud fundamentals, DevOps practices, and deployment workflows across modern infrastructure.",
      image: `${PUBLIC}/shubham/multi-cloud-devops.png`,
      imageAlt: "Multi-Cloud DevOps Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: `${PUBLIC}/shubham/multi-cloud-devops.png`
        }
      ]
    },
    {
      title: "C++ Programming",
      subtitle:
        "Hindustan Infotech Computer Training Centre — object-oriented programming and core CS fundamentals. Scored 87% (Grade A).",
      image: require("./assets/images/logo/cpp-logo.png"),
      imageAlt: "C++ logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://drive.google.com/file/d/1PnA_4ygfnKEwjXEdWLBGvydi3okt6SIG/view"
        }
      ]
    }
  ],
  display: true
};

const blogSection = {
  title: "Blogs",
  subtitle: "Insights on backend engineering, SaaS, and emerging AI workflows.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

const talkSection = {
  title: "TALKS",
  subtitle: emoji("Speaking and community contributions."),
  talks: [],
  display: false
};

const podcastSection = {
  title: emoji("Podcast"),
  subtitle: "",
  podcast: [],
  display: false
};

const resumeSection = {
  display: false
};

const contactInfo = {
  title: emoji("Let's Connect"),
  href: "https://api.whatsapp.com/send?phone=917004083341&text=Hi%20Shubham",
  subtitle:
    "Open to **AI-enabled backend** roles at product companies. Let's discuss architecture, SaaS, or **LLM-powered** products.",
  number: "+91 7004083341",
  email_address: "shubhamkumargupta8@gmail.com",
  // Contact form (shown when REACT_APP_WEB3FORMS_ACCESS_KEY is set)
  formTitle: "Let's Connect",
  formSubtitle:
    "Hiring a backend developer? Share the opportunity details, and I'll get back to you via email."
};

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  aboutSection,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  awardsSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
