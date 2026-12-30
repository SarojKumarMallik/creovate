// src/components/Home/StatsCounter.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Package, Smile, Users } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const stats = [
  {
    value: 43,
    label: "Projects Finished",
    sublabel: "Websites & Digital Products",
    icon: Briefcase,
    iconStyle: "bg-orange-50 text-orange-600 ring-1 ring-orange-200/80",
    plusGradient: "from-orange-500 to-amber-500",
    underline: "from-orange-500 to-amber-400",
  },
  {
    value: 25,
    label: "Happy Clients",
    sublabel: "Businesses Across India",
    icon: Smile,
    iconStyle: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80",
    plusGradient: "from-emerald-500 to-teal-500",
    underline: "from-emerald-500 to-teal-400",
  },
  {
    value: 11,
    label: "Team Members",
    sublabel: "Developers & Designers",
    icon: Users,
    iconStyle: "bg-blue-50 text-blue-600 ring-1 ring-blue-200/80",
    plusGradient: "from-blue-600 to-cyan-500",
    underline: "from-blue-500 to-cyan-400",
  },
  {
    value: 2,
    label: "Products",
    sublabel: "In-House Digital Solutions",
    icon: Package,
    iconStyle: "bg-violet-50 text-violet-600 ring-1 ring-violet-200/80",
    plusGradient: "from-violet-600 to-purple-500",
    underline: "from-violet-500 to-purple-400",
  },
];

export default function StatsCounter() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const [counts, setCounts] = useState(() => stats.map(() => 0));

  useEffect(() => {
    if (!isInView) return undefined;

    const duration = 1600;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(stats.map((stat) => Math.round(stat.value * eased)));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-6 sm:py-8 bg-white border-y border-slate-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: smoothEase,
                }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:shadow-slate-200/70 px-5 py-5 flex flex-col items-center text-center transition-[box-shadow,border-color] duration-300 overflow-hidden"
              >
                {/* Icon chip */}
                <div
                  className={`mb-2.5 w-10 h-10 rounded-xl ${stat.iconStyle} flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Crisp number */}
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums leading-none">
                  {counts[i]}
                  <span
                    className={`bg-gradient-to-r ${stat.plusGradient} bg-clip-text text-transparent`}
                  >
                    +
                  </span>
                </div>

                {/* Label */}
                <h3 className="mt-2 text-sm font-bold text-slate-900">
                  {stat.label}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {stat.sublabel}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
