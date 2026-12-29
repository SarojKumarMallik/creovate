// src/components/Home/Hero.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import {
  ArrowRight,
  Sparkles,
  Star,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  const stats = [
    { value: "50+", label: "Projects Delivered" },
    { value: "99.4%", label: "Client Satisfaction" },
    { value: "3.8x", label: "Average ROI Growth" },
  ];

  const slides = [
    {
      src: "/assets/video/hero1.png",
      alt: "Enterprise Web Engineering & MERN Stack",
      badge: "MERN & Next.js",
      highlight: "Custom Web Applications",
    },
    {
      src: "/assets/video/hero2.png",
      alt: "Autonomous AI Agents & Chatbots",
      badge: "AI & Automations",
      highlight: "24/7 Intelligent Chatbots",
    },
    {
      src: "/assets/video/hero3.png",
      alt: "Mobile App Development",
      badge: "iOS & Android",
      highlight: "React Native & Flutter",
    },
  ];

  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-[94vh] bg-[#FBFDFF] flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 overflow-hidden pt-8 pb-14 md:py-16">
      {/* ================= AMBIENT BACKGROUND GLOW EFFECTS ================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle geometric dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(#0052CC 0.75px, transparent 0.75px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Top-Right Electric Sapphire Orb */}
        <div className="absolute -top-32 right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/20 to-sky-300/10 blur-3xl animate-pulse" />

        {/* Top-Left Warm Coral/Amber Ambient Orb */}
        <div className="absolute -top-24 -left-20 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-orange-400/15 via-rose-300/10 to-transparent blur-3xl" />

        {/* Bottom Ambient Glow */}
        <div className="absolute -bottom-28 left-1/3 w-[600px] h-[350px] rounded-full bg-gradient-to-tr from-blue-500/10 via-indigo-400/10 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
        {/* ================= LEFT CONTENT COLUMN (Cols 1-7) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-left flex flex-col items-start"
        >
          {/* Eyebrow Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-orange-200/80 shadow-xs mb-5"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-slate-800 tracking-wide">
              Top Software & AI Agency • Bhubaneswar
            </span>
            <Sparkles size={13} className="text-orange-500" />
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] xl:text-[52px] font-extrabold text-slate-900 leading-[1.15] tracking-tight mb-5">
            Architecting High-Growth{" "}
            <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-blue-600 bg-clip-text text-transparent">
              Websites, Mobile Apps & AI Systems
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl font-normal">
            Creovate Technologies transforms modern businesses with custom MERN stack engineering, native mobile apps, and autonomous 24/7 AI chatbots engineered to accelerate leads and scale revenue.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <a
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 bg-[length:200%_auto] hover:bg-right shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Get Free Consultation</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-slate-700 bg-white/90 hover:bg-white border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Explore Services</span>
            </a>
          </div>

          {/* Trust Metrics Row */}
          <div className="w-full pt-6 border-t border-slate-200/70 grid grid-cols-3 gap-4 max-w-lg">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[11.5px] sm:text-xs font-medium text-slate-500 mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= RIGHT HERO SHOWCASE (Cols 8-12) ================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative w-full max-w-[480px] lg:max-w-none mx-auto"
        >
          {/* Glassmorphic Frame Backdrop */}
          <div className="relative rounded-3xl bg-gradient-to-b from-white/95 to-blue-50/60 p-3 sm:p-4 shadow-2xl shadow-blue-900/10 border border-white/80 backdrop-blur-xl">
            {/* Top signature gradient accent */}
            <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-amber-500 via-rose-500 to-sky-400 rounded-full" />

            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 3200, disableOnInteraction: false }}
              loop={true}
              className="w-full h-[320px] sm:h-[380px] lg:h-[400px] rounded-2xl overflow-hidden bg-slate-50/50"
            >
              {slides.map((slide, idx) => (
                <SwiperSlide key={idx} className="relative flex items-center justify-center p-4">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-contain drop-shadow-md select-none transition-transform duration-500 hover:scale-105"
                  />
                  {/* Subtle pill overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between px-3.5 py-2 bg-white/85 backdrop-blur-md rounded-xl border border-slate-200/80 shadow-xs">
                    <span className="text-xs font-bold text-slate-800">
                      {slide.highlight}
                    </span>
                    <span className="text-[10.5px] font-semibold text-[#0052CC] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
                      {slide.badge}
                    </span>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Floating Top-Right Badge: Rating & Trust */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-4 -right-2 sm:-right-4 bg-white/95 backdrop-blur-xl shadow-xl shadow-slate-900/10 border border-slate-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 z-20"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center flex-shrink-0 text-amber-500">
                <Star size={16} className="fill-amber-400 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black text-slate-900">4.9/5</span>
                  <span className="text-[10px] text-slate-400 font-medium">(50+ Reviews)</span>
                </div>
                <p className="text-[10.5px] font-semibold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck size={11} /> Verified Agency
                </p>
              </div>
            </motion.div>


          </div>
        </motion.div>
      </div>
    </section>
  );
}
