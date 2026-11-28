export const personalInfo = {
  brandName: "PRINCE",
  fullName: "Prince Chinonso",
  eyebrow: "ENGINEERING × SOFTWARE × INNOVATION",
  supportingCopy:
    "I'm Prince Chinonso, an engineering-minded software developer combining engineering thinking with software to build practical solutions to real-world problems.",
  location: "Lagos, Nigeria",
  portraitBadge: "FRONTEND + SYSTEMS",
  email: "Princetim2022@gmail.com",
  socials: {
    github: "https://github.com/Powerful-2",
    linkedin: "https://www.linkedin.com/in/prince-chinonso",
    twitter: "https://x.com/Koolprince0",
    frontendmentor: "https://www.frontendmentor.io/profile/Powerful-2"
  }
};

export const aboutSection = {
  eyebrow: "WHO I AM",
  headline: "I'm curious about how things work.",
  story:
    "My path combines Maintenance Engineering with software development. Engineering has taught me to look beyond symptoms, understand how systems behave, and think carefully about reliability and failure. Software gives me another way to apply that mindset — turning ideas into interfaces and applications that are clear, useful and built for real people.",
  pillars: [
    {
      num: "01",
      title: "Understand",
      description:
        "I like going beneath the surface — understanding how systems work, how problems develop, and what causes them."
    },
    {
      num: "02",
      title: "Build",
      description:
        "I turn ideas into working digital experiences through JavaScript, React and modern frontend development."
    },
    {
      num: "03",
      title: "Improve",
      description:
        "I look for practical ways to simplify complexity, solve problems and make products better for the people using them."
    }
  ]
};

export const twoWorlds = {
  eyebrow: "TWO DISCIPLINES",
  headline: "TWO WORLDS. ONE MINDSET.",
  closing:
    "Different disciplines. One fundamental question: how can I understand the problem and build a better solution?",
  worlds: [
    {
      title: "Maintenance Engineering",
      subtitle: "YABATECH — HND Maintenance Engineering",
      summary:
        "Developing a foundation in systems, reliability, troubleshooting, maintenance and root-cause analysis.",
      traits: ["Systems", "Reliability", "Troubleshooting", "Root-cause analysis"]
    },
    {
      title: "Frontend Development",
      subtitle: "Modern Web & React Engineering",
      summary:
        "Applying the same problem-solving mindset to build responsive interfaces, React applications and API-driven experiences.",
      traits: ["Interfaces", "Applications", "APIs", "User experience"]
    }
  ],
  proofSignals: [
    { value: "03+", label: "Selected projects" },
    { value: "02", label: "Technical disciplines" }
  ]
};

export const coreToolkit = [
  {
    name: "HTML5",
    level: "Semantic & SEO",
    detail: "Accessible document landmarks, ARIA attributes, and structured markup."
  },
  {
    name: "CSS3",
    level: "Layout Systems",
    detail: "CSS Grid, Flexbox, custom design tokens, and fluid editorial typography."
  },
  {
    name: "JavaScript (ES6+)",
    level: "Core Logic & APIs",
    detail: "Async/await, REST API integration, DOM manipulation, and custom validation."
  },
  {
    name: "React",
    level: "Certified Component UI",
    detail: "Modular architecture, hooks, state management, and Framer Motion."
  },
  {
    name: "Git & GitHub",
    level: "Version Control",
    detail: "Branch workflows, clean commit history, and CI/CD deployment via Vercel."
  },
  {
    name: "Responsive Design",
    level: "Mobile-First",
    detail: "Cross-device breakpoints tested from 360px phones to 1440px+ desktops."
  }
];

export const whatIBuild = [
  {
    num: "01",
    title: "Responsive Interfaces",
    description: "Responsive web experiences designed to work across devices and screen sizes."
  },
  {
    num: "02",
    title: "React Applications",
    description: "Interactive interfaces and applications built with JavaScript and React."
  },
  {
    num: "03",
    title: "API-Driven Experiences",
    description: "Connecting frontend applications to real data through APIs and asynchronous workflows."
  },
  {
    num: "04",
    title: "Practical Solutions",
    description: "Breaking down complex requirements and turning them into clear, usable digital experiences."
  }
];

export const processSteps = [
  { num: "01", title: "UNDERSTAND", detail: "What problem are we actually solving?" },
  { num: "02", title: "BREAK DOWN", detail: "What are the user, system and technical requirements?" },
  { num: "03", title: "BUILD", detail: "Turn the solution into something real." },
  { num: "04", title: "TEST", detail: "Find what doesn't work." },
  { num: "05", title: "IMPROVE", detail: "Refine the solution based on what we learn." }
];

export const featuredProjects = [
  {
    id: "01",
    title: "DIGITALBANK",
    subtitle: "A responsive multi-page banking interface",
    description:
      "Designed and developed a responsive banking website with multiple pages, interactive navigation, forms and mobile layouts.",
    tags: ["HTML", "CSS", "JavaScript"],
    solved: [
      "Responsive navigation",
      "Multi-page architecture",
      "Interactive form feedback",
      "Mobile-first layouts"
    ],
    image: "https://res.cloudinary.com/dz209s6jk/image/upload/v1752217398/Challenges/uskfnt1dbybgelx3viyx.jpg",
    liveUrl: "#",
    codeUrl: "https://github.com/Digitalbank-Landing-Page"
  },
  {
    id: "02",
    title: "WEATHER APPLICATION",
    subtitle: "Turning live weather data into a usable experience",
    description:
      "Built a weather dashboard powered by the Open-Meteo REST API, presenting current conditions, hourly trends, and 7-day forecasts cleanly across devices.",
    tags: ["JavaScript", "REST API", "HTML", "CSS"],
    solved: [
      "Asynchronous API integration",
      "Hourly & 7-day forecast formatting",
      "Location search & state updates",
      "Graceful loading & error handling"
    ],
    image: "https://res.cloudinary.com/dz209s6jk/image/upload/v1757082492/Challenges/ghcrrrc16wimfo9plqmx.jpg",
    liveUrl: "#",
    codeUrl: "https://github.com/Powerful-2/Weather-Application"
  },
  {
    id: "03",
    title: "SKYSCANNER FLIGHT SEARCH",
    subtitle: "Component-driven travel search interface",
    description:
      "Developed a modular React flight discovery interface focused on reusable route cards, structured state management, and fast user filtering.",
    tags: ["React", "JavaScript", "CSS"],
    solved: [
      "Reusable component architecture",
      "Interactive search & route filtering",
      "Predictable React state flow",
      "Responsive card grid layout"
    ],
    image: "https://unsplash.com",
    liveUrl: "#",
    codeUrl: "https://github.com"
  }
];
