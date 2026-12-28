import {
  typescript, reactjs, nextjs, tailwind, threejs,
  python, fastapi, nodejs, postgresql, drizzle, prisma, sqlalchemy,
  openai, anthropic, gemini, stripe, docker, githubactions, vercel, nginx, n8n,
} from "../assets";

export const navLinks = [
  { id: "services", title: "Services" },
  { id: "projects", title: "Projects" },
  { id: "work", title: "Experience" },
  { id: "contact", title: "Contact" },
];

const links = {
  email: "info@folt-labs.com",
  linkedin: "https://www.linkedin.com/in/alexsvetoslavov/",
  github: "https://github.com/Fowthy",
};

const services = [
  {
    title: "Internal tools",
    description:
      "Admin panels, dashboards and reporting that replace spreadsheets and manual steps, built around how your team already works.",
  },
  {
    title: "AI automation",
    description:
      "Assistants and workflows connected to the systems you use, such as Google Workspace, Slack or monday.com, with a person confirming the steps that matter.",
  },
  {
    title: "Online shops",
    description:
      "Shops with payments, couriers and an admin panel, including product builders where customers design what they order.",
  },
  {
    title: "Hosting and upkeep",
    description:
      "Releases, backups, monitoring and fixes after launch, so the product keeps running once it is in use.",
  },
];

const steps = [
  {
    title: "Agree the result",
    text: "We write down what the finished work should do before I start building.",
  },
  {
    title: "Build in the open",
    text: "You see working versions along the way and can change direction early.",
  },
  {
    title: "Check, then release",
    text: "I use AI coding tools every day, which keeps projects quick. I direct the work, review and test what they produce, and I am responsible for the result.",
  },
  {
    title: "Hand over or maintain",
    text: "You get the code and documentation. I can also keep looking after it.",
  },
];

