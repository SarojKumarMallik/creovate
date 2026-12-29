// src/components/UiUx/UiUxContent.jsx
import React from "react";
import {
  FaPalette,
  FaFigma,
  FaLayerGroup,
  FaUsers,
  FaCheckCircle,
  FaSearch,
  FaDraftingCompass,
  FaLaptopCode,
  FaMobileAlt,
  FaChartLine,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";
import { SiFramer, SiTailwindcss } from "react-icons/si";
import { TbBrandAdobeXd } from "react-icons/tb";

const UiUxContent = () => {
  const services = [
    {
      title: "User Research & Customer Personas",
      description:
        "Understand user pain points, motivations, and behavioral patterns through stakeholder interviews, analytics auditing, and empathy mapping.",
      icon: <FaUsers className="text-3xl text-blue-600" />,
      features: ["Empathy Mapping", "Customer Journey Maps", "Competitor Benchmarking", "User Stories"],
    },
    {
      title: "Interactive Wireframes & Prototypes",
      description:
        "Rapid clickable prototypes built in Figma to test architecture, flows, and usability with stakeholders before writing a single line of code.",
      icon: <FaDraftingCompass className="text-3xl text-orange-500" />,
      features: ["Low-to-High Fidelity", "Clickable Prototypes", "Micro-Interactions", "Stakeholder Demos"],
    },
    {
      title: "Scalable Design Systems & UI Kits",
      description:
        "Standardized design tokens, typography scales, accessibility contrasts, and reusable atomic component libraries for design and dev consistency.",
      icon: <FaLayerGroup className="text-3xl text-purple-600" />,
      features: ["Atomic Components", "Color & Spacing Tokens", "Auto-Layout Frames", "WCAG 2.1 Compliance"],
    },
    {
      title: "SaaS & Web App Product Design",
      description:
        "Complex data visualization, multi-tier navigation, intuitive dashboard layouts, and streamlined checkout funnels that maximize conversion.",
      icon: <FaLaptopCode className="text-3xl text-emerald-600" />,
      features: ["Dashboard UX", "Data Visualization", "Conversion Funnels", "Sub-Second Navigation"],
    },
    {
      title: "Mobile App UX/UI (iOS & Android)",
      description:
        "Platform-native mobile experiences crafted strictly to Apple Human Interface Guidelines and Google Material 3 standards with fluid gestures.",
      icon: <FaMobileAlt className="text-3xl text-pink-600" />,
      features: ["iOS & Android Guidelines", "Haptic Touch UX", "Dark & Light Mode", "Adaptive Layouts"],
    },
    {
      title: "UX Auditing & Conversion Rate Optimization",
      description:
        "Identify conversion leaks, high drop-off rates, and navigation bottlenecks on your existing website or app to drive measurable revenue growth.",
      icon: <FaChartLine className="text-3xl text-amber-500" />,
      features: ["Heuristic Evaluation", "Heatmap & Funnel Analysis", "A/B Testing Strategy", "Redesign Roadmap"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Research",
      title: "Discover & Empathize",
      description:
        "We deep-dive into your business goals, target audience, and market landscape to establish clear product KPIs, user personas, and empathy maps.",
      deliverables: ["User Personas", "Empathy Maps", "Competitor Benchmark Audit"],
      icon: <FaSearch className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      step: "02",
      phase: "Phase 2 · Structuring",
      title: "Information Architecture",
      description:
        "Structuring intuitive user flows, sitemaps, and core navigation pathways to ensure zero friction, low cognitive load, and frictionless checkout/signup paths.",
      deliverables: ["Product Sitemap", "User Journey Flowcharts", "Navigation Hierarchy"],
      icon: <FaLayerGroup className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      step: "03",
      phase: "Phase 3 · Prototyping",
      title: "Wireframing & Clickable Prototypes",
      description:
        "Building interactive low and high-fidelity prototypes in Figma. Stakeholders can test real clicks, screen transitions, and mobile gestures before coding begins.",
      deliverables: ["Lo-Fi Wireframes", "Clickable Figma Prototype", "Usability Test Reports"],
      icon: <FaDraftingCompass className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      step: "04",
      phase: "Phase 4 · Visual UI",
      title: "Visual Design & Design Systems",
      description:
        "Crafting beautiful typography, brand palettes, micro-interactions, dark/light themes, and atomic design token libraries ready for scalable enterprise products.",
      deliverables: ["Atomic UI Components", "Design Token Variables", "WCAG 2.1 Color Contrasts"],
      icon: <FaPalette className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      step: "05",
      phase: "Phase 5 · Delivery",
      title: "Developer Handoff & Design QA",
      description:
        "Organized Figma Dev Mode specs, CSS/Tailwind tokens, auto-layout frames, and asset exports ensuring pixel-perfect engineering handoff with zero guesswork.",
      deliverables: ["Figma Dev Mode Specs", "Tailwind Theme Tokens", "Design QA Sign-Off"],
      icon: <FaCheckCircle className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const designTools = [
    { name: "Figma", icon: <FaFigma className="text-2xl text-purple-500" />, type: "Primary Design & Prototype" },
    { name: "Framer", icon: <SiFramer className="text-2xl text-black" />, type: "Interactive Web Motion" },
    { name: "Adobe XD", icon: <TbBrandAdobeXd className="text-2xl text-pink-500" />, type: "UI Assets & Specs" },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-2xl text-cyan-500" />, type: "Developer Token Match" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/uiux.webp"
            alt="UI UX Design Company Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaPalette /> Product Design & Strategy
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              UI/UX Design Services in Bhubaneswar
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              We design intuitive, conversion-focused digital products. From exploratory research to polished Figma design systems, our human-centered UI/UX transforms complex software into delightful experiences.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            Design Philosophy
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Where Aesthetic Craftsmanship Meets Measurable Business Conversion
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, great design is never just about aesthetics—it's about usability, speed, and conversion. We study how your customers think, navigate, and decide, crafting elegant interfaces that reduce bounce rates, boost brand trust, and turn casual visitors into loyal customers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">200%+ Average Conversion Lift</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">100% Developer-Ready Tokens</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">WCAG 2.1 Accessibility Certified</span>
            </div>
          </div>
        </div>

        {/* Core Capabilities Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Design Capabilities
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              End-to-End Product Design Solutions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-orange-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-gray-500 border border-gray-200">
                    Figma Certified
                  </span>
                </div>

                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors">
                  {service.title}
                </h4>

                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200/60">
                  {service.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white text-gray-700 border border-gray-200/80"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Design Process */}
        <div className="space-y-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Human-Centered Design
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              Our 5-Stage Human-Centered UX Process
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              We combine behavioral psychology, rapid clickable prototyping, and scalable design systems to turn complex digital workflows into intuitive, high-converting products.
            </p>

            {/* Quick Horizontal Milestone Ribbon */}
            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Research</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 Architecture</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 Prototypes</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 Visual UI</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">05 Dev Handoff</span>
            </div>
          </div>

          {/* Steps 01 to 04 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {processSteps.slice(0, 4).map((step, sIdx) => (
              <div
                key={sIdx}
                className="relative p-6 sm:p-7 rounded-3xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
              >
                {/* Watermark Number */}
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

                {/* Key Deliverables Chips */}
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

          {/* Step 05: Featured Final Milestone Card */}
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
                      <FaCheckCircle className="text-rose-400 text-xs" />
                      Final Milestone · Engineering Handoff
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
                      Design System Guarantee
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Figma Dev Mode Ready with Variable Tokens</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>WCAG 2.1 AA Accessibility Validation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>100% Component Reusability & Documentation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Direct Collaboration with Frontend Developers</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20UI%2FUX%20Design%20services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Request Design Audit
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Design Tools Grid */}
        <div>
          <div className="text-left mb-6">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Industry Standard Tooling
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Design & Prototyping Stack
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {designTools.map((tool, tIdx) => (
              <div
                key={tIdx}
                className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 text-center flex flex-col items-center justify-center hover:bg-white hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="mb-2 group-hover:scale-110 transition-transform">
                  {tool.icon}
                </div>
                <span className="text-sm font-bold text-gray-900">{tool.name}</span>
                <span className="text-[11px] text-gray-500 mt-1">{tool.type}</span>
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
                Elevate Your Product Experience
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
                Ready to Redesign or Launch a New Product?
              </h3>
              <p className="text-slate-300 text-sm mt-2 max-w-xl">
                Get a complimentary UX audit of your current product and an interactive Figma prototype plan from our senior design architects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                className="px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg shadow-orange-500/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Book Free UX Audit</span>
                <FaArrowRight className="text-xs" />
              </a>

              <a
                href="https://wa.me/919827373867"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 flex items-center gap-2 transition-all"
              >
                <FaWhatsapp className="text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UiUxContent;
