import {
  Award,
  CheckCircle2,
  Cpu,
  Handshake,
  Rocket,
  Shield,
  Target,
  TrendingUp,
} from "lucide-react";

const coreValues = [
  {
    title: "Quality-Driven Development",
    description:
      "We focus on delivering high-quality websites, mobile apps, AI solutions, and software products that are reliable, secure, and built for long-term success.",
    icon: Shield,
    stats: "Client Satisfaction",
    statValue: "98%",
    features: ["Quality Assurance", "Secure Solutions", "Performance Focused"],
  },
  {
    title: "Client Collaboration",
    description:
      "We believe in transparent communication and strong partnerships, working closely with clients to achieve their business goals.",
    icon: Handshake,
    stats: "Projects Delivered",
    statValue: "50+",
    features: ["Transparent Process", "Dedicated Support", "Long-Term Partnerships"],
  },
  {
    title: "Innovation & Technology",
    description:
      "By leveraging modern technologies, AI automation, cloud platforms, and scalable frameworks, we build future-ready digital solutions.",
    icon: Cpu,
    stats: "Technologies Used",
    statValue: "20+",
    features: ["AI Integration", "Modern Frameworks", "Business Automation"],
  },
  {
    title: "Growth-Focused Approach",
    description:
      "Our solutions are designed to increase visibility, generate quality leads, improve efficiency, and help businesses achieve sustainable growth.",
    icon: TrendingUp,
    stats: "Happy Clients",
    statValue: "25+",
    features: ["Business Growth", "Lead Generation", "ROI Focused"],
  },
];

export default function Aboutcorevalues() {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-white to-slate-100 py-12 sm:py-14 lg:py-16 overflow-hidden">
      {/* Soft static ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 bg-orange-300/20 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-50 rounded-full px-4 py-1.5 border border-orange-200 mb-3">
            <Rocket className="w-3.5 h-3.5 text-orange-600" />
            <span className="text-orange-600 text-xs font-bold uppercase tracking-wider">
              Purpose &amp; Direction
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            Our Guiding{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Principles
            </span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            These core values define who we are, what we stand for, and how we
            deliver exceptional value to our clients.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {coreValues.map((value) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-orange-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Icon Section */}
                <div className="relative flex items-center justify-between mb-5">
                  <div className="w-13 h-13 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-md shadow-orange-500/20 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <Award className="w-5 h-5 text-orange-400 fill-orange-100" />
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold mb-2.5 text-slate-900 group-hover:text-orange-600 transition-colors duration-200">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed mb-5 text-sm">
                  {value.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                  {value.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs text-slate-600"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Stats Badge pinned neatly to bottom */}
                <div className="mt-auto inline-flex items-center gap-2.5 bg-orange-50 rounded-full px-3.5 py-2 border border-orange-200/80 w-fit">
                  <Target className="w-4 h-4 text-orange-600 shrink-0" />
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-orange-600 tabular-nums">
                      {value.statValue}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {value.stats}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
