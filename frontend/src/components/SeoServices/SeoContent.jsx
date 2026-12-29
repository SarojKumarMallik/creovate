// src/components/SeoServices/SeoContent.jsx
import React from "react";
import {
  FaSearch,
  FaChartLine,
  FaGlobe,
  FaLink,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaRocket,
  FaShieldAlt,
  FaWhatsapp,
  FaArrowRight,
  FaTachometerAlt,
  FaFileAlt,
} from "react-icons/fa";
import { SiGoogleanalytics, SiGooglesearchconsole } from "react-icons/si";
import { TbSeo } from "react-icons/tb";

const SeoContent = () => {
  const services = [
    {
      title: "Technical SEO & Core Web Vitals",
      description:
        "Accelerate page speeds, fix crawl depth issues, optimize XML sitemaps, and implement structured Schema.org markup to secure Google rich snippets.",
      icon: <FaTachometerAlt className="text-3xl text-orange-500" />,
      features: ["LCP / CLS Core Web Vitals", "Schema.org Rich Snippets", "Robots.txt & Sitemap Audit", "Crawl Error Elimination"],
    },
    {
      title: "High-Intent Keyword & Content Strategy",
      description:
        "Target the exact search queries your prospective buyers use when ready to transact. Formulate topical clusters that establish domain authority.",
      icon: <FaFileAlt className="text-3xl text-blue-600" />,
      features: ["Search Intent Mapping", "Competitor Keyword Gap", "Topical Cluster Architecture", "Content Briefs"],
    },
    {
      title: "On-Page Semantic Optimization",
      description:
        "Optimize title tags, meta descriptions, H1-H6 heading hierarchy, image alt attributes, and contextual internal linking for maximum relevance.",
      icon: <FaSearch className="text-3xl text-purple-600" />,
      features: ["Meta Title & Descriptions", "Semantic Entity Matching", "Internal Link Architecture", "UX Engagement Signals"],
    },
    {
      title: "Local SEO & Google Business Profile",
      description:
        "Dominate the Google Local 3-Pack in Bhubaneswar and pan-India. Optimize your Google Business Profile, local NAP citations, and geo-targeted keywords.",
      icon: <FaMapMarkerAlt className="text-3xl text-emerald-500" />,
      features: ["Google Maps 3-Pack Rank", "Local Citation Building", "Review Generation Strategy", "Geo-Targeted Landing Pages"],
    },
    {
      title: "White-Hat Authority Link Building",
      description:
        "Earn genuine editorial backlinks and digital PR brand mentions from established industry domains with high domain authority (DA/DR).",
      icon: <FaLink className="text-3xl text-cyan-600" />,
      features: ["Digital PR Placements", "Editorial Guest Outreach", "Zero PBN / Spam Guarantee", "High DR/DA Backlinks"],
    },
    {
      title: "E-Commerce SEO & Conversion Tracking",
      description:
        "Optimize product schema, category taxonomy, faceted navigation, and track actual revenue ROI using Google Analytics 4 e-commerce events.",
      icon: <FaChartLine className="text-3xl text-rose-500" />,
      features: ["Product Schema Markup", "Faceted Navigation Control", "Category Page Ranking", "GA4 Revenue Attribution"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Audit",
      title: "Comprehensive Technical & Competitor Audit",
      description:
        "Deep-crawl of your entire website using Screaming Frog and Ahrefs to uncover indexation issues, duplicate content, slow load times, and keyword gaps.",
      deliverables: ["Full Technical Audit Report", "Competitor Backlink Analysis", "Core Web Vitals Assessment"],
      icon: <FaSearch className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      step: "02",
      phase: "Phase 2 · Strategy",
      title: "Keyword Mapping & Information Architecture",
      description:
        "Building a high-yield keyword map categorized by transactional intent and structuring URL hierarchies to capture qualified search volume.",
      deliverables: ["Master Keyword Strategy Sheet", "URL Hierarchy Blueprint", "Content Calendar Plan"],
      icon: <FaFileAlt className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      step: "03",
      phase: "Phase 3 · Execution",
      title: "On-Page & Technical Remediation",
      description:
        "Resolving all technical bottlenecks in code, implementing JSON-LD Schema markup, re-writing key page metadata, and optimizing image delivery.",
      deliverables: ["JSON-LD Schema Implementation", "Title & Meta Optimization", "Speed & Performance Tweaks"],
      icon: <FaTachometerAlt className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      step: "04",
      phase: "Phase 4 · Authority",
      title: "Content Clusters & Digital PR Backlinks",
      description:
        "Publishing authoritative pillar content hubs and executing targeted outreach to secure genuine, contextually relevant backlinks.",
      deliverables: ["High-Authority Editorial Links", "Pillar Blog Content Clusters", "Brand Mention Citations"],
      icon: <FaLink className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      step: "05",
      phase: "Phase 5 · Dominance",
      title: "Ranking Acceleration & ROI Reporting",
      description:
        "Tracking rankings across target keywords with real-time Looker Studio reports, optimizing conversion funnels, and scaling domain authority.",
      deliverables: ["Top 3 Google Rankings", "Bi-Weekly Looker Studio Reports", "Continuous CRO Optimization"],
      icon: <FaRocket className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const techStack = [
    { name: "Google Analytics 4", icon: <SiGoogleanalytics className="text-2xl text-amber-500" />, type: "Traffic & Goals" },
    { name: "Search Console", icon: <SiGooglesearchconsole className="text-2xl text-blue-500" />, type: "Index & Queries" },
    { name: "SEO Tooling Suite", icon: <TbSeo className="text-2xl text-orange-500" />, type: "Ahrefs & SEMrush" },
    { name: "Structured Data", icon: <FaGlobe className="text-2xl text-emerald-500" />, type: "Schema.org Markup" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/hero1.png"
            alt="SEO Services in Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaSearch /> Search Engine Optimization & Organic Growth
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              Result-Driven SEO Services
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              Achieve sustainable top rankings on Google, outrank your competitors, and drive continuous qualified buyer traffic with data-backed White-Hat SEO.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            Predictable Organic Inbound Inquiries
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Rank #1 on Google for the Keywords That Actually Generate Revenue
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, our SEO strategy isn't just about vanity traffic—it's about customer acquisition. We combine technical site architecture, Core Web Vitals optimization, high-intent keyword clustering, and authoritative digital PR to build organic search authority that compounds month after month.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Top 3 Google Rankings Focus</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">100% White-Hat Practices</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Transparent Weekly Reporting</span>
            </div>
          </div>
        </div>

        {/* Specialized Capabilities Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Core Deliverables
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              End-to-End SEO Capabilities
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
              Execution Process
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              Our 5-Stage SEO Ranking Roadmap
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              A systematic scientific framework designed to deliver continuous organic ranking growth and defensible domain authority.
            </p>

            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Audit</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 Keywords</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 On-Page Fixes</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 PR Backlinks</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">05 Dominance</span>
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
                      Final Milestone · First-Page Google Ranking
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
                      Creovate SEO Guarantee
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>100% Safe White-Hat SEO Standards</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Google Search Console Live Access</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Core Web Vitals Pass Verification</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Bi-Weekly Video Strategy Review</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20SEO%20Services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Request Free SEO Audit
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
              Analytical Platforms
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Enterprise SEO Tooling Stack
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
                Ready to Outrank Competitors on Google?
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1 mb-2">
                Claim Your Free SEO Opportunity Audit
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                We'll analyze your current rankings, backlink gap, and technical errors to show you exactly how to reach Google's first page.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20an%20SEO%20Audit"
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
                <span>Request Custom Proposal</span>
                <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeoContent;
