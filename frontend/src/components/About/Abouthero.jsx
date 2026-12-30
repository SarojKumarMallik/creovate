import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Clock,
  Eye,
  Handshake,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const tabOrder = [
  { key: "mission", label: "Mission", icon: Target },
  { key: "vision", label: "Vision", icon: Eye },
  { key: "promise", label: "Promise", icon: Handshake },
];

const tabContent = {
  mission: {
    title: "Our Mission",
    icon: Target,
    content:
      "Our mission is to empower businesses with innovative digital solutions that drive growth, improve operational efficiency, and enhance customer experiences. Through website development, AI automation, mobile applications, and digital marketing strategies, we help organizations adapt, compete, and succeed in an ever-evolving digital landscape.",
    badge: "Built for measurable growth",
  },
  vision: {
    title: "Our Vision",
    icon: Eye,
    content:
      "Our vision is to become a trusted global technology partner recognized for delivering high-quality software solutions, exceptional customer service, and transformative digital experiences. We strive to help businesses embrace innovation and unlock new opportunities through technology.",
    badge: "Shaping future-ready brands",
  },
  promise: {
    title: "Our Promise",
    icon: Handshake,
    content:
      "We are committed to delivering reliable, transparent, and result-oriented technology solutions. Every project is executed with a focus on quality, innovation, performance, and long-term business value, ensuring our clients achieve measurable success and sustainable growth.",
    badge: "Our commitment to excellence",
  },
};

const quickStats = [
  {
    value: "43+",
    label: "Projects Completed",
    icon: Award,
    iconBg: "bg-orange-50 text-orange-600 ring-1 ring-orange-200/80",
  },
  {
    value: "25+",
    label: "Expert Team",
    icon: Users,
    iconBg: "bg-blue-50 text-blue-600 ring-1 ring-blue-200/80",
  },
  {
    value: "99%",
    label: "Client Satisfaction",
    icon: Clock,
    iconBg: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80",
  },
];

export default function Abouthero() {
  const [activeTab, setActiveTab] = useState("mission");
  const currentTab = tabContent[activeTab];
  const TabIcon = currentTab.icon;

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Subtle Background Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Soft static ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-orange-200/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-blue-200/20 blur-3xl"
      />

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column - Story & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: smoothEase }}
            className="lg:col-span-6 flex flex-col justify-between h-full space-y-6 bg-white/80 backdrop-blur-sm rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-xl shadow-slate-200/40"
          >
            <div className="space-y-5">
              {/* Eyebrow Badge */}
              <span className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200/80 rounded-full px-3.5 py-1.5 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span className="text-orange-600 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  Welcome to Creovate Technologies
                </span>
              </span>

              {/* Main Heading */}
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                  <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                    About Creovate
                  </span>{" "}
                  Technologies
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
                  Leading Website Development, AI Chatbot &amp; Digital Solutions
                  Company in Bhubaneswar
                </p>
              </div>

              {/* Description */}
              <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                <p>
                  Creovate Technologies is a leading website development and
                  digital solutions company based in Bhubaneswar, Odisha. We help
                  startups, small businesses, and enterprises build a strong
                  digital presence through custom website development, mobile app
                  development, AI chatbot integration, business automation, SEO
                  services, digital marketing, and software development solutions.
                </p>
                <p>
                  Our mission is to deliver innovative, scalable, and
                  result-driven technology solutions that help businesses improve
                  efficiency, attract customers, and achieve sustainable growth in
                  the digital world.
                </p>
              </div>

              {/* Compact Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>View Our Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-semibold shadow-2xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Stats Grid pinned neatly to bottom to match right column */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              {quickStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="group bg-slate-50/80 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 hover:bg-white hover:shadow-md hover:border-slate-300 transition-all duration-200 hover:-translate-y-0.5 min-w-0"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl ${stat.iconBg} flex items-center justify-center mb-2.5 transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="block text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums leading-none">
                      {stat.value}
                    </span>
                    <p className="text-[11px] sm:text-xs font-medium text-slate-500 mt-1.5 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - Interactive Tabs Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: smoothEase }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full h-full flex flex-col justify-between bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-xl shadow-slate-200/50 space-y-6">
              {/* Sliding Pill Tabs Navigation */}
              <div className="grid grid-cols-3 gap-1 bg-slate-100/90 p-1 rounded-2xl border border-slate-200/60">
                {tabOrder.map(({ key, label, icon: Icon }) => {
                  const isActive = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key)}
                      className={`relative flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutHeroTab"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 shadow-md shadow-orange-500/25"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Tab Panel (Always visible, smooth enter transition) */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0.4, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: smoothEase }}
                className="bg-gradient-to-br from-orange-50/60 via-white to-amber-50/40 rounded-2xl p-5 sm:p-6 border border-orange-100 shadow-2xs"
              >
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                    <TabIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5">
                      {currentTab.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {currentTab.content}
                    </p>
                    <div className="mt-3.5 pt-3 border-t border-orange-100/80 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Sparkles className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span>{currentTab.badge}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Founder Quote */}
              <div className="bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-200/80">
                <div className="flex gap-1 mb-2.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-600 text-xs sm:text-sm italic leading-relaxed mb-4">
                  &ldquo;We believe technology should simplify business growth.
                  Our goal is to deliver innovative, scalable, and result-driven
                  digital solutions that help businesses succeed in a
                  competitive digital world.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-xs shadow-sm shrink-0">
                    SKM
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      Soumya Ranjan
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      Founder &amp; CEO, Creovate Technologies
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
