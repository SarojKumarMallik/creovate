// src/components/CustomSoftware/CustomSoftwareContent.jsx
import React from "react";
import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaCloud,
  FaShieldAlt,
  FaCheckCircle,
  FaSearch,
  FaCode,
  FaRocket,
  FaLock,
  FaWhatsapp,
  FaArrowRight,
  FaCubes,
} from "react-icons/fa";
import { SiReact, SiNodedotjs, SiPostgresql, SiDocker } from "react-icons/si";

const CustomSoftwareContent = () => {
  const services = [
    {
      title: "Enterprise SaaS Platform Development",
      description:
        "End-to-end multi-tenant SaaS architecture engineered with role-based access control, automated recurring billing, and scalable microservices.",
      icon: <FaCloud className="text-3xl text-blue-600" />,
      features: ["Multi-Tenant Architecture", "Stripe / Razorpay Billing", "Tenant Data Isolation", "Elastic Cloud Scale"],
    },
    {
      title: "Custom ERP & CRM Business Systems",
      description:
        "Bespoke internal software designed around your specific operating model. Manage supply chains, inventory, client pipelines, and staff KPIs without paying per-seat SaaS licenses.",
      icon: <FaServer className="text-3xl text-orange-500" />,
      features: ["Custom Business Logic", "Zero Per-Seat Fees", "Role-Based Permissions", "Audit Logging"],
    },
    {
      title: "Scalable REST & GraphQL Microservices",
      description:
        "High-throughput backend architectures engineered in Node.js and Python with Redis caching and asynchronous message queues for ultra-low latency.",
      icon: <FaCubes className="text-3xl text-purple-600" />,
      features: ["Microservices Architecture", "Redis Caching", "Kafka / RabbitMQ Queues", "Auto-Generated Swagger Docs"],
    },
    {
      title: "Legacy Software Modernization",
      description:
        "Upgrade aging monoliths and outdated desktop software to modern, cloud-native web applications with automated data migration and zero downtime.",
      icon: <FaLaptopCode className="text-3xl text-emerald-500" />,
      features: ["Cloud Re-platforming", "Database Schema Migration", "Security Patching", "Zero Downtime Cutover"],
    },
    {
      title: "High-Performance Database Engineering",
      description:
        "Relational and distributed database architecture designed for millisecond query speeds, ACID compliance, data replication, and point-in-time recovery.",
      icon: <FaDatabase className="text-3xl text-cyan-600" />,
      features: ["PostgreSQL & MongoDB", "Read-Replicas & Sharding", "Automated Daily Backups", "Query Index Tuning"],
    },
    {
      title: "Enterprise Security & Compliance",
      description:
        "Bank-grade security embedded from day one: OWASP Top 10 mitigation, OAuth 2.0 / JWT authentication, data encryption at rest and in transit.",
      icon: <FaShieldAlt className="text-3xl text-rose-500" />,
      features: ["OWASP Top 10 Hardened", "JWT / OAuth 2.0 Auth", "AES-256 Encryption", "SOC2 / GDPR Standards"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Discovery",
      title: "Technical Discovery & Scope Architecture",
      description:
        "We dissect your business requirements, define data models, and architect a robust system specification document with clear milestones and tech stack decisions.",
      deliverables: ["Software Architecture Document", "Entity Relationship Diagrams", "Sprint Milestone Roadmap"],
      icon: <FaSearch className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      step: "02",
      phase: "Phase 2 · Prototyping",
      title: "Interactive UI/UX & Database Modeling",
      description:
        "Clickable Figma design mockups combined with normalized database schema designs, ensuring stakeholders approve user journeys before coding begins.",
      deliverables: ["Clickable Figma Design System", "Normalized PostgreSQL Schema", "API Contract Specifications"],
      icon: <FaCode className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      step: "03",
      phase: "Phase 3 · Development",
      title: "Agile Sprint Development & CI/CD",
      description:
        "Test-driven engineering across 2-week agile sprints. Automated Git CI/CD pipelines push working code directly to your private cloud staging environment.",
      deliverables: ["Bi-Weekly Sprint Demos", "Automated CI/CD Pipelines", "Clean Modular Clean Architecture"],
      icon: <FaServer className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      step: "04",
      phase: "Phase 4 · Hardening",
      title: "Security Penetration & Load Testing",
      description:
        "Rigorous automated unit testing, end-to-end Cypress tests, vulnerability scanning, and concurrent user load simulations under extreme stress.",
      deliverables: ["Penetration Security Audit", "Load & Stress Test Reports", "Unit Test Coverage >85%"],
      icon: <FaLock className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      step: "05",
      phase: "Phase 5 · Cloud Launch",
      title: "Enterprise Deployment & 24/7 SLA",
      description:
        "Zero-downtime production deployment on AWS/Docker with complete source code IP transfer, automated database backups, and dedicated SLA maintenance.",
      deliverables: ["Production Cloud Launch", "100% Full IP & Git Transfer", "24/7 Uptime SLA Agreement"],
      icon: <FaRocket className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const techStack = [
    { name: "React / Next.js", icon: <SiReact className="text-2xl text-cyan-500" />, type: "Frontend" },
    { name: "Node.js / Express", icon: <SiNodedotjs className="text-2xl text-emerald-500" />, type: "Backend API" },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-2xl text-sky-600" />, type: "Database" },
    { name: "Docker & AWS", icon: <SiDocker className="text-2xl text-blue-500" />, type: "Cloud DevOps" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/hero3.png"
            alt="Custom Software Development Company Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaLaptopCode /> Scalable Enterprise Engineering
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              Custom Software Development
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              We engineer tailor-made enterprise web platforms, custom ERP/CRMs, and scalable cloud SaaS products built with modern clean architecture and 100% IP ownership.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            Tailored To Your Competitive Advantage
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Software Built Exactly Around Your Operating Model
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, we don't believe in one-size-fits-all software. We build mission-critical, secure, and future-proof digital products that solve complex operational bottlenecks, automate multi-departmental workflows, and give your enterprise an unfair market advantage.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">100% Code Ownership</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">99.99% Uptime SLA</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Zero Recurring License Fees</span>
            </div>
          </div>
        </div>

        {/* Specialized Capabilities Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Core Capabilities
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Enterprise Software Capabilities
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 sm:p-7 rounded-3xl bg-gray-50/70 border border-gray-200/80 hover:border-orange-300 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="mb-4 p-3.5 rounded-2xl bg-white shadow-xs inline-block group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                    {service.title}
                  </h4>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200/60">
                  {service.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white text-gray-700 border border-gray-200/80"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Process */}
        <div className="space-y-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Engineering Lifecycle
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              How We Engineer Custom Software
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              A transparent, agile engineering lifecycle ensuring enterprise scalability, clean code, and zero technical debt.
            </p>

            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Architecture</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 Database & UI</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 Sprint Dev</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 Pen Testing</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">05 Production Cloud</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {processSteps.slice(0, 4).map((step, sIdx) => (
              <div
                key={sIdx}
                className="relative p-6 sm:p-7 rounded-3xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
              >
                <span className="absolute top-3 right-4 text-6xl font-black text-gray-100/90 select-none group-hover:text-orange-100/70 transition-colors pointer-events-none">
                  {step.step}
                </span>

                <div>
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.gradient} shadow-md flex items-center justify-center text-white group-hover:scale-105 transition-transform`}>
                      {step.icon}
                    </div>
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${step.badgeColor}`}>
                      {step.phase}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2 relative z-10">
                    {step.title}
                  </h4>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4 relative z-10">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 relative z-10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                    Key Deliverables
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {step.deliverables.map((item, dIdx) => (
                      <span
                        key={dIdx}
                        className="inline-flex items-center gap-1.5 text-xs text-gray-700 bg-gray-50 border border-gray-200/70 px-2.5 py-1 rounded-lg"
                      >
                        <FaCheckCircle className="text-emerald-500 text-[10px] flex-shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Step 05 Featured Grand Milestone */}
          {(() => {
            const step5 = processSteps[4];
            return (
              <div className="relative rounded-3xl p-7 sm:p-9 bg-gradient-to-r from-slate-950 via-[#0a173b] to-slate-900 text-white border border-slate-800 shadow-2xl overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400"></div>

                <span className="absolute -bottom-6 -right-4 text-8xl font-black text-white/5 select-none pointer-events-none">
                  05
                </span>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
                      <FaRocket className="text-rose-400 text-xs" />
                      Final Milestone · Cloud Launch & IP Handover
                    </div>

                    <h4 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3">
                      {step5.title}
                    </h4>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                      {step5.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {step5.deliverables.map((item, dIdx) => (
                        <span
                          key={dIdx}
                          className="inline-flex items-center gap-1.5 text-xs text-slate-200 bg-white/10 border border-white/15 px-3 py-1 rounded-lg backdrop-blur-sm"
                        >
                          <FaCheckCircle className="text-emerald-400 text-xs flex-shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest text-left">
                      Creovate Quality Guarantee
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>100% Full Source Code & IP Handover</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Automated CI/CD Cloud Deployments</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>OWASP Top 10 Hardened Security</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Post-Launch Free Bug Warranty & SLA</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20Custom%20Software%20Development"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Build Custom Software
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Tech Stack Grid */}
        <div>
          <div className="text-left mb-6">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Core Technologies
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Modern Enterprise Tech Stack
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techStack.map((tech, tIdx) => (
              <div
                key={tIdx}
                className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 text-center flex flex-col items-center justify-center hover:bg-white hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="mb-2 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <span className="text-sm font-bold text-gray-900">{tech.name}</span>
                <span className="text-[11px] text-gray-500 mt-1">{tech.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Action Banner */}
        <div className="relative rounded-3xl p-8 md:p-10 bg-gradient-to-r from-[#070D1E] via-[#0A173B] to-[#0A1128] text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-rose-500 to-sky-400"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Ready to Build Your Proprietary Software?
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1 mb-2">
                Turn Your Vision Into a Scalable Platform
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Consult with our senior software architects to review architecture, timelines, and competitive pricing for your project.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20Custom%20Software"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all"
              >
                <FaWhatsapp className="text-lg" />
                WhatsApp Us
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition-all"
              >
                <span>Request Architecture Review</span>
                <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomSoftwareContent;
