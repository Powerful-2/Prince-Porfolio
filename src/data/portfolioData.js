export const personalInfo = {
  brandName: "PRINCE",
  fullName: "Prince Chinonso",
  eyebrow: "ENGINEERING × SOFTWARE × INNOVATION",
  supportingCopy:
    "I'm Prince Chinonso, an engineering-minded software developer combining engineering thinking with software to build practical solutions to real-world problems.",
  location: "Lagos, Nigeria",
  portraitBadge: "FRONTEND + SYSTEMS",
  email: "princetim2022@gmail.com",
  whatsappUrl: "https://wa.me/2349166179639",
  socials: {
    github: "https://github.com/Powerful-2",
    linkedin: "https://www.linkedin.com/in/prince-chinonso",
    twitter: "https://x.com/Koolprince0",
    frontendmentor: "https://www.frontendmentor.io/profile/Powerful-2"
  }
};

export const aboutSection = {
  eyebrow: "ABOUT ME",
  headline: "Connecting Maintenance Engineering with Frontend Development.",
  paragraphs: [
    "I studied Maintenance Engineering at Yaba College of Technology (YABATECH), where I was trained to look past surface symptoms, understand how interconnected systems behave, and trace failures back to their root cause.",
    "Today, I bring that same structured problem-solving discipline into frontend software development—building responsive web interfaces, React applications, and API-driven tools using HTML, CSS, JavaScript, and React.",
    "Both disciplines ask the same core question: how does this system work under real conditions, and how can I make it more reliable and easier for people to use?"
  ],
  pillars: [
    {
      num: "01",
      title: "Understand",
      description:
        "I go beneath the surface to understand how systems work, how problems develop, and what causes them."
    },
    {
      num: "02",
      title: "Build",
      description:
        "I turn ideas into working digital experiences through JavaScript, React, and modern frontend development."
    },
    {
      num: "03",
      title: "Improve",
      description:
        "I look for practical ways to simplify complexity, solve problems, and make products better for real users."
    }
  ]
};

export const twoWorlds = {
  eyebrow: "ENGINEERING × SOFTWARE",
  headline: "TWO WORLDS. ONE MINDSET.",
  closing:
    "Different disciplines. Same fundamental question: how can I understand the problem and build a better solution?",
  worlds: [
    {
      title: "Maintenance Engineering",
      subtitle: "YABATECH — HND Maintenance Engineering",
      summary:
        "Academic and practical training focused on diagnosing faults systematically, maintaining reliability, and understanding how mechanical and operational systems interact.",
      traits: ["Systems thinking", "Reliability", "Troubleshooting", "Root-cause analysis"]
    },
    {
      title: "Software Development",
      subtitle: "Frontend & Web Application Engineering",
      summary:
        "Applying analytical problem-solving to build clean, responsive web applications and connect user interfaces to live external data.",
      traits: ["HTML", "CSS", "JavaScript", "React", "API integration"]
    }
  ],
  proofSignals: [
    { value: "03+", label: "Selected projects" },
    { value: "02", label: "Technical disciplines" }
  ]
};

export const capabilitiesList = [
  {
    num: "01",
    title: "Responsive Website Development",
    description:
      "Building fast, accessible websites that adapt cleanly across mobile phones, tablets, and desktop screens.",
    tech: ["HTML5", "CSS3", "CSS Grid & Flexbox", "Mobile-First Design"]
  },
  {
    num: "02",
    title: "React Application Development",
    description:
      "Architecting modular, component-based web applications with predictable state management and clean code structure.",
    tech: ["React", "JavaScript (ES6+)", "Vite", "Git & GitHub"]
  },
  {
    num: "03",
    title: "API Integration",
    description:
      "Connecting frontend interfaces to live REST APIs with asynchronous data fetching, formatting, and error handling.",
    tech: ["REST APIs", "Async / Await", "JSON", "Dynamic State"]
  },
  {
    num: "04",
    title: "Interactive User Interfaces",
    description:
      "Creating intuitive navigation, validated forms, and purposeful motion that guide users without clutter.",
    tech: ["JavaScript DOM", "Framer Motion", "Form Validation", "Accessibility"]
  },
  {
    num: "05",
    title: "Website Improvements & Redesigns",
    description:
      "Auditing existing layouts to fix responsiveness issues, improve visual hierarchy, and modernize outdated interfaces.",
    tech: ["UI Refactoring", "Performance", "SEO Structure", "Cross-Browser Testing"]
  }
];

export const processSteps = [
  { num: "01", title: "Understand.", detail: "Define the real user and system problem before writing code." },
  { num: "02", title: "Break Down.", detail: "Separate the interface, data flow, and edge cases into manageable parts." },
  { num: "03", title: "Build.", detail: "Develop clean, modular components and responsive layouts step by step." },
  { num: "04", title: "Test.", detail: "Verify behavior across mobile/desktop viewports, slow networks, and invalid inputs." },
  { num: "05", title: "Improve.", detail: "Refine usability, performance, and clarity based on real feedback." }
];

export const featuredProjects = [
  {
    id: "01",
    title: "DIGITALBANK",
    subtitle: "Responsive Multi-Page FinTech Web Application",
    problem:
      "Digital banking platforms require high visual trust, clear content hierarchy, and frictionless navigation on small mobile screens.",
    whatIBuilt:
      "Designed and developed a responsive multi-page banking website featuring interactive mobile navigation, structured grid sections, and user-friendly layouts.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    keyFeatures: [
      "Custom mobile drawer navigation menu",
      "Multi-page layout architecture",
      "Interactive UI states and form feedback",
      "Mobile-first CSS Grid & Flexbox layouts"
    ],
    image: "https://unsplash.com",
    liveUrl: "https://vercel.app",
    codeUrl: "https://github.com/Digitalbank-Landing-Page"
  },
  {
    id: "02",
    title: "WEATHER APPLICATION",
    subtitle: "Real-Time Forecast & Meteorological Dashboard",
    problem:
      "Raw weather API responses contain dense hourly and daily metrics that are difficult for everyday users to scan quickly on mobile devices.",
    whatIBuilt:
      "Built an interactive weather web application powered by the Open-Meteo REST API, displaying current conditions, hourly breakdowns, and 7-day forecasts.",
    tags: ["JavaScript (ES6+)", "Open-Meteo REST API", "HTML5", "CSS3"],
    keyFeatures: [
      "Asynchronous REST API data fetching",
      "Current, hourly, and 7-day forecast views",
      "Dynamic location search and unit formatting",
      "Graceful loading and network error handling"
    ],
    image: "https://unsplash.com",
    liveUrl: "https://github.com/Weather-Application",
    codeUrl: "https://github.com/Weather-Application"
  },
  {
    id: "03",
    title: "SKYSCANNER REACT PROJECT",
    subtitle: "Component-Driven Travel & Flight Search Interface",
    problem:
      "Flight comparison interfaces require fast state updates, clear fare presentation, and reusable route cards without visual clutter.",
    whatIBuilt:
      "Developed a modular React travel search interface with reusable flight cards, interactive route filtering, and responsive layout grids.",
    tags: ["React", "JavaScript", "CSS3", "Git"],
    keyFeatures: [
      "Modular, reusable React component architecture",
      "Interactive route search and filtering state",
      "Clean fare and schedule visual hierarchy",
      "Responsive layout across mobile and desktop"
    ],
    image: "https://unsplash.com",
    liveUrl: "https://github.com",
    codeUrl: "https://github.com"
  }
];
