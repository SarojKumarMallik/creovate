// src/components/MobileApp/MobileAppContent.jsx
import React from "react";
import {
  FaMobileAlt,
  FaApple,
  FaAndroid,
  FaReact,
  FaRocket,
  FaShieldAlt,
  FaCheckCircle,
  FaSearch,
  FaPaintBrush,
  FaCode,
  FaVial,
  FaStore,
  FaArrowRight,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { SiFlutter, SiFirebase, SiKotlin, SiSwift, SiGraphql } from "react-icons/si";

const MobileAppContent = () => {
  const services = [
    {
      title: "Native iOS Development",
      description:
        "High-performance iOS apps engineered with Swift & SwiftUI following Apple's Human Interface Guidelines for iPhones, iPads, and Apple Watch.",
      icon: <FaApple className="text-3xl text-gray-800" />,
      features: ["Swift & SwiftUI", "CoreML & Siri Shortcuts", "App Store Compliance", "iCloud Sync"],
    },
    {
      title: "Native Android Development",
      description:
        "Robust, scalable Android applications built using Kotlin & Jetpack Compose, optimized for hundreds of device models and screen resolutions.",
      icon: <FaAndroid className="text-3xl text-emerald-600" />,
      features: ["Kotlin First", "Jetpack Compose", "Material 3 Design", "Background Sync"],
    },
    {
      title: "Cross-Platform (Flutter & React Native)",
      description:
        "Accelerate time-to-market with a single codebase that delivers 60fps native performance across iOS and Android without doubling your budget.",
      icon: <SiFlutter className="text-3xl text-sky-500" />,
      features: ["Flutter & Dart", "React Native", "Code Reusability (90%+)", "Unified UI Logic"],
    },
    {
      title: "Mobile Backend & Cloud APIs",
      description:
        "Secure cloud microservices, sub-second GraphQL/REST APIs, real-time push notifications, and Firebase integration for high-concurrency workloads.",
      icon: <SiFirebase className="text-3xl text-amber-500" />,
      features: ["Firebase & Supabase", "Node.js REST / GraphQL", "JWT & OAuth2 Security", "Automated Cloud Scale"],
    },
    {
      title: "Offline-First & PWA Solutions",
      description:
        "Empower users to perform transactions, browse catalogs, and capture data even in low-connectivity areas with local SQLite and auto-sync.",
      icon: <FaShieldAlt className="text-3xl text-blue-600" />,
      features: ["Local SQLite / WatermelonDB", "Background Sync", "Encrypted Storage", "Instant Response"],
    },
    {
      title: "App Store Optimization (ASO) & Launch",
      description:
        "End-to-end launch management: App Store & Google Play metadata, localized keywords, screenshot design, and guaranteed store approval.",
      icon: <FaStore className="text-3xl text-purple-600" />,
      features: ["Keyword Strategy", "Screenshots & Video Previews", "Store Compliance", "Post-Launch Monitoring"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Discovery",
      title: "Product Strategy & Architecture",
      description:
        "We map user journeys, prioritize core MVP features, and establish a bulletproof technical blueprint (Native iOS/Android vs. Cross-Platform Flutter/React Native) tailored for scale.",
      deliverables: ["Product Scope Document", "System Architecture Blueprint", "Tech Stack Decision Matrix"],
      icon: <FaSearch className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      accentBorder: "group-hover:border-blue-400",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      glowColor: "group-hover:shadow-blue-500/10",
    },
    {
      step: "02",
      phase: "Phase 2 · UX/UI Design",
      title: "UI/UX & Mobile Prototype",
      description:
        "Crafting intuitive, human-centered mobile interfaces in Figma. We develop clickable, high-fidelity prototypes and simulate real touch gestures, thumb zones, and haptic feedback before coding.",
      deliverables: ["Clickable Figma Prototype", "Design System & UI Tokens", "Multi-Screen UX Flowmaps"],
      icon: <FaPaintBrush className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      accentBorder: "group-hover:border-purple-400",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      glowColor: "group-hover:shadow-purple-500/10",
    },
    {
      step: "03",
      phase: "Phase 3 · Engineering",
      title: "Agile Sprint Development",
      description:
        "Clean, test-driven code engineered in bi-weekly sprints. We set up automated CI/CD pipelines so you get live testable builds directly delivered via Apple TestFlight and Firebase App Distribution.",
      deliverables: ["Bi-Weekly Sprint Releases", "TestFlight & APK Builds", "Clean Clean Architecture Code"],
      icon: <FaCode className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      accentBorder: "group-hover:border-orange-400",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
      glowColor: "group-hover:shadow-orange-500/10",
    },
    {
      step: "04",
      phase: "Phase 4 · Quality Assurance",
      title: "Rigorous Multi-Device Lab Testing",
      description:
        "Comprehensive testing across 30+ physical iOS and Android smartphones, tablets, and OS versions to guarantee 60 FPS performance, zero memory leaks, and seamless offline data handling.",
      deliverables: ["30+ Real Device Testing", "Crash-Free Rate >99.9%", "Battery & Network Stress Tests"],
      icon: <FaVial className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      accentBorder: "group-hover:border-emerald-400",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      glowColor: "group-hover:shadow-emerald-500/10",
    },
    {
      step: "05",
      phase: "Phase 5 · Launch & Scale",
      title: "App Store Launch & Continuous Scale",
      description:
        "End-to-end publishing on the Apple App Store and Google Play Store with 100% approval compliance, keyword-optimized ASO, crash monitoring, and proactive SLA post-launch maintenance.",
      deliverables: ["100% Store Approval Guarantee", "ASO Metadata & Graphics", "24/7 SLA Support & Updates"],
      icon: <FaRocket className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      accentBorder: "group-hover:border-rose-400",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      glowColor: "group-hover:shadow-rose-500/10",
    },
  ];

  const techStack = [
    { name: "Flutter", icon: <SiFlutter className="text-2xl text-sky-500" />, type: "Cross-Platform" },
    { name: "React Native", icon: <FaReact className="text-2xl text-cyan-500" />, type: "Cross-Platform" },
    { name: "Swift", icon: <SiSwift className="text-2xl text-orange-500" />, type: "iOS Native" },
    { name: "Kotlin", icon: <SiKotlin className="text-2xl text-purple-500" />, type: "Android Native" },
    { name: "Firebase", icon: <SiFirebase className="text-2xl text-amber-500" />, type: "Backend & Auth" },
    { name: "GraphQL", icon: <SiGraphql className="text-2xl text-pink-500" />, type: "Modern APIs" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/app.png"
            alt="Mobile App Development Company Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaMobileAlt /> Mobile Engineering
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              Mobile App Development in Bhubaneswar
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              We design, build, and scale world-class iOS & Android mobile applications. From fast MVPs to enterprise platforms, our apps deliver smooth 60fps performance and high user retention.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            Engineering Excellence
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Next-Generation Mobile Apps Crafted for Business Impact
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, we combine deep mobile architecture expertise with human-centered product design. Whether you require a high-touch native iOS app or a scalable multi-platform Flutter app, we guarantee responsive touch gestures, encrypted cloud data handling, and 99.9% crash-free stability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Single Codebase or 100% Native</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Apple & Google Store Approved</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Real-Time Cloud Synchronization</span>
            </div>
          </div>
        </div>

        {/* Core Services Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Capabilities
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              End-to-End Mobile App Services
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
                    Enterprise Grade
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

        {/* Development Process */}
        <div className="space-y-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Our Proven Methodology
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              How We Build Your Mobile App
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              A transparent, battle-tested 5-phase engineering lifecycle designed to launch high-performance mobile apps on schedule with guaranteed App Store approval.
            </p>

            {/* Quick Horizontal Milestone Ribbon (Visible on sm & up) */}
            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Strategy</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 UI/UX Prototype</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 Agile Dev</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 Device QA</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">05 Store Launch</span>
            </div>
          </div>

          {/* Steps 01 to 04 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {processSteps.slice(0, 4).map((step, sIdx) => (
              <div
                key={sIdx}
                className="relative p-6 sm:p-7 rounded-3xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
              >
                {/* Large watermark number in background */}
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

          {/* Step 05: Featured Grand Milestone Banner */}
          {(() => {
            const step5 = processSteps[4];
            return (
              <div className="relative rounded-3xl p-7 sm:p-9 bg-gradient-to-r from-slate-950 via-[#0a173b] to-slate-900 text-white border border-slate-800 shadow-2xl overflow-hidden group">
                {/* Top Glowing Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400"></div>

                {/* Watermark */}
                <span className="absolute -bottom-6 -right-4 text-8xl font-black text-white/5 select-none pointer-events-none">
                  05
                </span>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
                      <FaRocket className="text-rose-400 text-xs" />
                      Final Milestone · Production Release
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
                      Creovate Launch Guarantee
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>100% App Store & Google Play Approval</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Target &gt;99.9% Crash-Free User Sessions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Real-Time Crashlytics & Analytics Dashboard</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Post-Launch 30-Day Free Warranty & SLA</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20Mobile%20App%20Development"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Plan Your Mobile App
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Technologies Grid */}
        <div>
          <div className="text-left mb-6">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Tech Stack
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Technologies We Master
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {techStack.map((tech, tIdx) => (
              <div
                key={tIdx}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 text-center flex flex-col items-center justify-center hover:bg-white hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="mb-2 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <span className="text-xs font-bold text-gray-900">{tech.name}</span>
                <span className="text-[10px] text-gray-500 mt-0.5">{tech.type}</span>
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
                Turn Your App Idea Into Reality
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
                Have a Mobile App Concept? Let's Build It.
              </h3>
              <p className="text-slate-300 text-sm mt-2 max-w-xl">
                Get a free architectural roadmap, timeline estimate, and feature scope consultation with our senior mobile engineers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                className="px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg shadow-orange-500/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Request Free Quote</span>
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

export default MobileAppContent;
