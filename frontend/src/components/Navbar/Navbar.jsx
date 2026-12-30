import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import TopBar from "./TopBar";

const menuItems = [
  { name: "Home", link: "/" },
  { name: "About Us", link: "/about" },
  { name: "Services", link: "/services" },
  { name: "Projects", link: "/projects" },
  { name: "Career", link: "/career" },
  { name: "Blog", link: "/blogs" },
  { name: "Contact Us", link: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isActive = (link) => {
    if (link === "/") return pathname === "/";
    if (link === "/blogs") {
      return pathname.startsWith("/blogs") || pathname.startsWith("/blog");
    }
    return pathname === link || pathname.startsWith(`${link}/`);
  };

  return (
    <>
      {/* Top Contact Bar — scrolls away naturally (NOT sticky) */}
      <div className="hidden md:block relative z-40">
        <TopBar />
      </div>

      {/* Sticky Wrapper for Navbar */}
      <div
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out ${
          scrolled ? "pt-2 px-3 sm:px-5 lg:px-8" : "pt-0 px-0"
        }`}
      >
        <header
          className={`w-full mx-auto transition-all duration-300 ease-out ${
            scrolled
              ? "rounded-full bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.08)]"
              : "rounded-none bg-white border-b border-slate-100 shadow-xs"
          }`}
        >
          <div
            className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 ease-out ${
              scrolled
                ? "px-4 sm:px-6 lg:px-8 h-[58px] sm:h-[62px]"
                : "px-4 sm:px-6 lg:px-8 h-[64px] sm:h-[70px]"
            }`}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0">
              <img
                src="/assets/images/creovate_new.png"
                alt="Creovate Technologies"
                className={`w-auto object-contain select-none transition-all duration-300 ease-out ${
                  scrolled ? "h-[36px] sm:h-[40px]" : "h-[42px] sm:h-[46px]"
                }`}
              />
            </Link>

            {/* Desktop Pill Menu */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center"
            >
              <ul
                className={`flex items-center gap-0.5 lg:gap-1 whitespace-nowrap rounded-full transition-all duration-300 ${
                  scrolled
                    ? "bg-slate-100/80 p-1"
                    : "bg-slate-50/90 border border-slate-200/60 p-1"
                }`}
              >
                {menuItems.map((item) => {
                  const active = isActive(item.link);
                  return (
                    <li key={item.link}>
                      <Link
                        to={item.link}
                        className={`relative px-3 lg:px-3.5 py-1.5 rounded-full text-[12.5px] lg:text-[14px] font-semibold transition-colors duration-200 inline-flex items-center ${
                          active
                            ? "text-orange-600"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="activeNavPill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-orange-200/70"
                          />
                        )}
                        <span className="relative z-10">{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Desktop CTA Button */}
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 px-4 lg:px-5 py-2 text-xs lg:text-sm font-bold text-white rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-sm shadow-orange-500/25 hover:shadow-md hover:shadow-orange-500/35 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 group"
            >
              <span>Get Free Demo</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-700 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-pointer"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Backdrop Overlay */}
      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] z-[60] transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Slide-Out Sidebar Drawer */}
      <aside
        aria-label="Mobile Navigation"
        className={`md:hidden fixed top-0 left-0 h-full w-[80%] max-w-xs bg-white shadow-2xl z-[70] flex flex-col transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
          <Link to="/" onClick={() => setIsOpen(false)}>
            <img
              src="/assets/images/creovate_new.png"
              alt="Creovate Technologies"
              className="h-9 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-pointer"
            aria-label="Close Navigation Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <ul className="space-y-1.5">
            {menuItems.map((item) => {
              const active = isActive(item.link);
              return (
                <li key={item.link}>
                  <Link
                    to={item.link}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-full text-[15px] font-semibold transition-colors duration-200 ${
                      active
                        ? "bg-orange-50 text-orange-600"
                        : "text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                    }`}
                  >
                    <span>{item.name}</span>
                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-bold text-white rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-500/25 transition-all"
          >
            <span>Get Free Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </>
  );
}