// Shown as 3D balls. Keep this to tools used in current work.
const technologies = [
  { name: "TypeScript", icon: typescript },
  { name: "React", icon: reactjs },
  { name: "Next.js", icon: nextjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Three.js", icon: threejs },
  { name: "Node.js", icon: nodejs },
  { name: "Python", icon: python },
  { name: "FastAPI", icon: fastapi },
  { name: "PostgreSQL", icon: postgresql },
  { name: "Drizzle ORM", icon: drizzle },
  { name: "Prisma", icon: prisma },
  { name: "SQLAlchemy", icon: sqlalchemy },
  { name: "OpenAI", icon: openai },
  { name: "Anthropic Claude", icon: anthropic },
  { name: "Google Gemini", icon: gemini },
  { name: "Stripe", icon: stripe },
  { name: "Docker", icon: docker },
  { name: "Nginx", icon: nginx },
  { name: "GitHub Actions", icon: githubactions },
  { name: "Vercel", icon: vercel },
  { name: "n8n", icon: n8n },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "Markov Solutions",
    icon: './markovsolutions.png',
    iconBg: "#1a1a2e",
    date: "December 2025 - Present",
    points: [
      "Full-stack development and maintenance of web projects for business clients.",
      "Content automation workflows and integrations with existing business systems.",
    ],
  },
  {
    title: "Co-founder & Lead Developer",
    company_name: "Folt Labs",
    icon: './folt-labs.png',
    iconBg: "#1a1a2e",
    date: "December 2025 - Present",
    points: [
      "Co-founded a software company that builds web applications, online shops and AI automation for businesses.",
      "Lead and co-develop Brutal Noise, the company's own online shop with 3D product builders.",
      "Handle the full path from planning and database design to hosting and releases.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company_name: "Serpact",
    icon: './serpact.png',
    iconBg: "#383E56",
    date: "December 2024 - Present",
    points: [
      "Internal tools and AI features for an SEO and digital marketing agency, from database to deployment.",
      "Working with Next.js, FastAPI, PostgreSQL, Docker and AI APIs (OpenAI, Anthropic, Gemini).",
    ],
  },
  {
    title: "AI Engineer (Internship)",
    company_name: "d-centralize",
    icon: './d_centralize.jpeg',
    iconBg: "#383E56",
    date: "February 2024 - July 2024",
    points: [
      "Worked on the implementation of LLM (Large Language Model) workflows within the Appsemble platform.",
      "Research for optimization of current LLMs and future possibilities for the low-code platform.",
    ],
  },
  {
    title: "Front-End Developer",
    company_name: "Capital Tool Company",
    icon: './capitool.jpeg',
    iconBg: "#383E56",
    date: "March 2021 - September 2024",
    points: [
      "Developing and maintaining the fintech software by Capitool using jQuery, SCSS and PHP.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to continuously develop the software.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full-Stack Developer (Internship)",
    company_name: "Capital Tool Company",
    icon: './capitool.jpeg',
    iconBg: "#383E56",
    date: "August 2022 - January 2023",
    points: [
      "Worked on a restaurant system called Repido, which uses the Capitool payment system.",
      "Collaborating with company supervisor and the client, using Agile methodology.",
      "Developed the whole system ready for production, connected with the Capitool API.",
      "Created and implemented the web design using Figma, Bootstrap and SCSS.",
    ],
  },
  {
    title: "Junior Front-End Developer",
    company_name: "AuxCode",
    icon: './auxcode.jpeg',
    iconBg: "#383E56",
    date: "January 2019 - March 2021",
    points: [
      "Developing and maintaining web applications using jQuery and other related technologies. (Capitool and Dialogue by KPMG)",
      "Working with cross-functional teams including product managers, designers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser and device compatibility.",
      "Participating in code reviews and team meetings.",
    ],
  },
];

const featuredProject = {
  name: "Brutal Noise",
  kind: "Own product, Folt Labs",
  description:
    "An online shop where bands and artists order custom CDs, T-shirts and pins without a minimum quantity. Customers design the product in 3D in the browser. The shop then prepares the print files, calculates the price, takes the payment and passes the order to the courier.",
  role: "I lead the development and co-develop it with a teammate. Three of us run the shop.",
  tags: ["Next.js", "TypeScript", "Three.js", "PostgreSQL", "Drizzle", "Stripe"],
  image: "/brutalnoise.webp",
  imageAlt: "The Brutal Noise T-shirt builder with a 3D shirt, sizes and colours",
  link: "https://brutalnoise.bg/en",
  builderLink: "https://brutalnoise.bg/en/tshirt-builder",
};

const projects = [
  {
    name: "AI Music Video Generator",
    kind: "Personal project",
    description:
      "Turns an audio file into a music video. It detects tempo and sections, plans the shots with AI, generates the clips and cuts them to the beat.",
    tags: ["Next.js", "Mastra", "Claude", "FFmpeg", "FAL.ai"],
  },
  {
    name: "PS1 Web Game Engine",
    kind: "Personal project",
    description:
      "A small browser game engine that recreates PlayStation 1 graphics with custom shaders, including wobbling vertices, warped textures and a 320x240 picture.",
    tags: ["TypeScript", "Three.js", "GLSL"],
    link: "https://github.com/Fowthy/ps1_webgame",
    linkLabel: "Source code",
  },
  {
    name: "Appsemble AI",
    kind: "Internship at d-centralize",
    description:
      "A tool for connecting several language models into one workflow, made for the Appsemble low-code platform.",
    tags: ["Next.js", "LangChain", "Ollama", "Python"],
    image: "/appsembleai.png",
    link: "https://gitlab.com/appsemble/appsemble-ai/",
    linkLabel: "Source code",
  },
  {
    name: "Capitool",
    kind: "Employment",
    description:
      "A financial web app for managing money and paying by QR code. I developed parts of the front end, including a custom design for ABN AMRO.",
    tags: ["jQuery", "PHP", "SCSS"],
    image: "/capitool.jpeg",
    link: "https://capitool.com/",
    linkLabel: "Website",
  },
  {
    name: "DAF Maintenance Predictor",
    kind: "Study project",
    description:
      "Watches machine data from DAF's engine factory, detects unusual readings and helps plan maintenance before something breaks.",
    tags: ["Python", "Grafana", "MySQL", "Docker"],
    image: "/daf.jpg",
    link: "https://github.com/Fowthy/DAF-Maintenance-Prediction",
    linkLabel: "Source code",
  },
  {
    name: "StudioNest",
    kind: "Study project",
    description:
      "A web app for booking rehearsal rooms and studios, split into services with integration tests and automated releases.",
    tags: ["Next.js", "FastAPI", "Docker", "Kubernetes"],
    image: "/studionest.png",
    link: "https://github.com/Fowthy/StudioNest-API",
    linkLabel: "Source code",
  },
];

export { links, services, steps, technologies, experiences, featuredProject, projects };
