import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const projects = [
  {
    name: "BatFIN Corporate Website",
    category: "Web Development | Corporate Website",
    description: "Developing a professional corporate website presenting BatFIN's EV battery financing and Battery-as-a-Service solutions.",
    features: [
      "Responsive corporate website and product presentation",
      "EV ecosystem and battery leasing information",
      "Social impact and technology sections",
    ],
    tags: ["Web Development", "Responsive UI"],
    image: "/project/batfin.png",
    imageAlt: "BatFIN corporate website homepage",
    live_link: "https://www.batfin.in/",
  },
  {
    name: "DataVista — Universal File-to-Dashboard Portal",
    category: "Data Analytics | Full-Stack Web Application",
    description: "Built a self-service analytics platform that transforms uploaded Excel, CSV and other business files into interactive dashboards through automated data processing.",
    features: [
      "File uploads, dataset management and categorization",
      "KPI cards, interactive charts and data filtering",
      "Customizable layouts and AI-powered dashboard generation interface",
    ],
    tags: ["Data Processing", "Data Visualization", "Web Development"],
    image: "/project/datavista.png",
    imageAlt: "DataVista login, file management and customizable analytics dashboards",
    live_link: "https://batfin-data-visualization-portal.vercel.app/dashboard",
  },
  {
    name: "EventHub — Event Discovery & Community Platform",
    category: "Full-Stack Development | Social Platform",
    description: "Developed an event discovery and community platform connecting students, developers, organizations and event organizers.",
    features: [
      "Event discovery, registration, management and ticket access",
      "Communities, organization profiles and social feeds",
      "User profiles, messaging, notifications and admin dashboard",
    ],
    tags: ["Full-Stack", "Database Management", "Authentication", "Real-Time Features"],
    image: "/project/eventhub.png",
    imageAlt: "EventHub community feed and event discovery dashboard",
    live_link: "https://www.eventhub.aynam.in/admin/dashboard",
    live_label: "Admin Dashboard",
  },
  {
    name: "CareerPilot AI — Global Job Discovery Platform",
    category: "AI-Powered Platform | Career Technology",
    description: "Developing a global job discovery platform that aggregates opportunities from multiple sources and helps candidates find relevant roles across countries and locations.",
    features: [
      "Multi-source discovery, detailed filters and 150+ job roles",
      "Resume upload and parsing, profiles and job preferences",
      "Saved jobs, application tracking and direct application links",
    ],
    tags: ["Job Discovery", "Resume Parsing", "Web Development", "AI Integration"],
    image: "/project/careerpilot.png",
    imageAlt: "CareerPilot AI job discovery homepage",
    live_link: "https://careerpilot.aynam.in/",
  },
  {
    name: "End-to-End Medical Chatbot",
    category: "Artificial Intelligence | Healthcare",
    description: "Implemented a Retrieval-Augmented Generation workflow that retrieves relevant context from a medical knowledge base to generate grounded, context-aware responses.",
    features: [
      "Medical knowledge-base integration and RAG pipeline",
      "Context-aware response generation",
      "LangChain retrieval workflow with Pinecone vector storage",
    ],
    tags: ["Python", "LangChain", "RAG", "Pinecone"],
    image: "/project/3.png",
    imageAlt: "Medical chatbot interface displaying a sample conversation",
    source_code_link: "https://github.com/manyakanojiya124/End-to-End-Medical-Chatbot-Generative-AI",
  },
  {
    name: "CyberSentinel — Phishing & Malicious URL Detection",
    category: "Machine Learning | Cybersecurity",
    description: "Collaborated on a web-based security application that identifies phishing websites and malicious URLs using machine learning and threat-intelligence signals.",
    features: [
      "Phishing and malicious URL identification",
      "Machine learning-based classification",
      "Threat-intelligence signals in a web security application",
    ],
    tags: ["Machine Learning", "Python", "Web Development"],
    image: "/project/1.png",
    imageAlt: "CyberSentinel phishing and malware detection homepage",
    source_code_link: "https://github.com/manyakanojiya124/CyberSentinal",
    live_link: "https://cybersentinel-pearl.vercel.app/",
  },
  {
    name: "Portfolio — Personal Developer Website",
    category: "Web Development | Interactive 3D",
    description: "A responsive, animated 3D developer portfolio built with React, Three.js and Framer Motion, featuring a starfield background, interactive 3D elements, smooth transitions and a contact form.",
    features: ["Responsive layout and animated section transitions", "Interactive 3D visuals and contact form"],
    tags: ["React", "Three.js", "TailwindCSS", "Framer Motion"],
    image: "/project/2.png",
    imageAlt: "Personal developer portfolio project preview",
    source_code_link: "https://github.com/manyakanojiya124/Portfolio",
    live_link: "https://manya-kanojia.vercel.app/",
  },
];

const ProjectCard = ({ project }) => {
  const { name, category, description, features, tags, image, imageAlt, imageNote, source_code_link, live_link, live_label } = project;
  return (
    <motion.article
      variants={fadeIn("up", "tween", 0, 0.5)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05 }}
      className="bg-tertiary p-5 rounded-2xl h-full flex flex-col transition-shadow duration-300 hover:shadow-card"
    >
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#090325] flex items-center justify-center">
        <img src={image} alt={imageAlt} loading="lazy" className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.02]" />
      </div>
      {imageNote && <p className="mt-2 text-secondary text-[11px]">{imageNote}</p>}
      <div className="mt-5 flex flex-col flex-1">
        <p className="text-[#b99bff] text-[11px] font-medium uppercase tracking-wider">{category}</p>
        <h3 className="mt-2 text-white font-bold text-[20px] leading-snug">{name}</h3>
        <p className="mt-3 text-secondary text-[14px] leading-6">{description}</p>
        <h4 className="mt-5 text-white-100 text-[13px] font-semibold">Key contributions</h4>
        <ul className="mt-2 ml-4 list-disc space-y-1 text-secondary text-[13px] leading-5 marker:text-[#915EFF]">
          {features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
          {tags.map((tag) => (
            <span key={tag} className="rounded-md bg-[#252044] px-2 py-1 text-[12px] text-[#d7caff]">{tag}</span>
          ))}
        </div>
        {(source_code_link || live_link) && (
          <div className="mt-auto pt-5 flex flex-wrap gap-3">
            {source_code_link && <a href={source_code_link} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} on GitHub (opens in a new tab)`} className="rounded-lg border border-[#62537f] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-[#915EFF] hover:bg-[#252044] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b99bff]">GitHub ↗</a>}
            {live_link && <a href={live_link} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} ${live_label || "live demo"} (opens in a new tab)`} className="rounded-lg bg-[#804dee] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#9165ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b99bff]">{live_label || "Live Demo"} ↗</a>}
          </div>
        )}
      </div>
    </motion.article>
  );
};

const Works = () => (
  <>
    <motion.div variants={textVariant()} initial="hidden" whileInView="show" viewport={{ once: true }}>
      <p className={styles.sectionSubText}>What I've Built</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
    </motion.div>
    <motion.p variants={fadeIn("", "", 0.1, 1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]">
      A selection of products and platforms spanning full-stack development, data analytics, artificial intelligence and cybersecurity. Each project reflects a focus on useful, real-world solutions.
    </motion.p>
    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
      {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
