import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaArrowRight,
  FaPaperPlane,
  FaClock,
  FaAward,
  FaShieldAlt,
  FaChevronRight,
  FaWhatsapp
} from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import { projectsData } from "./Projects/projectsData";

const defaultCta = {
  title: "Want to collaborate with us?",
  description:
    "Modern, mobile-responsive websites and custom software built to grow your business.",
  tagline: "Let's build your next project together.",
  phone: "+91 9827373867",
  email: "creovatetechnologies@gmail.com",
};

const pioneerCta = {
  title: "Planning a Real Estate Website?",
  description:
    "Showcase properties, connect with buyers, and capture enquiries with a custom real estate website.",
  tagline: "Dream, Invest, Grow – Let's build your digital presence.",
  phone: "+91 9827373867",
  email: "creovatetechnologies@gmail.com",
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const matchedProject = pathname.startsWith("/projects/")
    ? projectsData.find((p) => pathname === `/projects/${p.slug}`)
    : null;
  const activeCta =
    pathname === "/projects/pioneer-realty-website"
      ? pioneerCta
      : matchedProject?.cta
        ? { ...defaultCta, ...matchedProject.cta }
        : defaultCta;
  const phoneDigits = activeCta.phone.replace(/\D/g, "");
  const phoneHref = activeCta.phone.replace(/\s+/g, "");

  return (
    <footer className="relative mt-20">
      
      {/* Collaboration Section - Ultra Premium Design */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 -mb-12 z-30"
      >
        <div className="relative bg-gradient-to-br from-orange-500 via-orange-400 to-orange-600 rounded-3xl shadow-2xl shadow-orange-500/30 overflow-hidden">
          {/* Premium Background Decorations */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

          {/* Animated Dots Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="dots"
                  x="0"
                  y="0"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.5" fill="white" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-10 md:p-12 items-center">
            {/* Left Side - Concise Copy */}
            <div className="lg:col-span-6 space-y-3.5 text-white">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/20 border border-white/25 text-white text-xs font-bold uppercase tracking-wider">
                Let&apos;s Work Together
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
                {activeCta.title}
              </h2>
              <p className="text-white/95 text-sm sm:text-base leading-relaxed max-w-lg">
                {activeCta.description}
              </p>
              {activeCta.tagline && (
                <p className="text-amber-100 font-semibold text-sm">
                  {activeCta.tagline}
                </p>
              )}
            </div>

            {/* Right Side - Contact Details & CTA Buttons */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 sm:p-6 text-white">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/75 font-bold">
                      WhatsApp &amp; Call
                    </p>
                    <a
                      href={`tel:${phoneHref}`}
                      className="text-sm sm:text-base font-bold text-white hover:underline whitespace-nowrap"
                    >
                      {activeCta.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <MdEmail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-white/75 font-bold">
                      Email
                    </p>
                    <a
                      href={`mailto:${activeCta.email}`}
                      className="text-xs sm:text-base font-bold text-white hover:underline break-all sm:break-normal sm:whitespace-nowrap"
                    >
                      {activeCta.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-white/20">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white text-orange-600 font-bold rounded-xl shadow-sm hover:bg-orange-50 transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  Free Demo
                  <FaArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href={`https://wa.me/${phoneDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-emerald-600 text-white font-bold rounded-xl shadow-sm hover:bg-emerald-700 transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${phoneHref}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-slate-900 text-white font-bold rounded-xl shadow-sm hover:bg-slate-800 transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <FaPhoneAlt className="w-3 h-3" />
                  Call Now
                </a>
                <a
                  href={`mailto:${activeCta.email}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white/15 border border-white/30 text-white font-bold rounded-xl hover:bg-white/25 transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <FaEnvelope className="w-3 h-3" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Content - Premium White Design */}
      <div className="relative bg-gradient-to-b from-gray-50 to-white pt-24 pb-8 shadow-xl">
        
        {/* Decorative Top Element */}
        <div className="absolute -top-0.5 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent" />
        <div className="absolute -top-0.5 left-1/4 right-1/4 h-1 bg-orange-500 blur-sm" />
        
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 xl:gap-12">
            
            {/* Column 1 - Logo & About */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl blur-xl opacity-20" />
                <div className="relative bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-3 inline-block shadow-lg border border-orange-100">
                  <img
                    src="/assets/images/creovate_new.png"
                    alt="Creovate Logo"
                    className="h-12 sm:h-14 w-auto"
                  />
                </div>
              </div>
              
              <p className="text-black/80 text-sm leading-relaxed">
                Creovate Technologies builds modern, scalable websites and apps
                tailored for your business growth.
              </p>
              
              <div className="flex space-x-3 pt-2">
                {[
                  { icon: FaFacebookF, href: "https://www.facebook.com/profile.php?id=61578990689435", label: "Facebook", color: "hover:text-[#1877F2]" },
                  { icon: FaInstagram, href: "https://instagram.com/creovatetechnologies", label: "Instagram", color: "hover:text-[#E4405F]" },
                  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/creovate-technologies-022201378/", label: "LinkedIn", color: "hover:text-[#0A66C2]" },
                  { icon: MdEmail, href: "mailto:creovatetechnologies@gmail.com", label: "Email", color: "hover:text-[#EA4335]" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center text-black/60 ${social.color} hover:border-orange-300 hover:shadow-lg transition-all duration-300`}
                  >
                    <social.icon className="w-4.5 h-4.5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Column 2 - Our Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm font-bold text-black mb-5 tracking-wider uppercase flex items-center gap-2">
                <span className="w-1 h-5 bg-orange-500 rounded-full" />
                Our Services
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Web Development", href: "/services/web-development" },
                  { name: "Mobile App Development", href: "/services/mobile-app-development" },
                  { name: "UI/UX Design", href: "/services/ui-ux-design" },
                  { name: "AI Chatbot Integration", href: "/services/ai-chatbot-integration" },
                  { name: "Business Automation", href: "/services/business-automation" },
                  { name: "Custom Software Development", href: "/services/custom-software-development" },
                  { name: "SEO Services", href: "/services/seo-services" },
                  { name: "Digital Marketing", href: "/services/digital-marketing" },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Link 
                      to={item.href} 
                      className="group flex items-center gap-2 text-black/70 hover:text-orange-500 transition-all duration-300"
                    >
                      <FaChevronRight className="w-3.5 h-3.5 text-orange-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                      <span className="text-sm group-hover:translate-x-0.5 transition-transform">
                        {item.name}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3 - Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm font-bold text-black mb-5 tracking-wider uppercase flex items-center gap-2">
                <span className="w-1 h-5 bg-orange-500 rounded-full" />
                Quick Links
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Us", href: "/about" },
                  { name: "Services", href: "/services" },
                  { name: "Projects", href: "/projects" },
                  { name: "Career", href: "/career" },
                  { name: "Blog", href: "/blogs" },
                  { name: "Contact Us", href: "/contact" },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Link 
                      to={item.href} 
                      className="group flex items-center gap-2 text-black/70 hover:text-orange-500 transition-all duration-300"
                    >
                      <FaChevronRight className="w-3.5 h-3.5 text-orange-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                      <span className="text-sm group-hover:translate-x-0.5 transition-transform">
                        {item.name}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Column 4 - Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm font-bold text-black mb-5 tracking-wider uppercase flex items-center gap-2">
                <span className="w-1 h-5 bg-orange-500 rounded-full" />
                Get in Touch
              </h3>
              <div className="space-y-4">
                {[
                  { icon: MdEmail, text: "creovatetechnologies@gmail.com", href: "mailto:creovatetechnologies@gmail.com", label: "Email" },
                  { icon: BsFillTelephoneFill, text: "+91 9827373867", href: "tel:+919827373867", label: "Phone" },
                  { icon: MdLocationOn, text: "Bhubaneswar, Odisha, India", href: null, label: "Location" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-4 h-4 text-orange-500" />
                    </div>
                    {item.href ? (
                      <a 
                        href={item.href} 
                        className="text-black/70 hover:text-orange-500 transition-colors text-sm break-all group-hover:translate-x-0.5 transition-transform"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-black/70 text-sm">
                        {item.text}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Line - Premium with Black Text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="relative mt-12 pt-8"
          >
            {/* Decorative Line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />
            <div className="absolute -top-0.5 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-orange-400/0 via-orange-500 to-orange-400/0" />
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              {/* Copyright text - Black */}
              <p className="text-black/70 text-center sm:text-left text-base sm:text-lg">
                © {currentYear} <a href="/" className="font-semibold text-black hover:text-orange-500 transition-colors">Creovate Technologies</a>. 
                <span className="hidden sm:inline"> All rights reserved.</span>
              </p>
              
              {/* Footer links - Black */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm sm:text-base">
                {[
                  { name: "Privacy Policy", href: "#" },
                  { name: "Terms of Service", href: "#" },
                  { name: "Sitemap", href: "#" },
                ].map((item, index) => (
                  <React.Fragment key={index}>
                    <a 
                      href={item.href} 
                      className="text-black/50 hover:text-orange-500 transition-colors"
                    >
                      {item.name}
                    </a>
                    {index < 2 && (
                      <span className="w-px h-4 bg-black/20 hidden sm:block" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}