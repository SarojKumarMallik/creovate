// src/components/DigitalMarketing/DigitalMarketingContent.jsx
import React from "react";
import {
  FaBullhorn,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaGoogle,
  FaChartLine,
  FaUsers,
  FaCheckCircle,
  FaRocket,
  FaShieldAlt,
  FaWhatsapp,
  FaArrowRight,
  FaFunnelDollar,
  FaEnvelopeOpenText,
  FaVideo,
} from "react-icons/fa";
import { SiGoogleads, SiMeta } from "react-icons/si";

const DigitalMarketingContent = () => {
  const services = [
    {
      title: "Meta Ads (Facebook & Instagram)",
      description:
        "High-ROI paid social campaigns designed with thumb-stopping video reels, multi-image carousels, and lookalike audience segmentation.",
      icon: <FaInstagram className="text-3xl text-pink-500" />,
      features: ["Creative Ad Copy & Design", "Custom & Lookalike Audiences", "Meta Conversions API (CAPI)", "Continuous A/B Testing"],
    },
    {
      title: "Google Search & Performance Max Ads",
      description:
        "Capture ready-to-buy customers at the precise moment they search for your products. We optimize negative keywords, quality scores, and conversion bids.",
      icon: <FaGoogle className="text-3xl text-blue-600" />,
      features: ["High-Intent Search Ads", "Performance Max Campaigns", "Negative Keyword Scrubbing", "Maximized Return on Ad Spend"],
    },
    {
      title: "LinkedIn B2B Lead Generation",
      description:
        "Target high-value enterprise decision-makers by job title, industry sector, and company size with tailored InMail, sponsored content, and lead forms.",
      icon: <FaLinkedinIn className="text-3xl text-blue-700" />,
      features: ["Account-Based Marketing (ABM)", "Lead Gen Forms", "Job Title / Industry Targeting", "C-Suite InMail Campaigns"],
    },
    {
      title: "Conversion Rate Optimization (CRO) & Funnels",
      description:
        "We turn more of your existing traffic into paying customers. We analyze user heatmaps, remove checkout friction, and build high-converting landing pages.",
      icon: <FaFunnelDollar className="text-3xl text-orange-500" />,
      features: ["Hotjar Heatmap Audits", "High-Converting Landing Pages", "Cart Abandonment Recovery", "Form Friction Reduction"],
    },
    {
      title: "Organic Social Media Growth & Video",
      description:
        "Build a loyal, engaged brand community. We plan, design, and script viral short-form video reels, educational carousels, and strategic thought leadership.",
      icon: <FaVideo className="text-3xl text-purple-600" />,
      features: ["Viral Reels & Shorts Scripting", "Custom Graphics & Carousels", "Content Calendar Management", "Brand Community Engagement"],
    },
    {
      title: "Automated Email & WhatsApp Marketing",
      description:
        "Nurture leads and increase customer lifetime value with automated welcome sequences, abandoned cart triggers, and broadcast promotional campaigns.",
      icon: <FaEnvelopeOpenText className="text-3xl text-emerald-500" />,
      features: ["Automated Drip Sequences", "WhatsApp Broadcasts", "Customer Segmentation", "High Open-Rate Copywriting"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Audit",
      title: "Audience Profiling & Funnel Audit",
      description:
        "We analyze your ideal customer profile (ICP), dissect competitor advertising playbooks, and identify leaks in your existing sales funnel.",
      deliverables: ["Customer Persona Dossier", "Competitor Ad Creative Teardown", "Funnel Bottleneck Report"],
      icon: <FaUsers className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      step: "02",
      phase: "Phase 2 · Creative",
      title: "Ad Creative & Copywriting Laboratory",
      description:
        "Our creative studio produces high-converting static banners, dynamic carousels, short-form video hooks, and direct-response psychological copy.",
      deliverables: ["High-Impact Ad Creatives", "Multi-Angle Copy Variations", "Interactive Staging Deck"],
      icon: <FaBullhorn className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      step: "03",
      phase: "Phase 3 · Setup",
      title: "Server-Side Tracking & Pixel Infrastructure",
      description:
        "Setting up bulletproof Meta Conversions API (CAPI), Google Tag Manager, GA4 events, and CRM webhooks to ensure 100% attribution accuracy.",
      deliverables: ["Meta CAPI Server Integration", "Google Tag Manager Container", "Custom Offline Event Sync"],
      icon: <FaFunnelDollar className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      step: "04",
      phase: "Phase 4 · Testing",
      title: "Rapid Multivariate Testing & Bid Tuning",
      description:
        "Testing multiple audience segments, creatives, and landing page variants simultaneously. Winning combinations are scaled while non-performers are cut.",
      deliverables: ["Multivariate Test Matrix", "Cost-Per-Lead (CPL) Optimization", "Daily Bid Adjustments"],
      icon: <FaChartLine className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      step: "05",
      phase: "Phase 5 · Scale",
      title: "Aggressive Scaling & ROAS Maximization",
      description:
        "Gradually expanding ad spend while defending profit margins, setting up automated retargeting funnels, and delivering real-time Looker Studio reporting.",
      deliverables: ["Scale Profitable Ad Spend", "Live Looker Studio Dashboard", "Weekly Performance Strategy Calls"],
      icon: <FaRocket className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const techStack = [
    { name: "Meta Ads Manager", icon: <SiMeta className="text-2xl text-blue-600" />, type: "Paid Social" },
    { name: "Google Ads", icon: <SiGoogleads className="text-2xl text-amber-500" />, type: "Search & PMax" },
    { name: "LinkedIn Ads", icon: <FaLinkedinIn className="text-2xl text-blue-700" />, type: "B2B Lead Gen" },
    { name: "Analytics & Tracking", icon: <FaChartLine className="text-2xl text-emerald-500" />, type: "Attribution" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/hero2.png"
            alt="Digital Marketing Agency in Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaBullhorn /> Performance Marketing & Brand Growth
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              Performance Digital Marketing
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              Scale customer acquisition with profitable Meta ads, high-intent Google campaigns, B2B LinkedIn funnels, and data-driven creative testing.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            Profitable Customer Acquisition
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Turn Paid Advertising Into a Predictable Revenue Machine
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, we don't burn budgets on vanity likes and clicks. We treat every advertising rupee like an investment, engineering conversion funnels, compelling ad creative, and server-side tracking that deliver positive Return on Ad Spend (ROAS) and measurable revenue.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">High ROAS Performance Focus</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Server-Side CAPI Tracking</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">100% In-House Creative Design</span>
            </div>
          </div>
        </div>

        {/* Specialized Capabilities Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Core Channels
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Multi-Channel Marketing Services
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 sm:p-7 rounded-3xl bg-gray-50/70 border border-gray-200/80 hover:border-orange-300 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="mb-4 p-3.5 rounded-2xl bg-white shadow-xs inline-block group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                    {service.title}
                  </h4>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200/60">
                  {service.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white text-gray-700 border border-gray-200/80"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Process */}
        <div className="space-y-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Execution Process
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              How We Scale Your Digital Campaigns
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              A scientific 5-step advertising framework prioritizing audience insights, creative testing, and maximum return on marketing spend.
            </p>

            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Audit</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 Creative Lab</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 Tracking</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 Testing</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">05 Scale & ROAS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {processSteps.slice(0, 4).map((step, sIdx) => (
              <div
                key={sIdx}
                className="relative p-6 sm:p-7 rounded-3xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
              >
                <span className="absolute top-3 right-4 text-6xl font-black text-gray-100/90 select-none group-hover:text-orange-100/70 transition-colors pointer-events-none">
                  {step.step}
                </span>

                <div>
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.gradient} shadow-md flex items-center justify-center text-white group-hover:scale-105 transition-transform`}>
                      {step.icon}
                    </div>
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${step.badgeColor}`}>
                      {step.phase}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2 relative z-10">
                    {step.title}
                  </h4>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4 relative z-10">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 relative z-10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                    Key Deliverables
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {step.deliverables.map((item, dIdx) => (
                      <span
                        key={dIdx}
                        className="inline-flex items-center gap-1.5 text-xs text-gray-700 bg-gray-50 border border-gray-200/70 px-2.5 py-1 rounded-lg"
                      >
                        <FaCheckCircle className="text-emerald-500 text-[10px] flex-shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Step 05 Featured Grand Milestone */}
          {(() => {
            const step5 = processSteps[4];
            return (
              <div className="relative rounded-3xl p-7 sm:p-9 bg-gradient-to-r from-slate-950 via-[#0a173b] to-slate-900 text-white border border-slate-800 shadow-2xl overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400"></div>

                <span className="absolute -bottom-6 -right-4 text-8xl font-black text-white/5 select-none pointer-events-none">
                  05
                </span>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
                      <FaRocket className="text-rose-400 text-xs" />
                      Final Milestone · Continuous ROAS Scaling
                    </div>

                    <h4 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3">
                      {step5.title}
                    </h4>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                      {step5.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {step5.deliverables.map((item, dIdx) => (
                        <span
                          key={dIdx}
                          className="inline-flex items-center gap-1.5 text-xs text-slate-200 bg-white/10 border border-white/15 px-3 py-1 rounded-lg backdrop-blur-sm"
                        >
                          <FaCheckCircle className="text-emerald-400 text-xs flex-shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest text-left">
                      Creovate Marketing Promise
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Real-Time Looker Studio Live Reports</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Pre-Launch Creative Approval Sign-Off</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Zero Hidden Markups or Media Surcharges</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Bi-Weekly Strategy & Pivot Meetings</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20Digital%20Marketing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Scale Your Marketing
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Tech Stack Grid */}
        <div>
          <div className="text-left mb-6">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Advertising Channels
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Platforms We Manage
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techStack.map((tech, tIdx) => (
              <div
                key={tIdx}
                className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 text-center flex flex-col items-center justify-center hover:bg-white hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="mb-2 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <span className="text-sm font-bold text-gray-900">{tech.name}</span>
                <span className="text-[11px] text-gray-500 mt-1">{tech.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Action Banner */}
        <div className="relative rounded-3xl p-8 md:p-10 bg-gradient-to-r from-[#070D1E] via-[#0A173B] to-[#0A1128] text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-rose-500 to-sky-400"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Ready to Stop Wasting Budget on Ineffective Ads?
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1 mb-2">
                Get a Free Ad Account & Funnel Audit
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                We'll review your existing ad accounts, conversion tracking, and creatives to identify where you're losing money and how to double your ROAS.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20a%20Marketing%20Audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all"
              >
                <FaWhatsapp className="text-lg" />
                WhatsApp Us
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition-all"
              >
                <span>Request Growth Plan</span>
                <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalMarketingContent;
