export const EMAIL = "yshhh173@gmail.com";
export const EMAIL_LINK = `mailto:${EMAIL}?subject=Hello%20from%20Portfolio&body=Hi%20Yash,%0D%0A%0D%0A`;
export const RESUME_URL = "/Yash-Tiwari_CV.pdf";

export const SOCIALS = {
  github: "https://github.com/yshhh17",
  linkedin: "https://www.linkedin.com/in/yash-tiwari-b36343289",
  twitter: "https://twitter.com/yshhh17",
};

export const NAV_ITEMS = ["Experience", "Projects", "Network", "About", "Contact"];

export const ROLES = ["Full Stack Developer", "Backend Engineer", "Networking Enthusiast", "Problem Solver"];

export const experiences = [
  {
    company: "Yudash Systems",
    role: "Full Stack Developer Intern",
    period: "May 2026 – Aug 2026",
    points: [
      "Developed a multi-tenant B2B2B IoT management platform using Next.js, building dashboards for organizations to monitor and manage their connected devices.",
      "Implemented authentication, database design, and Row-Level Security (RLS) in Supabase so each customer organization can only access its own data.",
    ],
    skills: ["Next.js", "Supabase", "Row-Level Security", "IoT"],
  },
  {
    company: "Bucketlst.io",
    role: "Backend Engineer Intern",
    period: "Jan 2026 – Apr 2026",
    points: [
      "Added Redis caching, request debouncing, and centralized rate limiting to the backend, reducing redundant API calls by 30%.",
      "Integrated Supabase to manage user and itinerary data, and improved query speed through better schema design and indexing.",
      "Worked with a team of 5+ engineers on improving system scalability and SEO performance.",
    ],
    skills: ["Redis", "Rate limiting", "Supabase", "Indexing"],
  },
  {
    company: "BSNL India",
    role: "Research Intern",
    period: "May 2025 – July 2025",
    points: [
      "Learned how network traffic flows through routers, switches, and servers in a telecom network, along with IP addressing and network topology.",
      "Studied server rack setup and physical network components, and independently configured a server under team guidance.",
    ],
    skills: ["Networking", "IP addressing", "Topology", "Server setup"],
  },
];

export const projects = [
  {
    title: "Tasdeeq",
    tag: "Team project · AI verification",
    description:
      "Verifies news claims and flags AI-generated text and video. I built the Node.js/Express REST backend using the Google Fact Check API and Hugging Face models, with MongoDB schemas for confidence scores and audit logs.",
    image: "/projects/tasdeeq.jpg",
    stack: ["Node.js", "Express", "MongoDB", "React", "Hugging Face"],
    code: "https://github.com/yshhh17/fake-news-detection",
    live: "https://fake-news-detection-seven-delta.vercel.app/",
  },
  {
    title: "GeoDermal Assistant",
    tag: "Travel wellness",
    description:
      "A travel wellness platform covering 30+ cities, with FastAPI and React, secure authentication, rate limiting and session management. A Groq LLM and 3 real-time APIs drive a 6-factor health risk assessment on indexed PostgreSQL.",
    image: "/projects/geodermal.jpg",
    stack: ["FastAPI", "React", "PostgreSQL", "Docker", "Groq LLM"],
    code: "https://github.com/yshhh17/GeoDermal_Assistant",
    live: "https://geo-dermal-assistant.vercel.app/",
  },
  {
    title: "GiveHub",
    tag: "Payments",
    description:
      "A full-stack donation platform with PayPal REST APIs and webhook-based payment verification, JWT auth, a Redis OTP flow, rate limiting, transactional email and Dockerized services.",
    image: "/projects/givehub.jpg",
    stack: ["React", "FastAPI", "Redis", "PayPal Webhooks", "Docker"],
    code: "https://github.com/yshhh17/GiveHub",
    live: "https://give-hub-inky.vercel.app/",
  },
];

export const labProjects = [
  {
    title: "Honeypot Lab & Attack Bots",
    description:
      "An isolated Docker lab that imitates vulnerable services to capture attacker behaviour, plus Python bots that generate test traffic for log analysis.",
    stack: ["Python", "Docker", "Linux"],
    status: "Building now",
  },
  {
    title: "LAN File Sharer",
    description: "Self-hosted file sharing for a local network with automatic device discovery, on Python's standard library.",
    stack: ["Python", "Networking", "Docker"],
    code: "https://github.com/yshhh17/local-share",
  },
  {
    title: "TCP Chat in C",
    description: "A multithreaded terminal chat over sockets, letting several machines on one LAN talk in real time.",
    stack: ["C", "Sockets", "Threads"],
    code: "https://github.com/yshhh17/http-server-C-",
  },
  {
    title: "Dungeon Cloud",
    description: "File management with JWT auth, scanning of uploaded files for threats, and security alerts.",
    stack: ["FastAPI", "React", "PostgreSQL"],
    code: "https://github.com/yshhh17/Dungeon",
  },
  {
    title: "Rate Limiter API",
    description: "Custom Express middleware that tracks requests per IP to blunt abuse and traffic spikes.",
    stack: ["Node.js", "Express"],
    code: "https://github.com/yshhh17/Rate-limiter-api",
  },
  {
    title: "Unix Shell",
    description: "A small shell written in C with its own scanner, parser and executor.",
    stack: ["C", "Linux"],
    code: "https://github.com/yshhh17/Bash-shell",
  },
];

export const skillGroups = [
  { category: "Languages", items: ["Python", "C++", "C", "JavaScript", "TypeScript", "SQL", "Bash"] },
  { category: "Development", items: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "REST APIs", "TailwindCSS"] },
  { category: "Databases & Caching", items: ["PostgreSQL", "MongoDB", "Supabase", "Redis"] },
  { category: "Networking & Core CS", items: ["Computer Networks", "IP Addressing", "Network Topology", "Server Setup", "Operating Systems", "DBMS"] },
  { category: "Tools", items: ["Docker", "Linux", "Git", "GitHub", "Nginx", "NeoVim", "Postman"] },
];

export const stats = [
  { value: "3", label: "Internships" },
  { value: "175+", label: "DSA problems solved" },
  { value: "8.1", label: "CGPA out of 10" },
  { value: "2nd RU", label: "Reckon 2026, 100+ teams" },
];

export const platforms = [
  { name: "LeetCode", handle: "yshhh", url: "https://leetcode.com/u/yshhh/", stat: "175+", note: "Solved · Rating 1426" },
  { name: "Codeforces", handle: "q_0", url: "https://codeforces.com/profile/q_0", stat: "961", note: "Rating" },
  { name: "HackerRank", handle: "yshhh", url: "https://www.hackerrank.com/yshhh", stat: "✓", note: "Certified · 58611C22C52A" },
];
