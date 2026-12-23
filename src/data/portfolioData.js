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
  headline: "Linking Maintenance Engineering with Frontend Development.",
  paragraphs: [
    "At Yaba College of Technology (YABATECH) I studied Maintenance Engineering, where I developed the discipline of looking beyond surface-level symptoms, understanding interconnected systems, and tracing failures to their root causes.",
    "Today, I bring that same engineering mindset into frontend software development, building responsive web interfaces, interactive React applications, and API-driven digital solutions using HTML, CSS, JavaScript, and React.",
    "To me, engineering and software development share a fundamental principle: understanding how systems behave, solving problems at their root, and building solutions that are reliable, efficient, and intuitive to use.",
    "I don't just build interfaces. I approach them with an engineering mindset—thinking about how they function, how users interact with them, and how they can be improved."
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

export const strengthList = [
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
    subtitle: "FinTech Web Application",
    problem:
      "Digital banking platforms require high visual trust, clear content hierarchy across multiple pages, and frictionless navigation on small mobile screens.",
    whatIBuilt:
      "Engineered a responsive multi-page banking website (Home, About, Careers, Blog, Contact, Login & Signup) with a custom mobile hamburger menu, real-time blog search filter, and asynchronous client-side form messaging.",
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "EmailJS", "SEO"],
    keyFeatures: [
      "Multi-page architecture with protected demo login & signup validation",
      "Real-time blog title search filter & interactive recruitment job board",
      "Custom mobile-first navigation drawer & fluid desktop grid",
      "Complete OpenGraph metadata, sitemap.xml, and robots.txt setup"
    ],
    image: "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_700/Challenges/drvrrf1ktzojmosdilxt.jpg",
    liveUrl: "https://digitalbank-landing-page-phi.vercel.app/",
    codeUrl: "https://github.com/Powerful-2/Digitalbank-Landing-Page"
  },
  {
    id: "02",
    title: "WEATHER APPLICATION",
    subtitle: "Real-Time Forecast & Meteorological Dashboard",
    problem:
      "Translating plain-text city searches into accurate coordinates and presenting dense hourly and 7-day forecast metrics cleanly without slowing down mobile users.",
    whatIBuilt:
      "Built a responsive weather dashboard powered by a two-stage Open-Meteo API pipeline (Geocoding + Forecast APIs) with in-memory caching for instant day-selector switching.",
    tags: ["JavaScript (ES6+)", "Open-Meteo REST API", "HTML5", "CSS3"],
    keyFeatures: [
      "Two-stage Geocoding-to-Forecast asynchronous API pipeline",
      "In-memory forecast caching for instant hourly day switching without extra API calls",
      "Current telemetry (Feels Like, Humidity, Wind, Precipitation) + 7-day outlook",
      "IIFE scope isolation and adaptive mobile-to-tablet responsive layouts"
    ],
    image: "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_700/Challenges/go73d9rjvzc8fsw13hy8.jpg",
    liveUrl: "https://weather-application-bay-theta.vercel.app/",
    codeUrl: "https://github.com/Powerful-2/Weather-Application"
  },
  {
    id: "03",
    title: "SKYSCANNER FLIGHT SCHEDULE",
    subtitle: "Interactive Flight Departure Selector (Forage Virtual Experience)",
    problem:
      "Travel booking interfaces require intuitive date selection, localized date formatting, and clear itinerary confirmation feedback.",
    whatIBuilt:
      "Built an interactive flight departure schedule application in React and Vite for the Skyscanner Front-End Software Engineering virtual experience, integrating date-fns and Skyscanner Backpack design patterns.",
    tags: ["React", "Vite", "JavaScript (ES6+)", "date-fns"],
    keyFeatures: [
      "Interactive departure calendar with instant React state selection",
      "Localized weekday, day, and month formatting powered by date-fns",
      "Action confirmation flow displaying the traveler's confirmed itinerary date",
      "Clean, responsive travel UI modeled on Skyscanner Backpack principles"
    ],
    image: "https://content.skyscnr.com/m/65f0bc70842907d/original/Skyscanner-Saved-Image-01_1225x800_UK.png?resize=1225px:800px",
    liveUrl: "https://skyscanner-flight-app-1.vercel.app/",
    codeUrl: "https://github.com/Powerful-2/skyscanner-flight-app"
  }
];
