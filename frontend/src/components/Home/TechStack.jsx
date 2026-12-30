// src/components/TechStack.jsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaNodeJs,
  FaPhp,
  FaPython,
  FaJava,
  FaReact,
  FaAngular,
  FaHtml5,
  FaCss3,
  FaBootstrap,
  FaDatabase,
  FaApple,
  FaRobot,
  FaWhatsapp,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiMysql,
  SiDotnet,
  SiTailwindcss,
  SiDocker,
  SiKubernetes,
  SiReact,
  SiPostgresql,
  SiJest,
  SiMocha,
  SiCypress,
  SiSelenium,
  SiNextdotjs,
  SiTypescript,
  SiFlutter,
  SiAndroid,
  SiOpenai,
  SiGoogle,
  SiN8N,
  SiNginx,
  SiUbuntu,
  SiDigitalocean,
  SiHostinger,
} from "react-icons/si";
import AwsLogo from "/assets/video/aws.png";
import AzureLogo from "/assets/video/azure.png";

const smoothEase = [0.22, 1, 0.36, 1];

export default function TechStack() {
  const [activeTab, setActiveTab] = useState("Frontend");

  const techCategories = {
    Frontend: [
      { Icon: FaReact, label: "React", color: "text-sky-500" },
      { Icon: SiReact, label: "React Native", color: "text-blue-500" },
      { Icon: FaAngular, label: "Angular", color: "text-red-600" },
      { Icon: FaHtml5, label: "HTML5", color: "text-orange-500" },
      { Icon: FaCss3, label: "CSS3", color: "text-blue-500" },
      { Icon: SiTailwindcss, label: "Tailwind", color: "text-cyan-500" },
      { Icon: FaBootstrap, label: "Bootstrap", color: "text-purple-600" },
      { Icon: SiNextdotjs, label: "Next.js", color: "text-slate-900" },
      { Icon: SiTypescript, label: "TypeScript", color: "text-blue-600" },
    ],

    Backend: [
      { Icon: FaNodeJs, label: "Node.js", color: "text-green-600" },
      { Icon: SiExpress, label: "Express.js", color: "text-slate-700" },
      { Icon: FaPhp, label: "PHP", color: "text-indigo-600" },
      { Icon: FaPython, label: "Python", color: "text-yellow-600" },
      { Icon: FaJava, label: "Java", color: "text-red-600" },
      { Icon: SiDotnet, label: ".NET Core", color: "text-purple-600" },
    ],

    Databases: [
      { Icon: SiMongodb, label: "MongoDB", color: "text-green-700" },
      { Icon: SiMysql, label: "MySQL", color: "text-blue-600" },
      { Icon: SiPostgresql, label: "PostgreSQL", color: "text-sky-700" },
      { Icon: FaDatabase, label: "SQL", color: "text-slate-600" },
    ],

    "AI & Automation": [
      { Icon: SiOpenai, label: "OpenAI", color: "text-emerald-600" },
      { Icon: FaRobot, label: "AI Chatbot", color: "text-blue-500" },
      { Icon: FaWhatsapp, label: "WhatsApp API", color: "text-green-500" },
      { Icon: SiN8N, label: "n8n", color: "text-red-500" },
      { Icon: SiGoogle, label: "Gemini AI", color: "text-blue-500" },
    ],

    "Mobile Apps": [
      { Icon: SiFlutter, label: "Flutter", color: "text-blue-500" },
      { Icon: SiAndroid, label: "Android", color: "text-green-500" },
      { Icon: FaApple, label: "iOS", color: "text-slate-900" },
    ],

    Testing: [
      { Icon: SiJest, label: "Jest", color: "text-red-500" },
      { Icon: SiMocha, label: "Mocha", color: "text-amber-800" },
      { Icon: SiCypress, label: "Cypress", color: "text-emerald-600" },
      { Icon: SiSelenium, label: "Selenium", color: "text-blue-600" },
    ],

    "Cloud & DevOps": [
      { Icon: SiDocker, label: "Docker", color: "text-blue-500" },
      { Icon: SiKubernetes, label: "Kubernetes", color: "text-sky-600" },
      {
        Icon: () => (
          <img
            src={AwsLogo}
            alt="AWS"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
          />
        ),
        label: "AWS",
        color: "",
      },
      {
        Icon: () => (
          <img
            src={AzureLogo}
            alt="Azure"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
          />
        ),
        label: "Azure",
        color: "",
      },
      { Icon: SiNginx, label: "Nginx", color: "text-green-600" },
      { Icon: SiUbuntu, label: "Ubuntu VPS", color: "text-orange-500" },
      { Icon: SiDigitalocean, label: "DigitalOcean", color: "text-blue-500" },
      { Icon: SiHostinger, label: "Hostinger VPS", color: "text-purple-600" },
    ],
  };

  return (
    <section className="w-full bg-gradient-to-b from-slate-50/70 to-white py-14 sm:py-16 lg:py-20 text-center font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: smoothEase }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Our Expertise in{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Modern Technologies
            </span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            At <strong className="text-slate-900">Creovate Technologies</strong>, we leverage modern frameworks,
            cloud platforms, databases, AI-powered tools, and cutting-edge technologies
            to build scalable websites, mobile applications, AI chatbot solutions,
            business automation systems, and custom software tailored to business growth.
          </p>
        </motion.div>

        {/* Smooth Pill Tab Bar */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            {Object.keys(techCategories).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTechTab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 shadow-md shadow-orange-500/25"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Tech Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: smoothEase }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 mt-10"
          >
            {techCategories[activeTab].map(({ Icon, label, color }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: smoothEase,
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center justify-center gap-3.5 bg-white border border-slate-200/80 hover:border-orange-200/90 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-slate-200/70 transition-[box-shadow,border-color] duration-300"
              >
                <div className="h-14 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110">
                  <Icon className={`text-5xl ${color}`} />
                </div>
                <span className="text-slate-800 font-semibold text-sm sm:text-base tracking-tight">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
