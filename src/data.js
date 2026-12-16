import SpicyBites from "./assets/SpicyBites.png";
import Youtube from "./assets/Youtube.png";
import Supercar from "./assets/Supercar.png";
import Webelite from "./assets/Webelite.png";
import Portfolio from "./assets/Portfolio.png";
import ConversaAI from "./assets/ConversaAI.png";
import SpringPetClinicAI from "./assets/SpringPetClinicAI.png";

export const profile = {
  name: "Rahul Kalra",
  roles: [
    "Full-Stack Developer",
    "MERN Stack Developer",
    "React.js Engineer",
    "WordPress & SEO Expert",
  ],
  tagline:
    "I design and build fast, scalable and beautiful web products — from pixel-perfect interfaces to rock-solid backends.",
  email: "kalrarahul431@gmail.com",
  location: "India",
  github: "https://github.com/kalra-rahul",
  linkedin: "https://www.linkedin.com/in/rahul-kalra-82a2661b8/",
  cv: "https://drive.google.com/file/d/1DGKG5nZa_YbsprJXS03V0febzpOUsPhb/view?usp=sharing",
  availability: "Available for freelance & full-time roles",
};

export const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "25+", label: "Projects Delivered" },
  { value: "15+", label: "Happy Clients" },
  { value: "5.0", label: "Client Rating" },
];

export const marqueeItems = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Redux",
  "Java",
  "Spring Boot",
  "WordPress",
  "SEO",
  "Git",
  "REST APIs",
  "OpenAI",
  "Gemini AI",
  "Spring AI",
  "RAG",
];

