/** Replace paths with your real profiles when ready */
export const socialLinks = {
  instagram: "https://instagram.com/avizenith",
  linkedin: "https://linkedin.com/in/avizenith",
  github: "https://github.com/avizenith",
} as const;

export const services = [
  {
    icon: "</>",
    title: "Full-Stack Development",
    body: "Performance-focused web applications with clean architecture, fast interfaces, and SEO-ready foundations.",
    bullets: [
      "SEO-optimised, sub-2s load time",
      "CI/CD + deploy pipeline included",
      "Auth, payments, CMS-ready",
    ],
  },
  {
    icon: "AI",
    title: "AI Integrations",
    body: "LLM-powered features for content, research, data extraction, support flows, and intelligent internal tooling.",
    bullets: [
      "RAG + vector search pipelines",
      "Custom LLM fine-tuning",
      "Structured output + guardrails",
    ],
  },
  {
    icon: "AP",
    title: "Android Development",
    body: "Native-feeling mobile experiences that pair device capability with stable product logic and crisp UI systems.",
    bullets: [
      "Kotlin / Jetpack Compose",
      "Firebase + offline-first architecture",
      "Play Store submission included",
    ],
  },
  {
    icon: "N8",
    title: "n8n Automation",
    body: "Custom workflows that connect business apps, qualify leads, sync records, and remove repetitive manual work.",
    bullets: [
      "Avg 18 hrs/week saved per client",
      "CRM, email, Slack, Sheets sync",
      "Self-hosted or cloud deploy",
    ],
  },
];

export const stats: [string, string][] = [
  ["50+", "Projects Built"],
  ["25+", "Tools Mastered"],
  ["12+", "Freelance Services"],
];

export const projects = [
  {
    number: "01",
    title: "Med Dashboard Page",
    type: "html",
    htmlPath: "/project_cards/med_dadhboard_page/code.html",
    image: "/project_cards/med_dadhboard_page/screen.png",
  },
  {
    number: "02",
    title: "Med Patient Page",
    type: "html",
    htmlPath: "/project_cards/med_patient_page/code.html",
    image: "/project_cards/med_patient_page/screen.png",
  },
  {
    number: "03",
    title: "Music App Dashboard",
    type: "html",
    htmlPath: "/project_cards/music_app_dashboard/code.html",
    image: "/project_cards/music_app_dashboard/screen.png",
  },
  {
    number: "04",
    title: "Music App Search Page",
    type: "html",
    htmlPath: "/project_cards/music_app_seach_page/code.html",
    image: "/project_cards/music_app_seach_page/screen.png",
  },
  {
    number: "05",
    title: "Taskflow Calendar Page",
    type: "html",
    htmlPath: "/project_cards/taskflow_calendar_page/code.html",
    image: "/project_cards/taskflow_calendar_page/screen.png",
  },
  {
    number: "06",
    title: "Taskflow Dashboard",
    type: "html",
    htmlPath: "/project_cards/taskflow_dashboard/code.html",
    image: "/project_cards/taskflow_dashboard/screen.png",
  },
  {
    number: "07",
    title: "Email Extract Spend Details",
    type: "image",
    image: "/project_cards/n8n-workflows/Email_Extract_spend_details.png",
  },
  {
    number: "08",
    title: "AI-Powered RAG Workflow",
    type: "image",
    image: "/project_cards/n8n-workflows/OpenAI_and_LLMsAI-Powered RAG_Workflow_For_Stock_Earnings_Report.png",
  },
  {
    number: "09",
    title: "Email Automation",
    type: "image",
    image: "/project_cards/n8n-workflows/email_automation.png",
  },
  {
    number: "10",
    title: "YouTube Automations",
    type: "image",
    image: "/project_cards/n8n-workflows/youtube_automations.png",
  },
];

export const stack = [
  "React",
  "Next.js",
  "Tailwind",
  "TypeScript",
  "Python",
  "Node.js",
  "n8n",
  "Firebase",
  "GSAP",
  "OpenAI",
];

export const processSteps: [string, string, string][] = [
  ["01", "Discover", "Deep dive into goals, users, constraints, and the business outcome."],
  ["02", "Architect", "Define the product shape, technical stack, data model, and automation map."],
  ["03", "Build", "Ship polished interfaces, backend logic, integrations, and feedback loops."],
  ["04", "Automate", "Connect tools, reduce handoffs, and remove repeatable manual effort."],
  ["05", "Launch", "Deploy, test, monitor, and tune performance for production use."],
];

export const testimonials = [
  {
    quote: "Avinash transformed how we handle patient data. The automation workflows alone saved us 20 hours a week.",
    name: "Dr. James Doe",
    role: "Metropolitan Hospital Group",
  },
  {
    quote: "The AI Lit Review tool is a game changer for our research lab. Fast, accurate, and incredibly easy to use.",
    name: "Maria Lopez",
    role: "Neuro-AI Research Labs",
  },
  {
    quote: "Technical precision is hard to find. Avinash delivered a rock-solid automation engine for our sales pipeline.",
    name: "Sam Hunter",
    role: "SaaS Growth Partners",
  },
];
