import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { web } from "../assets";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const services = [
  { title: "Full-Stack Development", icon: web },
  { title: "AI & Data Science", icon: "/icons/ai.png" },
  { title: "Hackathon Innovator", icon: "/icons/hackathon.png" },
];

const reveal = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.1 } };

const ServiceCard = ({ title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div variants={fadeIn("right", "spring", 0, 0.75)} {...reveal} className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
      <div className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>
        <img src={icon} alt='' className='w-16 h-16 object-contain' />
        <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => (
  <>
    <motion.div variants={textVariant()} {...reveal}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>About Me.</h2>
    </motion.div>
    <motion.p variants={fadeIn("", "", 0.1, 1)} {...reveal} className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'>
      I'm <span className='text-white font-semibold'>Manya Kanojia</span>, a software developer pursuing a B.Tech in <span className='text-white font-semibold'>Artificial Intelligence and Data Science</span>. I build full-stack product features, backend services, data workflows and AI-enabled applications, translating business requirements into functional software with API integrations and relational databases.
      <br /><br />
      I enjoy collaborating on practical, user-centered solutions and have earned first place in two hackathons.
    </motion.p>
    <div className='mt-20 flex flex-wrap gap-10'>
      {services.map((service) => <ServiceCard key={service.title} {...service} />)}
    </div>
    {/* Experience retains the original About section layout. */}
    <div className='mt-20'>
      <span className='hash-span' id='work' aria-hidden='true' />
      <motion.h3 variants={fadeIn("", "", 0.2, 1)} {...reveal} className='text-[24px] font-semibold text-[#915EFF]'>
        Experience
      </motion.h3>
      <p className='mt-4 text-secondary text-[17px] leading-[30px]'>
        <b>BatFIN Private Limited</b><br />
        <i>Technology Adaptation Intern</i>
      </p>
      <ul className='list-disc ml-6 mt-3 text-gray-300 leading-[28px]'>
        <li>Build customer-facing features and internal tools for a Battery-as-a-Service platform supporting EV battery-finance operations.</li>
        <li>Develop workflows for customer profiles, assets, subscriptions, ledgers, payments, support tickets, inventory and portfolio records.</li>
        <li>Build frontend components, REST APIs and database-backed services using React, TypeScript, Node.js, Express, PostgreSQL and Prisma.</li>
      </ul>
      <p className='mt-8 text-secondary text-[17px] leading-[30px]'>
        <b>Cron Systems Pvt. Ltd.</b> — New Delhi, India <br />
        <i>Intern – AI & Data Project Trainee (June 2024 – July 2024)</i>
      </p>
      <ul className='list-disc ml-6 mt-3 text-gray-300 leading-[28px]'>
        <li>Collaborated with the engineering team under the mentorship of <b>Mr. Alankrit Mathur</b>.</li>
        <li>Enhanced AI-driven and data-centric project workflows, boosting data accuracy and performance.</li>
        <li>Worked with machine learning models, automation workflows, and cloud deployment processes.</li>
        <li>Built strong problem-solving, teamwork, and debugging skills during live project development.</li>
      </ul>
    </div>
    <motion.div variants={fadeIn("up", "tween", 0, 0.6)} {...reveal} className='mt-20'>
      <h3 className='text-[24px] font-semibold text-[#915EFF]'>Achievements & Recognitions</h3>
      <ul className='list-disc ml-6 mt-4 text-gray-300 leading-[28px] space-y-2'>
        <li><b>1st Place – CodeSphere 36-Hour Hackathon, SGT University:</b> Full-stack IoT solution.</li>
        <li><b>1st Place – Innoverse’36 Hackathon, SGT University.</b></li>
        <li><b>2nd Place – Intra-Institutional Idea Competition, GITM Gurugram.</b></li>
        <li><b>Winner – The Glitter Idea Hackathon (International Level, 2024):</b> Developed MEDSDB, a decentralized medical data platform.</li>
      </ul>
    </motion.div>
  </>
);

export default SectionWrapper(About, "about");
