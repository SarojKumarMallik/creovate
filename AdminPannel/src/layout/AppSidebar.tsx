import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  FilePlus2,
  FileText,
  FolderKanban,
  Globe,
  LayoutDashboard,
  ListChecks,
  LogOut,
  MessageSquare,
  Star,
  X,
} from "lucide-react";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";
import companyLogo from "../Asserts/creovate_new.png";

const blogSubItems = [
  { name: "Add Post", path: "/blog/add", icon: FilePlus2 },
  { name: "Manage Posts", path: "/blog/manage", icon: ListChecks },
];

const seoSubItems = [
  { name: "Add Page SEO", path: "/page-seo/add", icon: FilePlus2 },
  { name: "Manage Page SEO", path: "/page-seo/manage", icon: ListChecks },
];

const testimonialSubItems = [
  { name: "Add Testimonial", path: "/testimonials/add", icon: FilePlus2 },
  { name: "Manage Testimonials", path: "/testimonials/manage", icon: ListChecks },
];

export default function AppSidebar() {
  const { isMobileOpen, toggleMobileSidebar } = useSidebar();
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isBlogSection =
    location.pathname.startsWith("/blog/") ||
    location.pathname === "/create-blog";
  const isSeoSection =
    location.pathname.startsWith("/page-seo/") ||
    location.pathname === "/page-seo";
  const isTestimonialSection =
    location.pathname.startsWith("/testimonials/") ||
    location.pathname === "/testimonials";
  const [blogMenuOpen, setBlogMenuOpen] = useState(isBlogSection);
  const [seoMenuOpen, setSeoMenuOpen] = useState(isSeoSection);
  const [testimonialMenuOpen, setTestimonialMenuOpen] = useState(
    isTestimonialSection
  );

  useEffect(() => {
    if (isBlogSection) {
      setBlogMenuOpen(true);
    }
  }, [isBlogSection]);

  useEffect(() => {
    if (isSeoSection) {
      setSeoMenuOpen(true);
    }
  }, [isSeoSection]);

  useEffect(() => {
    if (isTestimonialSection) {
      setTestimonialMenuOpen(true);
    }
  }, [isTestimonialSection]);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const closeOnMobile = () => {
    if (isMobileOpen) toggleMobileSidebar();
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-screen w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800 text-slate-200 flex flex-col transition-transform duration-200 shadow-xl ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0`}
    >
      {/* Top Brand Header */}
      <div className="h-16 px-4 border-b border-white/10 flex items-center justify-between shrink-0">
        <Link
          to="/"
          className="flex items-center bg-white rounded-lg px-2.5 py-1.5 shadow-sm"
          onClick={closeOnMobile}
        >
          <img
            src={companyLogo}
            alt="Creovate Technologies"
            className="h-7 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={toggleMobileSidebar}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <p className="px-3 mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
          Main Menu
        </p>
        <ul className="space-y-1.5">
          {/* Dashboard */}
          <li>
            <Link
              to="/"
              onClick={closeOnMobile}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                location.pathname === "/"
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25"
                  : "text-slate-300 hover:bg-blue-500/10 hover:text-white"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  location.pathname === "/" ? "bg-white/20 text-white" : "bg-white/5"
                }`}
              >
                <LayoutDashboard
                  className={`w-4 h-4 ${
                    location.pathname === "/" ? "text-white" : "text-blue-400"
                  }`}
                />
              </span>
              <span className="truncate">Dashboard</span>
            </Link>
          </li>

          {/* Blog Management Dropdown */}
          <li>
            <button
              type="button"
              onClick={() => setBlogMenuOpen((prev) => !prev)}
              aria-expanded={blogMenuOpen}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isBlogSection
                  ? "bg-white/10 text-white font-semibold"
                  : "text-slate-300 hover:bg-emerald-500/10 hover:text-white"
              }`}
            >
              <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-white/5">
                <FileText className="w-4 h-4 text-emerald-400" />
              </span>
              <span className="truncate flex-1 text-left">Blog Management</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  blogMenuOpen ? "rotate-180 text-white" : ""
                }`}
              />
            </button>

            {blogMenuOpen && (
              <ul className="mt-1.5 ml-5 pl-3 border-l border-white/10 space-y-1">
                {blogSubItems.map(({ name, path, icon: SubIcon }) => {
                  const active =
                    location.pathname === path ||
                    (path === "/blog/manage" &&
                      location.pathname === "/create-blog");
                  return (
                    <li key={path}>
                      <Link
                        to={path}
                        onClick={closeOnMobile}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                          active
                            ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-md shadow-orange-500/20"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <SubIcon className="w-4 h-4 shrink-0" />
                        <span>{name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>

          {/* Categories */}
          <li>
            <Link
              to="/create-category"
              onClick={closeOnMobile}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                location.pathname === "/create-category"
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25"
                  : "text-slate-300 hover:bg-violet-500/10 hover:text-white"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  location.pathname === "/create-category"
                    ? "bg-white/20 text-white"
                    : "bg-white/5"
                }`}
              >
                <FolderKanban
                  className={`w-4 h-4 ${
                    location.pathname === "/create-category"
                      ? "text-white"
                      : "text-violet-400"
                  }`}
                />
              </span>
              <span className="truncate">Categories</span>
            </Link>
          </li>

          {/* Page SEO Dropdown */}
          <li>
            <button
              type="button"
              onClick={() => setSeoMenuOpen((prev) => !prev)}
              aria-expanded={seoMenuOpen}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isSeoSection
                  ? "bg-white/10 text-white font-semibold"
                  : "text-slate-300 hover:bg-cyan-500/10 hover:text-white"
              }`}
            >
              <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-white/5">
                <Globe className="w-4 h-4 text-cyan-400" />
              </span>
              <span className="truncate flex-1 text-left">Page SEO</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  seoMenuOpen ? "rotate-180 text-white" : ""
                }`}
              />
            </button>

            {seoMenuOpen && (
              <ul className="mt-1.5 ml-5 pl-3 border-l border-white/10 space-y-1">
                {seoSubItems.map(({ name, path, icon: SubIcon }) => {
                  const active =
                    location.pathname === path ||
                    (path === "/page-seo/manage" &&
                      location.pathname === "/page-seo");
                  return (
                    <li key={path}>
                      <Link
                        to={path}
                        onClick={closeOnMobile}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                          active
                            ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-md shadow-orange-500/20"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <SubIcon className="w-4 h-4 shrink-0" />
                        <span>{name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>

          {/* Testimonials Dropdown */}
          <li>
            <button
              type="button"
              onClick={() => setTestimonialMenuOpen((prev) => !prev)}
              aria-expanded={testimonialMenuOpen}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isTestimonialSection
                  ? "bg-white/10 text-white font-semibold"
                  : "text-slate-300 hover:bg-amber-500/10 hover:text-white"
              }`}
            >
              <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-white/5">
                <Star className="w-4 h-4 text-amber-400" />
              </span>
              <span className="truncate flex-1 text-left">Testimonials</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  testimonialMenuOpen ? "rotate-180 text-white" : ""
                }`}
              />
            </button>

            {testimonialMenuOpen && (
              <ul className="mt-1.5 ml-5 pl-3 border-l border-white/10 space-y-1">
                {testimonialSubItems.map(({ name, path, icon: SubIcon }) => {
                  const active =
                    location.pathname === path ||
                    (path === "/testimonials/manage" &&
                      location.pathname === "/testimonials");
                  return (
                    <li key={path}>
                      <Link
                        to={path}
                        onClick={closeOnMobile}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                          active
                            ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-md shadow-orange-500/20"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <SubIcon className="w-4 h-4 shrink-0" />
                        <span>{name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>

          {/* Enquiries */}
          <li>
            <Link
              to="/enquiries"
              onClick={closeOnMobile}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                location.pathname === "/enquiries"
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25"
                  : "text-slate-300 hover:bg-orange-500/10 hover:text-white"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  location.pathname === "/enquiries"
                    ? "bg-white/20 text-white"
                    : "bg-white/5"
                }`}
              >
                <MessageSquare
                  className={`w-4 h-4 ${
                    location.pathname === "/enquiries"
                      ? "text-white"
                      : "text-orange-400"
                  }`}
                />
              </span>
              <span className="truncate">Enquiries</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Bottom Sign Out */}
      <div className="p-3 border-t border-white/10 shrink-0">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 hover:text-rose-200 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
