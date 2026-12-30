import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import {
  FaDocker,
  FaNodeJs,
  FaReact,
  FaServer,
  FaSyncAlt,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiTailwindcss,
} from "react-icons/si";

import Breadcrumb from "../Breadcrumb";
import serviceBg from "../../assets/service.webp";
import { projectsData } from "./projectsData";
import SEOHead from "../SEO/SEOHead";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
} from "../../utils/seo";

const techMetaMap = {
  "React.js": {
    icon: FaReact,
    iconClass: "text-sky-500",
    bgClass: "bg-sky-50 border-sky-100",
  },
  "Next.js": {
    icon: SiNextdotjs,
    iconClass: "text-slate-900",
    bgClass: "bg-slate-100 border-slate-200",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    iconClass: "text-cyan-500",
    bgClass: "bg-cyan-50 border-cyan-100",
  },
  "Node.js": {
    icon: FaNodeJs,
    iconClass: "text-green-600",
    bgClass: "bg-green-50 border-green-100",
  },
  "Express.js": {
    icon: SiExpress,
    iconClass: "text-gray-800",
    bgClass: "bg-gray-100 border-gray-200",
  },
  MongoDB: {
    icon: SiMongodb,
    iconClass: "text-emerald-600",
    bgClass: "bg-emerald-50 border-emerald-100",
  },
  Docker: {
    icon: FaDocker,
    iconClass: "text-blue-500",
    bgClass: "bg-blue-50 border-blue-100",
  },
  Nginx: {
    icon: SiNginx,
    iconClass: "text-emerald-700",
    bgClass: "bg-emerald-50 border-emerald-100",
  },
  "VPS Hosting": {
    icon: FaServer,
    iconClass: "text-orange-500",
    bgClass: "bg-orange-50 border-orange-100",
  },
  "CI/CD": {
    icon: FaSyncAlt,
    iconClass: "text-indigo-500",
    bgClass: "bg-indigo-50 border-indigo-100",
  },
  "CI/CD Pipeline": {
    icon: FaSyncAlt,
    iconClass: "text-indigo-500",
    bgClass: "bg-indigo-50 border-indigo-100",
  },
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectsData.find((item) => item.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);

  const gallery = project?.gallery || [];

  if (!project) {
    return (
      <div className="min-h-[60vh] bg-gray-50 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Project Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          The project you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold hover:from-orange-600 hover:to-orange-700 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const IconComponent = project.icon;
  const canonicalUrl = `https://creovatetechnologies.in/projects/${project.slug}`;
  const pageTitle = project.seoTitle || `${project.title} | Creovate`;
  const pageHeading = project.h1 || project.title;

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={project.metaDescription || project.summary}
        keywords={project.keywords}
        canonical={canonicalUrl}
        imageAlt={project.imageAlt || project.title}
        schemas={[
          buildCreativeWorkSchema({
            url: canonicalUrl,
            title: pageHeading,
            description: project.metaDescription || project.description,
            keywords: project.keywords,
            about: project.industry || project.category,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Projects", url: "/projects" },
            { name: project.title, url: `/projects/${project.slug}` },
          ]),
        ]}
      />

      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 flex flex-col overflow-hidden">
        <Breadcrumb
          title={project.title}
          bgImage={serviceBg}
          paths={[
            { name: "Home", link: "/" },
            { name: "Projects", link: "/projects" },
            { name: project.title, link: `/projects/${project.slug}` },
          ]}
        />

        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-2 sm:pt-3 pb-12 sm:pb-16">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 sm:mb-8 border-b border-gray-200/70">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-sm font-semibold text-gray-700 hover:border-orange-300 hover:text-orange-600 hover:shadow transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
            {project.status && (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {project.status} Project
              </span>
            )}
          </div>

          <div className="space-y-12 sm:space-y-16">
            {/* Premium Hero Showcase */}
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Copy (Concise for equal visual height) */}
              <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  <IconComponent className="w-3.5 h-3.5" />
                  {project.category}
                </span>

                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-gray-900 leading-tight">
                  {pageHeading}
                </h1>

                {project.subtitle && (
                  <p className="text-sm sm:text-base font-semibold text-orange-600">
                    {project.subtitle}
                  </p>
                )}

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                {/* CTA Row */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/25 hover:from-orange-600 hover:to-orange-700 hover:-translate-y-0.5 transition-all"
                    >
                      Visit {project.liveLabel || "Website"}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 text-gray-800 text-sm font-bold hover:border-orange-300 hover:text-orange-600 transition-all"
                  >
                    Discuss a Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Browser Mockup */}
              <div className="lg:col-span-7">
                <div className="relative group">
                  <div className="absolute -inset-3 bg-gradient-to-r from-orange-400/20 via-amber-300/20 to-red-400/20 rounded-[28px] blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden">
                    {/* Browser Chrome */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <div className="ml-3 flex-1 bg-white rounded-md px-3 py-1 text-[11px] sm:text-xs text-gray-500 border border-gray-200 truncate">
                        {project.liveLabel || project.title}
                      </div>
                    </div>

                    {/* Hero Image */}
                    {project.image ? (
                      <div className="relative block w-full overflow-hidden bg-gray-50">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className={`h-64 sm:h-80 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
                      >
                        <IconComponent className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Project Overview Facts (Rich Case Study) or Simple Metadata Strip */}
            {project.overviewFacts?.length > 0 ? (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2.5">
                  <span className="w-1.5 h-6 rounded-full bg-orange-500" />
                  Project Overview
                </h2>
                {project.introParagraphs?.length > 0 && (
                  <div className="space-y-2.5 mb-6 text-gray-600 text-sm sm:text-base leading-relaxed">
                    {project.introParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                  {project.overviewFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl sm:rounded-2xl bg-gray-50 border border-gray-100 p-3 sm:p-5 min-w-0"
                    >
                      <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-600 mb-1 break-words">
                        {fact.label}
                      </p>
                      <p className="text-xs sm:text-base font-bold text-gray-900 leading-snug break-words">
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.section>
            ) : (
              (project.client ||
                project.location ||
                project.industry ||
                project.deliverables) && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
                >
                  {[
                    { icon: Building2, label: "Client", value: project.client },
                    { icon: MapPin, label: "Location", value: project.location },
                    { icon: Globe, label: "Industry", value: project.industry },
                    {
                      icon: Layers,
                      label: "Scope",
                      value: project.deliverables,
                    },
                  ]
                    .filter((item) => item.value)
                    .map(({ icon: MetaIcon, label, value }) => (
                      <div
                        key={label}
                        className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm p-3.5 sm:p-5 flex items-start gap-2.5 sm:gap-3.5 min-w-0"
                      >
                        <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                          <MetaIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-0.5">
                            {label}
                          </p>
                          <p className="text-sm font-bold text-gray-900">
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                </motion.section>
              )
            )}

            {/* Challenge & Solution */}
            {project.challenge && project.solution ? (
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* Challenge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 md:p-10 space-y-5"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider">
                    The Challenge
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    What the Business Needed
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {project.challenge.intro}
                  </p>
                  <ul className="space-y-3 pt-1">
                    {project.challenge.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base text-gray-700"
                      >
                        <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Solution */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-xl space-y-5"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
                    Our Solution
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                    {project.solution.title}
                  </h2>
                  {project.solution.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-slate-300 text-sm sm:text-base leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                  {project.techStack?.length > 0 && (
                    <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-white/10 text-orange-300 text-xs font-semibold border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </section>
            ) : (
              /* Fallback Overview + Deliverables for simpler projects */
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 md:p-10 space-y-5"
                >
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-600">
                    Project Overview
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    Built for Clarity, Trust &amp; Easy Enquiries
                  </h2>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {project.description}
                  </p>

                  {project.techStack?.length > 0 && (
                    <div className="pt-4 border-t border-gray-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                        Technologies Used
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-100 text-xs sm:text-sm font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>

                {project.highlights?.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-xl space-y-5"
                  >
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-400">
                      Key Deliverables
                    </span>
                    <h2 className="text-2xl font-bold">
                      What We Designed &amp; Built
                    </h2>
                    <ul className="space-y-4">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </section>
            )}

            {/* Key Website Features Grid */}
            {project.detailedFeatures?.length > 0 && (
              <section className="space-y-8">
                <div className="text-center max-w-2xl mx-auto">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                    Features &amp; Capabilities
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                    Key Website Features
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {project.detailedFeatures.map((feature, idx) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                      viewport={{ once: true }}
                      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-orange-200 transition-all p-6 flex flex-col gap-3"
                    >
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white font-extrabold text-sm flex items-center justify-center shadow-md shadow-orange-500/20">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Communication Integrations */}
            {project.integrations && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-orange-50 via-amber-50/60 to-white rounded-3xl border border-orange-100 p-6 sm:p-8 md:p-10 space-y-6"
              >
                <div className="max-w-3xl">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                    Direct Communication
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                    {project.integrationsTitle ||
                      "WhatsApp, Call and Email Integration"}
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {project.integrations.intro}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {project.integrations.items.map((item) => {
                    const iconMap = {
                      WhatsApp: MessageCircle,
                      "WhatsApp Enquiry": MessageCircle,
                      "Call Now": Phone,
                      Email: Mail,
                      "Email Enquiry": Mail,
                      "Contact Form": Layers,
                    };
                    const IntIcon = iconMap[item.name] || MessageCircle;
                    return (
                      <div
                        key={item.name}
                        className="bg-white rounded-2xl border border-orange-100 p-5 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center mb-3.5">
                          <IntIcon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-gray-900 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {project.integrations.outro && (
                  <p className="text-sm text-gray-600 italic">
                    {project.integrations.outro}
                  </p>
                )}
              </motion.section>
            )}

            {/* Technology Stack Showcase */}
            {project.techTable?.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-10 shadow-2xl overflow-hidden"
              >
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider mb-3">
                    Powered By Modern Tech
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                    Technology Stack
                  </h2>
                </div>

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {project.techTable.map((row, idx) => {
                    const meta = techMetaMap[row.technology] || {
                      icon: FaServer,
                      iconClass: "text-orange-500",
                      bgClass: "bg-orange-50 border-orange-100",
                    };
                    const TechIcon = meta.icon;
                    return (
                      <motion.div
                        key={row.technology}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
                        viewport={{ once: true }}
                        className="group bg-white rounded-2xl p-5 shadow-lg border border-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`w-12 h-12 rounded-xl border ${meta.bgClass} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                          >
                            <TechIcon className={`w-6 h-6 ${meta.iconClass}`} />
                          </div>
                          <span className="text-xs font-extrabold text-gray-300">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-base font-extrabold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                            {row.technology}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            {row.purpose}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
            )}

            {/* Development Process */}
            {project.process?.length > 0 && (
              <section className="space-y-8">
                <div className="text-center max-w-2xl mx-auto">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                    How We Built It
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                    Development Process
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {project.process.map((step, idx) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                      viewport={{ once: true }}
                      className="relative bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 hover:border-orange-200 hover:shadow-md transition-all"
                    >
                      <span className="text-3xl font-extrabold text-orange-100 block mb-2">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base font-bold text-gray-900 mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* End-to-End Page Gallery */}
            {gallery.length > 0 && (
              <section className="space-y-8 sm:space-y-10">
                <div className="text-center max-w-2xl mx-auto">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                    End-to-End Walkthrough
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
                    Complete Website Showcase
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Explore every key page and section we designed for{" "}
                    {project.client || project.title}.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {gallery.map((shot, idx) => (
                    <motion.figure
                      key={shot.title}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                      viewport={{ once: true }}
                      className="group bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      {/* Browser Header Bar */}
                      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-gray-100 border-b border-gray-200">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[11px] text-gray-500 bg-white border border-gray-200 rounded px-2.5 py-0.5 truncate max-w-[70%]">
                          {shot.route}
                        </span>
                        <span className="text-[11px] font-bold text-gray-400 shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Screenshot */}
                      <div className="relative overflow-hidden bg-gray-50">
                        <img
                          src={shot.src}
                          alt={shot.alt || project.imageAlt}
                          className="w-full aspect-[16/8.5] object-contain bg-gray-50"
                        />
                      </div>

                      {/* Caption */}
                      <figcaption className="p-5 sm:p-6 flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-gray-900 mb-1.5 group-hover:text-orange-600 transition-colors">
                          {shot.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {shot.caption}
                        </p>
                      </figcaption>
                    </motion.figure>
                  ))}
                </div>
              </section>
            )}

            {/* Frequently Asked Questions */}
            {project.faqs?.length > 0 && (
              <section className="max-w-4xl mx-auto w-full space-y-6">
                <div className="text-center">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                    Got Questions?
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="space-y-3">
                  {project.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.question}
                        className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left font-bold text-gray-900 hover:text-orange-600 transition-colors cursor-pointer"
                        >
                          <span className="text-sm sm:text-base">
                            {idx + 1}. {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-orange-500 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <p className="px-6 pb-5 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-gray-100 pt-3.5">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
