import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services = [
  {
    title: "AI & Data Enthusiast",
    icon: web,
  },
  {
    title: "Web Developer",
    icon: mobile,
  },
  {
    title: "Machine Learning Learner",
    icon: backend,
  },
  {
    title: "Hackathon Participant",
    icon: creator,
  },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "Python", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "Three JS", icon: threejs },
  { name: "Docker", icon: docker },
];

const experiences = [
  {
    title: "Technology Adaptation Intern",
    company_name: "BatFIN Private Limited",
    points: [
      "Build customer-facing features and internal tools for a Battery-as-a-Service platform supporting EV battery-finance operations.",
      "Develop workflows for customer profiles, assets, subscriptions, ledgers, payments, support tickets, inventory and portfolio records.",
      "Build frontend components, REST APIs and database-backed services using React, TypeScript, Node.js, Express, PostgreSQL and Prisma.",
    ],
  },
  {
    title: "AI & Data Project Trainee",
    company_name: "Cron Systems Pvt. Ltd.",
    points: [
      "Worked on AI and data project tasks, building practical understanding of machine learning workflows, automation and cloud deployment concepts.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Manya’s innovative thinking and technical curiosity make her an exceptional learner and problem solver.",
    name: "Alankrit Mathur",
    designation: "Senior Software Engineer & Team Lead",
    company: "Cron Systems Pvt. Ltd.",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
  },
  {
    testimonial:
      "Her ability to grasp complex AI and ML workflows quickly stood out during her internship.",
    name: "Team Cron",
    designation: "Engineering Team",
    company: "Cron Systems Pvt. Ltd.",
    image: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    testimonial:
      "Manya’s leadership and creativity during hackathons made a lasting impression on everyone involved.",
    name: "Hackathon Jury",
    designation: "Event Panel",
    company: "SGT University",
    image: "https://randomuser.me/api/portraits/men/33.jpg",
  },
];

const projects = [
  {
    name: "MEDSDB – Decentralized Medical Data Platform",
    description:
      "Blockchain-based platform enabling secure and transparent medical data sharing. Developed during The Glitter Idea Hackathon.",
    tags: [
      { name: "blockchain", color: "blue-text-gradient" },
      { name: "decentralization", color: "green-text-gradient" },
      { name: "hackathon", color: "pink-text-gradient" },
    ],
    image: carrent,
    source_code_link: "https://github.com/manyakanojiya124",
  },
  {
    name: "IoT Smart System – Innoverse’36 Hackathon",
    description:
      "IoT-driven automation and monitoring system integrating web and mobile interfaces for smart control and data visualization.",
    tags: [
      { name: "IoT", color: "blue-text-gradient" },
      { name: "react", color: "green-text-gradient" },
      { name: "android", color: "pink-text-gradient" },
    ],
    image: jobit,
    source_code_link: "https://github.com/manyakanojiya124",
  },
  {
    name: "AI Internship Projects – Cron Systems",
    description:
      "Worked on AI and Data Science workflows focusing on model accuracy, automation, and deployment optimization.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "machinelearning", color: "green-text-gradient" },
      { name: "cloud", color: "pink-text-gradient" },
    ],
    image: tripguide,
    source_code_link: "https://www.linkedin.com/in/manya-kanojia-7a0334290/",
  },
];

export { services, technologies, experiences, testimonials, projects };
