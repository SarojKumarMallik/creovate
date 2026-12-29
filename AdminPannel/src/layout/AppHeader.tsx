import { Calendar, Menu } from "lucide-react";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";

export default function AppHeader() {
  const { toggleMobileSidebar } = useSidebar();
  const { admin } = useAuth();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0 shadow-sm shadow-slate-200/40">
      {/* Left: Mobile Menu Toggle */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={toggleMobileSidebar}
          aria-label="Open menu"
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Right: Date Pill + Admin Profile Card */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-medium text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-orange-500" />
          <span>{today}</span>
        </div>

        {admin && (
          <div className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-50 to-slate-50 border border-orange-200/60">
            <div className="relative shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white text-xs font-bold flex items-center justify-center uppercase shadow-sm">
                {admin.email.charAt(0)}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-xs font-semibold text-slate-900 truncate max-w-[190px]">
                {admin.email}
              </p>
              <p className="text-[11px] font-medium text-orange-600 capitalize">
                {admin.role}
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
