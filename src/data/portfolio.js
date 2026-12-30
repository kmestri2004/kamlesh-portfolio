/**
 * Central portfolio content configuration.
 * Update placeholder/empty URLs below whenever you want to enable optional links
 * (LinkedIn, Email, Resume PDF path, GitHub repos, Live demos, or Journal URL).
 */

export const SITE_CONFIG = {
  brand: "KM.",
  fullName: "Kamlesh Arvind Mestri",
  firstName: "KAMLESH",
  lastName: "MESTRI.",
  heroLabel: "PORTFOLIO / DEVELOPER",
  heroTitle: "MSc IT Student & Aspiring Cloud / DevOps Engineer",
  professionalTitle:
    "MSc IT Student | Aspiring Cloud & DevOps Engineer | Computer Science & Robotics Educator",
  heroDescription:
    "Building practical solutions through code, cloud technologies, automation, and innovation.",
  email: "kmestri2004@gmail.com",
  // Optional: set to true only when actively seeking employment.
  availability: {
    isAvailable: false,
    availableLabel: "Open to opportunities",
    neutralLabel: "BUILDING · LEARNING · INNOVATING",
  },
  // Place your PDF at public/Kamlesh-Mestri-Resume.pdf to enable direct download.
  resumeUrl: "/Kamlesh-Mestri-Resume.pdf",
  resumeFileName: "Kamlesh-Arvind-Mestri-Resume.pdf",
  socials: {
    github: "https://github.com/kmestri2004",
    linkedin: "https://www.linkedin.com/in/kamlesh-mestri-455b3a257",
  },
  location: "Sawantwadi, Maharashtra, India",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT = {
  index: "01",
  label: "About",
  heading: "More than just code.",
  paragraphs: [
    "I am currently pursuing my MSc in Information Technology and building my expertise in Cloud Computing, DevOps, Networking, and Software Development.",
    "My technical interests include Python programming, Linux systems, database technologies, containerization, CI/CD pipelines, and infrastructure automation.",
    "Alongside my technical journey, I work as a Computer Science and Robotics Educator, teaching students through practical coding and hardware-based projects.",
    "I believe in learning by building, experimenting, and solving real-world problems.",
  ],
  highlights: [
    { label: "Education", value: "M.Sc. IT — Pursuing (2025–2027)" },
    { label: "Career Focus", value: "Cloud & DevOps Engineering" },
    { label: "Interests", value: "Networking, Automation, Databases" },
    { label: "Role", value: "Computer & Robotics Educator" },
  ],
  education: [
    {
      degree: "M.Sc. Information Technology (Pursuing)",
      institution: "Sant Rawool Maharaj Mahavidyalaya, Kudal",
      period: "2025–2027",
      detail: "",
    },
    {
      degree: "B.Sc. Information Technology",
      institution: "Sant Rawool Maharaj Mahavidyalaya, Kudal",
      period: "2025",
      detail: "CGPA: 9.30",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution:
        "SPK Mahavidyalaya Sr. College & Rajmata Satvashiladevi Bhosle Junior College",
      period: "2023",
      detail: "72%",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Milagris High School, Sawantwadi",
      period: "2021",
      detail: "85.60%",
    },
  ],
  languages: ["English", "Hindi", "Marathi"],
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages for scripting, systems, and application logic.",
    items: [
      { name: "Python" },
      { name: "C" },
      { name: "C++" },
      { name: "Java" },
      { name: "C#" },
      { name: "SQL" },
      { name: "Bash / Shell" },
      { name: "R Programming" },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Linux workflows, containerization, and automation tooling.",
    items: [
      { name: "Linux" },
      { name: "Docker" },
      { name: "Jenkins" },
      { name: "CI/CD" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Cloud Computing" },
      { name: "Kubernetes", status: "Learning" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational, document, embedded, and backend-as-a-service data stores.",
    items: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "SQLite" },
      { name: "Supabase" },
    ],
  },
  {
    id: "development",
    title: "Development",
    description: "Web and cross-platform application development technologies.",
    items: [
      { name: "HTML5" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "PHP" },
      { name: "Flutter" },
      { name: "Dart" },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    description: "Foundational networking concepts and automated lab topologies.",
    items: [
      { name: "Computer Networking" },
      { name: "Network Automation" },
      { name: "OSPF" },
      { name: "Cisco Technologies" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "network-digital-twin",
    number: "01",
    title: "Network Digital Twin Framework",
    category: "Research / Networking",
    description:
      "A research-oriented Network Digital Twin framework designed to improve the safety and reliability of autonomous network configuration changes through confidence-based evaluation and verification.",
    highlights: [
      "Digital models for network infrastructure monitoring",
      "Topology data and JSON configuration snapshots",
      "Automated decision-making and configuration workflows",
      "Configuration validation and safety mechanisms",
    ],
    technologies: [
      "Python",
      "Linux",
      "Docker",
      "Containerlab",
      "FRRouting",
      "OSPF",
      "JSON",
    ],
    links: {
      documentation: "https://network-digital-twin-docs.embarko.app/",
      paperAnchor: "#paper-cg-ndt",
      github: "", // Configurable repository URL
      demo: "", // Configurable live demo URL
    },
  },
  {
    id: "zyrio-upgrade",
    number: "02",
    title: "Zyrio (Upgraded) — QR Restaurant Ordering System",
    category: "System Design & Full-Stack",
    description:
      "An upgraded design for the Zyrio QR-based restaurant ordering system, engineered to overcome uncoordinated kitchen timing, weak internet reliability, and static QR code misuse.",
    highlights: [
      "Prep-time-aware order scheduling so multi-dish orders finish together",
      "Haversine geofencing validation within a 30–50m restaurant radius",
      "Time-expiring QR tokens and per-session validation against fake orders",
      "Modular 5-layer architecture built for intermittent connectivity",
    ],
    technologies: [
      "Order Synchronization",
      "Haversine Formula",
      "Geofencing",
      "QR Security",
      "Session Validation",
      "System Architecture",
    ],
    links: {
      github: "", // Configurable repository URL
      demo: "", // Configurable live demo URL
    },
  },
  {
    id: "traffic-tornado",
    number: "03",
    title: "Traffic Tornado",
    category: "Game Development / Mobile",
    description:
      "An offline 3D Android highway racing game featuring vehicle selection, car unlocking, multiple environments, traffic, and game progression.",
    highlights: [
      "Registration and player profile management",
      "Vehicle selection and coin collection",
      "Local data storage for user progress",
      "Traffic spawning, collision detection, and maps",
    ],
    technologies: ["Unity", "C#", "Android", "SQLite", "JSON", "PlayerPrefs"],
    links: {
      github: "", // Configurable repository URL
      demo: "", // Configurable APK / store / demo URL
    },
  },
];

export const EXPERIENCES = [
  {
    id: "vyosim-devops-intern",
    role: "DevOps Intern",
    employmentType: "Internship",
    organization: "Vyosim",
    website: "https://vyosim.com/",
    duration: "3 Months",
    startDate: "", // Configurable start date (e.g. "Month YYYY")
    endDate: "", // Configurable end date (e.g. "Month YYYY")
    summary:
      "Completed a 3-month internship at Vyosim focused on DevOps fundamentals and modern software development workflows.",
    closingNote:
      "The internship helped strengthen my understanding of DevOps tools, automation concepts, deployment workflows, and modern software development practices.",
    technologies: ["Jenkins", "Docker", "CI/CD", "Liquibase"],
    itemsLabel: "Learning Areas",
    items: [
      {
        number: "01",
        title: "DevOps",
        detail:
          "Core DevOps principles, development workflows, and collaboration between development and operations.",
      },
      {
        number: "02",
        title: "CI/CD",
        detail:
          "Continuous Integration and Continuous Deployment concepts and automated software delivery workflows.",
      },
      {
        number: "03",
        title: "Jenkins",
        detail:
          "Understanding Jenkins and its role in building and automating CI/CD pipelines.",
      },
      {
        number: "04",
        title: "Docker",
        detail:
          "Learning containerization concepts and application deployment using Docker.",
      },
      {
        number: "05",
        title: "Liquibase",
        detail:
          "Understanding database schema version control and database change management.",
      },
    ],
  },
  {
    id: "kmsp-educator",
    role: "Computer Science & Robotics Educator",
    employmentType: "Part-time",
    organization: "KMSP Mandal's English Medium School",
    location: "Kudal, Maharashtra, India",
    website: "",
    duration: "", // Configurable duration
    startDate: "", // Configurable start date (e.g. "Month YYYY")
    endDate: "", // Configurable end date (e.g. "Present" or "Month YYYY")
    summary:
      "Working as a part-time Computer Science and Robotics Educator, teaching students programming, game development, web development, mobile application development, and practical robotics.",
    closingNote:
      "My teaching approach focuses on hands-on learning, logical thinking, creativity, and problem-solving through practical technology projects.",
    technologies: [
      "Python",
      "Pygame",
      "HTML",
      "CSS",
      "Thunkable",
      "Arduino",
      "ESP32",
    ],
    itemsLabel: "Subjects & Technologies Taught",
    items: [
      {
        number: "01",
        title: "Python Programming",
        points: [
          "Python fundamentals.",
          "Programming logic and problem-solving.",
          "Practical coding exercises.",
        ],
      },
      {
        number: "02",
        title: "Game Development",
        points: [
          "Teaching 2D game development using Python Pygame.",
          "Introducing students to game logic and interactive programming.",
        ],
      },
      {
        number: "03",
        title: "Web Development",
        points: [
          "HTML fundamentals.",
          "CSS styling.",
          "Basic website development.",
        ],
      },
      {
        number: "04",
        title: "Mobile Application Development",
        points: [
          "Teaching mobile application development using Thunkable.",
          "Helping students understand app design and development workflows.",
        ],
      },
      {
        number: "05",
        title: "Robotics & Embedded Systems",
        points: [
          "Hands-on robotics education using Arduino.",
          "ESP32 microcontroller projects.",
          "Basic electronics and hardware programming.",
        ],
      },
    ],
    responsibilitiesLabel: "Key Responsibilities",
    responsibilities: [
      "Teach Computer Science and Robotics concepts through practical demonstrations.",
      "Prepare coding exercises and hands-on technical activities.",
      "Guide students in developing programming and robotics projects.",
      "Encourage computational thinking, creativity, and logical reasoning.",
      "Help students understand real-world applications of technology.",
    ],
  },
];

export const RESEARCH = {
  id: "paper-cg-ndt",
  title: "CG-NDT: CONFIDENCE-GATED NETWORK DIGITAL TWIN",
  author: "Kamlesh Arvind Mestri",
  journal:
    "International Research Journal of Modernization in Engineering Technology and Science (IRJMETS)",
  publication: "Volume 08, Issue 11, November 2026",
  paperId: "IRJMETS81100126544",
  eIssn: "2582-5208",
  pages: "5444–5450",
  description: [
    "Research on a confidence-gated Network Digital Twin framework for evaluating the reliability and safety of autonomous network configuration decisions.",
    "The framework introduces a Twin Confidence Score using multiple network and model-related factors, combined with independent safety gates.",
  ],
  links: {
    documentation: "https://network-digital-twin-docs.embarko.app/",
    publication: "", // Configurable direct journal paper URL
  },
};

export const ACHIEVEMENTS = [
  {
    id: "badminton",
    period: "2025–2026",
    category: "Sports",
    title: "Third Place — Men's Inter-Collegiate Badminton Tournament",
    details: "Awarded Third Place in the 2025–2026 Inter-Collegiate tournament.",
  },
  {
    id: "avishkar",
    period: "July 27, 2024",
    category: "Research Workshop",
    title: "Avishkar Research Convention 2024–2025 Workshop",
    details:
      "Workshop participation organized by the Department of Students' Development, University of Mumbai, held at S.R.M. Mahavidyalaya, Kudal.",
  },
];

export const CERTIFICATIONS = [
  {
    id: "unity",
    title: "Unity Tutorial from Scratch Till Infinity",
    issuer: "Udemy",
    date: "July 2024",
    credentialId: "UC-89b9401e-1916-4e33-b62e-77132e88ddeb",
    url: "https://ude.my/UC-89b9401e-1916-4e33-b62e-77132e88ddeb",
  },
  {
    id: "ai-zero-to-hero",
    title: "AI Zero to Hero: Discover the Possibilities with AI",
    issuer: "Udemy",
    date: "May 2024",
    credentialId: "UC-75504dee-cc31-4a2a-976a-8cdb95a511bb",
    url: "https://ude.my/UC-75504dee-cc31-4a2a-976a-8cdb95a511bb",
  },
  {
    id: "digital-productivity",
    title: "Digital Productivity",
    issuer: "NIIT Foundation",
    date: "December 2023",
    credentialId: "",
    url: "",
  },
  {
    id: "domestic-data-entry",
    title: "Domestic Data Entry Operator",
    issuer:
      "Maharashtra State Board of Skill, Vocational Education and Training, Maharashtra",
    date: "November 2023",
    score: "86%",
    credentialId: "",
    url: "",
  },
  {
    id: "cpp-hindi",
    title: "C++ Programming in Hindi",
    issuer: "Great Learning Academy",
    date: "June 2023",
    credentialId: "",
    url: "",
  },
];