export const serviceItems = [
  {
    icon: "code",
    title: "Web App Development",
    desc: "Production-grade single-page and full-stack apps built with React, Node.js and MongoDB — clean, tested and scalable.",
    points: ["MERN / Next.js apps", "REST & auth APIs", "Admin dashboards"],
  },
  {
    icon: "store",
    title: "WordPress & Business Sites",
    desc: "High-converting marketing sites, landing pages and blogs that are easy for you to manage and lightning fast.",
    points: ["Custom themes", "Elementor / WooCommerce", "Speed optimisation"],
  },
  {
    icon: "sparkles",
    title: "UI/UX & Design Systems",
    desc: "Interfaces that feel premium — responsive layouts, micro-interactions and design systems that scale with your brand.",
    points: ["Figma to code", "Responsive design", "Motion & polish"],
  },
  {
    icon: "rocket",
    title: "SEO & Performance",
    desc: "Technical SEO and Core Web Vitals tuning so your product ranks higher and loads in a blink.",
    points: ["Core Web Vitals", "On-page SEO", "Lighthouse 90+"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: "layout",
    skills: ["React", "Next.js", "JavaScript", "Redux", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    icon: "server",
    skills: ["Node.js", "Express.js", "Java", "Spring Boot", "REST APIs", "JWT Auth"],
  },
  {
    title: "Database",
    icon: "database",
    skills: ["MongoDB", "MySQL", "Mongoose", "Redis"],
  },
  {
    title: "Tools & AI",
    icon: "wrench",
    skills: ["Git & GitHub", "WordPress", "SEO", "Docker", "AI / LLM APIs", "OpenAI & Gemini", "RAG"],
  },
];

export const proficiency = [
  { label: "React & Frontend", value: 95 },
  { label: "Node.js & Express", value: 90 },
  { label: "MongoDB & Databases", value: 85 },
  { label: "Java & Spring Boot", value: 80 },
  { label: "UI / UX & Tailwind", value: 92 },
];

export const journey = [
  {
    year: "2021",
    title: "Started the journey",
    desc: "Fell in love with the web and began building with HTML, CSS and JavaScript every single day.",
  },
  {
    year: "2022",
    title: "Went deep on MERN",
    desc: "Mastered React, Node.js and MongoDB, shipping full-stack clones and side projects.",
  },
  {
    year: "2023",
    title: "Freelance & client work",
    desc: "Delivered business sites, e-commerce stores and WordPress builds for real clients.",
  },
  {
    year: "2024 →",
    title: "Full-Stack Engineer",
    desc: "Building scalable products with Java, Spring Boot and microservices architecture.",
  },
];

export const projects = [
  {
    title: "Conversa — AI Chat Platform",
    category: "AI · MERN",
    desc: "A production-grade real-time MERN chat app with a personal Gemini AI assistant, Socket.IO messaging, AWS S3 image sharing and a polished TypeScript + Tailwind interface.",
    image: ConversaAI,
    tags: ["MERN", "Gemini AI", "Socket.IO", "TypeScript", "Docker"],
    live: "",
    github: "https://github.com/kalra-rahul/conversa",
    credit: "Built on Conversa by Pankil Soni",
    featured: true,
    openSource: true,
  },
  {
    title: "Spring PetClinic AI",
    category: "AI · Java",
    desc: "The official Spring PetClinic application enhanced with an AI chatbot powered by Spring AI and OpenAI — natural-language queries over live application data on a Spring Boot backend.",
    image: SpringPetClinicAI,
    tags: ["Java", "Spring Boot", "Spring AI", "OpenAI"],
    live: "",
    github: "https://github.com/kalra-rahul/spring-petclinic-ai",
    credit: "Built on Spring PetClinic AI by the Spring team",
    featured: true,
    openSource: true,
  },
  {
    title: "SpicyBites",
    category: "Full-Stack",
    desc: "A modern food-delivery platform with menu browsing, cart, live order tracking and a fully responsive ordering flow.",
    image: SpicyBites,
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    live: "https://spicybites.netlify.app/",
    github: "https://github.com/kalra-rahul",
    featured: true,
  },
  {
    title: "YouTube Clone",
    category: "Frontend",
    desc: "A pixel-faithful video streaming UI with search, watch pages and a fluid, app-like experience across devices.",
    image: Youtube,
    tags: ["React", "REST API", "Tailwind"],
    live: "https://youtube-clone-93300.netlify.app/",
    github: "https://github.com/kalra-rahul",
  },
  {
    title: "Super Car Showcase",
    category: "Frontend",
    desc: "An immersive automotive landing experience with rich motion, bold typography and buttery-smooth scrolling.",
    image: Supercar,
    tags: ["React", "GSAP", "CSS"],
    live: "https://supercar123.netlify.app/",
    github: "https://github.com/kalra-rahul",
  },
  {
    title: "Webelite Builders",
    category: "Client Work",
    desc: "A conversion-focused agency website with WordPress CMS, SEO foundations and a polished brand identity.",
    image: Webelite,
    tags: ["WordPress", "SEO", "PHP"],
    live: "https://www.webelitebuilders.com/",
    github: "https://github.com/kalra-rahul",
  },
  {
    title: "Portfolio v2",
    category: "Full-Stack",
    desc: "This very site — a fully custom, animated portfolio built with React, Tailwind and deployed on GitHub Pages.",
    image: Portfolio,
    tags: ["React", "Tailwind", "Vite"],
    live: "https://kalra-rahul.github.io",
    github: "https://github.com/kalra-rahul",
  },
  {
    title: "Fitness App Microservices",
    category: "Backend",
    desc: "A scalable fitness platform split into REST microservices with Java & Spring Boot, containerised for deployment.",
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
    tags: ["Java", "Spring Boot", "REST", "Docker"],
    live: "",
    github: "https://github.com/kalra-rahul/fitness-app-microservices",
  },
];

export const testimonials = [
  {
    name: "Priya Sharma",
    role: "Founder, SpicyBites",
    quote:
      "Rahul rebuilt our ordering flow and the difference was night and day. Fast, reliable, and genuinely beautiful — our conversion rate jumped within weeks.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "CTO, Nova Digital",
    quote:
      "One of the few developers who obsesses over both code quality and design. He shipped our dashboard ahead of schedule and it just works.",
    rating: 5,
  },
  {
    name: "Sara Thompson",
    role: "Marketing Lead, Brightline",
    quote:
      "Our site went from slow and dated to a Lighthouse 95+ in his hands. Communication was clear and every deadline was met.",
    rating: 5,
  },
  {
    name: "Vikram Patel",
    role: "Owner, Webelite Builders",
    quote:
      "Rahul understood our brand instantly and delivered a website that actually brings in leads. Easily the best developer we've worked with.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Product Manager, Stackly",
    quote:
      "Creative, dependable and detail-obsessed. He turned a rough Figma file into a polished, responsive product we're proud to show clients.",
    rating: 5,
  },
];
