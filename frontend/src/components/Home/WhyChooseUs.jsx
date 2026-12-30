"use client";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Code2,
  Headphones,
  Layers,
  Phone,
  Rocket,
  ShieldCheck,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const features = [
  {
    title: "AI-Powered Solutions",
    desc: "Automate workflows, unlock actionable insights, and elevate customer experiences with practical AI and intelligent chatbot integrations.",
    icon: Brain,
    topBar: "from-violet-500 to-fuchsia-500",
    softBg: "bg-violet-50 text-violet-600",
    iconHover: "group-hover:from-violet-500 group-hover:to-fuchsia-500",
    borderHover: "hover:border-violet-200",
    link: "/services/ai-chatbot-integration",
    linkLabel: "Explore AI Solutions",
  },
  {
    title: "Modern Web Development",
    desc: "Fast, responsive websites and web apps built with React, Next.js, and MERN stack tailored to convert visitors into customers.",
    icon: Code2,
    topBar: "from-blue-500 to-cyan-500",
    softBg: "bg-blue-50 text-blue-600",
    iconHover: "group-hover:from-blue-500 group-hover:to-cyan-500",
    borderHover: "hover:border-blue-200",
    link: "/services/web-development",
    linkLabel: "Explore Web Dev",
  },
  {
    title: "Scalable Architecture",
    desc: "Clean, modular engineering built to grow smoothly with your traffic, users, and business operations without compromising speed.",
    icon: Layers,
    topBar: "from-emerald-500 to-teal-500",
    softBg: "bg-emerald-50 text-emerald-600",
    iconHover: "group-hover:from-emerald-500 group-hover:to-teal-500",
    borderHover: "hover:border-emerald-200",
    link: "/services/custom-software-development",
    linkLabel: "Explore Custom Software",
  },
  {
    title: "Enterprise Security",
    desc: "Secure authentication, hardened APIs, encrypted connections, and best-practice architecture to keep your data safe.",
    icon: ShieldCheck,
    topBar: "from-rose-500 to-orange-500",
    softBg: "bg-rose-50 text-rose-600",
    iconHover: "group-hover:from-rose-500 group-hover:to-orange-500",
    borderHover: "hover:border-rose-200",
    link: "/services",
    linkLabel: "View Our Services",
  },
  {
    title: "Lightning Fast Performance",
    desc: "Optimized bundles, responsive imagery, and clean rendering strategies delivering crisp load times across mobile and desktop.",
    icon: Rocket,
    topBar: "from-amber-500 to-orange-500",
    softBg: "bg-amber-50 text-amber-600",
    iconHover: "group-hover:from-amber-500 group-hover:to-orange-500",
    borderHover: "hover:border-amber-200",
    link: "/services/seo-services",
    linkLabel: "Explore Performance & SEO",
  },
  {
    title: "24/7 Expert Support",
    desc: "Dedicated post-launch guidance, timely updates, and dependable technical support whenever your business needs us.",
    icon: Headphones,
    topBar: "from-indigo-500 to-purple-500",
    softBg: "bg-indigo-50 text-indigo-600",
    iconHover: "group-hover:from-indigo-500 group-hover:to-purple-500",
    borderHover: "hover:border-indigo-200",
    link: "/contact",
    linkLabel: "Talk to Our Team",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: smoothEase,
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="relative pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Subtle static ambient accents (GPU-friendly, zero repaint jank) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-80 sm:w-[28rem] h-80 sm:h-[28rem] rounded-full bg-orange-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 w-80 sm:w-[28rem] h-80 sm:h-[28rem] rounded-full bg-blue-200/30 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            Why Choose Us
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Transforming Ideas Into{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            We combine clean engineering, modern design, and practical automation
            to build digital products that help your business stand out and grow.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.28, ease: smoothEase }}
                className={`group relative bg-white rounded-2xl border border-slate-200/90 ${feature.borderHover} p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-[box-shadow,border-color] duration-300 flex flex-col h-full overflow-hidden`}
              >
                {/* Smooth top gradient bar */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.topBar} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out`}
                />

                {/* Icon Badge */}
                <div
                  className={`mb-5 w-14 h-14 rounded-2xl ${feature.softBg} flex items-center justify-center transition-all duration-300 ease-out group-hover:bg-gradient-to-br ${feature.iconHover} group-hover:text-white group-hover:scale-105 group-hover:shadow-lg`}
                >
                  <Icon className="w-6 h-6 transition-transform duration-300 ease-out group-hover:scale-110" />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5 group-hover:text-slate-950 transition-colors duration-200">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                  {feature.desc}
                </p>

                {/* Link */}
                <Link
                  to={feature.link}
                  className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 group-hover:text-orange-600 transition-colors duration-200"
                >
                  <span>{feature.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: smoothEase, delay: 0.1 }}
          className="mt-14 sm:mt-16 lg:mt-20"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 sm:p-10 lg:p-12 shadow-2xl shadow-slate-900/15">
            {/* Soft accent glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Ready to Grow Your Business Online?
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Partner with Creovate Technologies for custom website development,
                  SEO, digital marketing, AI chatbot integration, and software
                  solutions designed to turn visitors into qualified leads.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-3.5 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:+919827373867"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 border border-white/20 text-white text-sm sm:text-base font-semibold hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Talk to Our Experts</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
