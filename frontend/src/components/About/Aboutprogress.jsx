import {
  CheckCircle2,
  Globe,
  MapPin,
  Rocket,
  TrendingUp,
} from "lucide-react";

const milestones = [
  {
    year: "2024",
    phase: "Phase 01",
    title: "Foundation of Creovate Technologies",
    description:
      "Established in Bhubaneswar, Odisha with a vision to help businesses grow through website development, digital marketing, SEO, and custom software solutions.",
    icon: MapPin,
    iconBg: "bg-orange-50 text-orange-600 ring-1 ring-orange-200/80",
    yearBadge: "bg-orange-500 text-white",
    achievements: [
      "Founded in Bhubaneswar",
      "10+ Projects Delivered",
      "Local Business Clients",
    ],
  },
  {
    year: "2025",
    phase: "Phase 02",
    title: "Technology & Service Expansion",
    description:
      "Expanded into mobile apps, MERN stack engineering, UI/UX design, AI chatbot integration, business automation, and custom software for clients across India.",
    icon: TrendingUp,
    iconBg: "bg-blue-50 text-blue-600 ring-1 ring-blue-200/80",
    yearBadge: "bg-blue-600 text-white",
    achievements: [
      "AI Chatbot Solutions",
      "Mobile App Development",
      "50+ Successful Projects",
    ],
  },
  {
    year: "2026",
    phase: "Phase 03",
    title: "Digital Growth & Automation",
    description:
      "Focused on advanced business automation, AI-powered customer support, SEO-driven growth strategies, and scalable web applications that generate real leads.",
    icon: Rocket,
    iconBg: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80",
    yearBadge: "bg-emerald-600 text-white",
    achievements: [
      "Business Automation",
      "SEO Growth Solutions",
      "Enterprise Applications",
    ],
  },
  {
    year: "Present",
    phase: "Phase 04",
    title: "Growing Across India",
    description:
      "Serving startups, SMEs, and enterprises with web, mobile, AI chatbot, SEO, digital marketing, and custom software solutions focused on measurable growth.",
    icon: Globe,
    iconBg: "bg-violet-50 text-violet-600 ring-1 ring-violet-200/80",
    yearBadge: "bg-violet-600 text-white",
    achievements: [
      "Pan India Clients",
      "AI & Automation Experts",
      "Long-Term Partnerships",
    ],
  },
];

export default function Aboutprogress() {
  return (
    <section className="relative bg-slate-50/70 border-y border-slate-100 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200/80 rounded-full px-3.5 py-1.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span className="text-orange-600 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              Our Journey
            </span>
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Path of{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Our Progress
            </span>
          </h2>
          <p className="text-slate-600 mt-2.5 text-sm sm:text-base leading-relaxed">
            Explore the key milestones that shaped our growth from Bhubaneswar
            to serving businesses across India.
          </p>
        </div>

        {/* All 4 Milestones Grid (Always Visible, Zero Animation Stalls) */}
        <div className="relative">
          {/* Subtle connecting timeline rail on large screens */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-orange-200 via-blue-200 to-violet-200"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {milestones.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.year}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-orange-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Top row: Icon + Year Pill */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-2xl ${item.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-xs ${item.yearBadge}`}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* Phase & Title */}
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {item.phase}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {item.description}
                  </p>

                  {/* Achievements pinned cleanly to bottom */}
                  <ul className="mt-auto pt-4 border-t border-slate-100 space-y-2">
                    {item.achievements.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
