// src/components/BusinessAutomation/BusinessAutomationContent.jsx
import React from "react";
import {
  FaCogs,
  FaSyncAlt,
  FaFileInvoiceDollar,
  FaUsersCog,
  FaChartLine,
  FaDatabase,
  FaCheckCircle,
  FaSearch,
  FaCode,
  FaRocket,
  FaShieldAlt,
  FaArrowRight,
  FaWhatsapp,
  FaNetworkWired,
} from "react-icons/fa";
import { SiPython, SiPostgresql } from "react-icons/si";
import { TbWebhook } from "react-icons/tb";

const BusinessAutomationContent = () => {
  const services = [
    {
      title: "Robotic Process Automation (RPA)",
      description:
        "Eliminate error-prone manual data entry by automating routine desktop, spreadsheet, and cross-application tasks with customized software bots.",
      icon: <FaCogs className="text-3xl text-orange-500" />,
      features: ["Spreadsheet & PDF Scraping", "Data Entry Bots", "Legacy System Bridging", "Zero Typing Errors"],
    },
    {
      title: "CRM & ERP Workflow Automation",
      description:
        "Connect leads, quotes, invoices, and dispatch automatically between your CRM (Zoho, Salesforce, HubSpot) and accounting software (Tally, QuickBooks).",
      icon: <FaSyncAlt className="text-3xl text-blue-600" />,
      features: ["Auto Lead Routing", "Quotation Automation", "Two-Way Data Sync", "Inventory Alerts"],
    },
    {
      title: "Automated Invoicing & Payment Reconciliation",
      description:
        "Generate GST-compliant invoices immediately upon order completion, send automated WhatsApp/email payment reminders, and auto-reconcile bank feeds.",
      icon: <FaFileInvoiceDollar className="text-3xl text-emerald-500" />,
      features: ["Instant Invoice Generation", "Payment Gateway Webhooks", "Auto-Reminders", "Bank Reconciliation"],
    },
    {
      title: "Employee & Customer Onboarding Workflows",
      description:
        "Streamline new client registration, KYC verification, contracts, and internal employee account provisioning with a single trigger.",
      icon: <FaUsersCog className="text-3xl text-purple-600" />,
      features: ["Digital Document Signing", "Automated Welcome Kits", "Access Provisioning", "HRMS Sync"],
    },
    {
      title: "Multi-System API Webhook Orchestration",
      description:
        "Build reliable, fault-tolerant middleware connecting custom cloud webhooks, third-party SaaS tools, and internal microservices.",
      icon: <FaNetworkWired className="text-3xl text-cyan-600" />,
      features: ["Real-time Webhook Listeners", "Retry Queues & Fallbacks", "Custom Middleware", "Payload Transformation"],
    },
    {
      title: "Executive Business Intelligence Dashboards",
      description:
        "Consolidate marketing spend, operational KPIs, inventory velocity, and revenue pipelines into real-time interactive business dashboards.",
      icon: <FaChartLine className="text-3xl text-rose-500" />,
      features: ["Automated Daily Summaries", "Real-time Profit Tracking", "Team Performance KPIs", "Scheduled Email Reports"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Discovery",
      title: "Workflow Audit & Bottleneck Mapping",
      description:
        "We shadow your daily operational routines to uncover repetitive tasks, data bottlenecks, and human error points costing you valuable hours.",
      deliverables: ["Process Flowchart", "Time & Cost Savings ROI Matrix", "Security & Data Clearance"],
      icon: <FaSearch className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      step: "02",
      phase: "Phase 2 · Architecture",
      title: "Logic Design & Trigger Blueprints",
      description:
        "Designing clear logical diagrams, conditions, exception handlers, and security tokens to govern how data seamlessly flows between systems.",
      deliverables: ["Webhook Architecture Blueprint", "Trigger & Action Logic Maps", "Data Transformation Rules"],
      icon: <FaCode className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      step: "03",
      phase: "Phase 3 · Engineering",
      title: "Custom Scripting & Connector Setup",
      description:
        "Developing Python/Node automation pipelines, configuring authenticated webhooks, and wiring endpoints across your existing software stack.",
      deliverables: ["API Webhook Endpoints", "Custom Middleware Scripts", "Encrypted Credential Vault"],
      icon: <FaCogs className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      step: "04",
      phase: "Phase 4 · Stress Testing",
      title: "Simulated Load & Edge-Case Testing",
      description:
        "Simulating high-volume transaction spikes, network timeouts, and malformed payloads to verify that retry loops and error handlers function flawlessly.",
      deliverables: ["Volume Stress Test Report", "Dead-Letter Queue Verification", "Failover Alert Check"],
      icon: <FaShieldAlt className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      step: "05",
      phase: "Phase 5 · Deployment & ROI",
      title: "Zero-Downtime Rollout & ROI Monitoring",
      description:
        "Seamless production release with zero disruption to daily workflows, accompanied by continuous telemetry, performance logging, and SLA maintenance.",
      deliverables: ["Live Production Switchover", "Staff Training & Video SOPs", "Real-Time Telemetry Dashboard"],
      icon: <FaRocket className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const techStack = [
    { name: "Python Automation", icon: <SiPython className="text-2xl text-blue-500" />, type: "Data Pipelines" },
    { name: "Webhook Middleware", icon: <TbWebhook className="text-2xl text-orange-500" />, type: "Real-Time Triggers" },
    { name: "PostgreSQL / DB", icon: <SiPostgresql className="text-2xl text-sky-600" />, type: "Data Warehouse" },
    { name: "Cloud Infrastructure", icon: <FaDatabase className="text-2xl text-emerald-600" />, type: "Scalable Execution" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/hero2.png"
            alt="Business Automation Services Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaCogs /> Operational Efficiency & Process Engineering
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              Business Automation Solutions
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              Eliminate repetitive manual tasks, integrate fragmented business software, and empower your team to achieve 10x output with custom automated workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            Scale Without Growing Overhead
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Transform Manual Busywork into High-Speed Automated Systems
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, we design and engineer smart automation pipelines that seamlessly connect your sales, operations, finance, and support channels. By removing human bottlenecks, your business moves faster, operates with zero data-entry errors, and unlocks measurable bottom-line savings.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Up to 80% Time Saved</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">99.9% Data Accuracy</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">Seamless System Integration</span>
            </div>
          </div>
        </div>

        {/* Specialized Capabilities Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Core Capabilities
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              End-to-End Automation Services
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
              Our Proven Methodology
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              How We Build Your Business Automation
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              A structured 5-phase engineering lifecycle designed to eliminate operational friction without disrupting day-to-day business.
            </p>

            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Audit</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 Architecture</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 Scripting</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 QA & Edge Cases</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">05 Launch & SLA</span>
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
                      Final Milestone · Continuous ROI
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
                      Automation Reliability Guarantee
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Zero Data Loss Fail-Safe Retry Queues</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Real-Time Alert Logging on Failure</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Zero Disruption to Existing Operations</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Ongoing Monthly Maintenance & Updates</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20Business%20Automation"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Automate Your Workflow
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
              Automation Tooling
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Technologies & Infrastructure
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
                Ready to Stop Wasting Hours on Busywork?
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1 mb-2">
                Get a Free Workflow Automation Audit
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Our engineers will analyze your manual processes and identify the fastest automation wins to save you 20+ hours each week.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20an%20Automation%20Audit"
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
                <span>Request Custom Plan</span>
                <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessAutomationContent;
