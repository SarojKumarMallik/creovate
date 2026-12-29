// src/components/AiChatbot/AiChatbotContent.jsx
import React from "react";
import {
  FaRobot,
  FaBrain,
  FaWhatsapp,
  FaComments,
  FaHeadset,
  FaChartLine,
  FaCheckCircle,
  FaSearch,
  FaCode,
  FaRocket,
  FaShieldAlt,
  FaArrowRight,
  FaCog,
  FaSyncAlt,
} from "react-icons/fa";
import { SiOpenai, SiPython } from "react-icons/si";
import { TbBrandTelegram } from "react-icons/tb";

const AiChatbotContent = () => {
  const services = [
    {
      title: "RAG & Custom Knowledge Base AI",
      description:
        "Ground intelligent LLM agents strictly in your business manuals, catalogs, and PDFs. Zero hallucinations, 100% accurate company-specific answers.",
      icon: <FaBrain className="text-3xl text-orange-500" />,
      features: ["Vector Embeddings", "Document Parsing", "Zero Hallucination Guardrails", "Multi-Source Sync"],
    },
    {
      title: "WhatsApp & Omnichannel Deployment",
      description:
        "Deploy 24/7 conversational bots across official WhatsApp Business API, website widgets, Facebook Messenger, and Instagram direct messages.",
      icon: <FaWhatsapp className="text-3xl text-emerald-500" />,
      features: ["WhatsApp Business API", "Live Web Chat Widget", "Instagram DMs", "Telegram Bots"],
    },
    {
      title: "Automated Lead Qualification & Booking",
      description:
        "Qualify prospect budgets, collect contact information, and automatically book meetings directly onto Google Calendar or Calendly in seconds.",
      icon: <FaChartLine className="text-3xl text-blue-600" />,
      features: ["Lead Qualification", "Calendar Booking", "CRM Instant Sync", "Drop-Off Followups"],
    },
    {
      title: "Intelligent Human Support Handoff",
      description:
        "Sentiment-aware escalation that detects customer frustration or VIP inquiries and smoothly routes the chat with full context to your human support agents.",
      icon: <FaHeadset className="text-3xl text-purple-600" />,
      features: ["Live Agent Escalation", "Slack / Email Alerts", "Context Preservation", "Sentiment Analysis"],
    },
    {
      title: "CRM & Enterprise API Integrations",
      description:
        "Connect your bot directly to Salesforce, HubSpot, Zoho, Google Sheets, or custom ERP REST APIs to trigger automated invoice lookups and order tracking.",
      icon: <FaSyncAlt className="text-3xl text-cyan-600" />,
      features: ["HubSpot & Salesforce", "Order Status Tracking", "Payment Webhooks", "Custom REST Endpoints"],
    },
    {
      title: "Enterprise Security & Privacy Guardrails",
      description:
        "SOC2 compliant zero data retention policies. Enterprise-grade encryption ensures proprietary company IP and customer queries are never stored or leaked.",
      icon: <FaShieldAlt className="text-3xl text-rose-500" />,
      features: ["Zero Data Retention", "PII Redaction", "End-to-End Encryption", "Role-Based Audit Logs"],
    },
  ];

  const processSteps = [
    {
      step: "01",
      phase: "Phase 1 · Mapping",
      title: "Knowledge Base & Intent Audit",
      description:
        "We audit your customer support transcripts, FAQ repositories, and product documentation to establish user intent models and safety boundaries.",
      deliverables: ["Knowledge Base Inventory", "Conversational Flowcharts", "Safety & Compliance Matrix"],
      icon: <FaSearch className="text-lg text-white" />,
      gradient: "from-blue-500 to-indigo-600",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      step: "02",
      phase: "Phase 2 · Training",
      title: "RAG & Vector Database Architecture",
      description:
        "Embedding company documents into secure vector databases with semantic retrieval pipelines to feed OpenAI / Claude / Gemini models accurate context.",
      deliverables: ["Vector Database Setup", "Chunking & Embedding", "Prompt Engineering Library"],
      icon: <FaCode className="text-lg text-white" />,
      gradient: "from-purple-500 to-pink-600",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      step: "03",
      phase: "Phase 3 · Integration",
      title: "Omnichannel & CRM Connection",
      description:
        "Integrating the bot into your website, WhatsApp Business API, and syncing conversation data directly into your CRM and customer support ticketing software.",
      deliverables: ["WhatsApp API Webhook", "Web Chat Widget Styling", "CRM Contact Synchronization"],
      icon: <FaCog className="text-lg text-white" />,
      gradient: "from-amber-500 to-orange-600",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      step: "04",
      phase: "Phase 4 · Stress Testing",
      title: "Adversarial Testing & Guardrails",
      description:
        "Rigorous red-teaming and prompt-injection testing to guarantee the chatbot never reveals system prompts, hallucinates prices, or behaves off-brand.",
      deliverables: ["Red-Teaming Penetration Report", "Human Handoff Verification", "PII Redaction Audit"],
      icon: <FaShieldAlt className="text-lg text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      step: "05",
      phase: "Phase 5 · Launch & AI Tuning",
      title: "Production Launch & Continuous Feedback",
      description:
        "Deploying live to customers with continuous analytics monitoring. Real user queries are periodically evaluated to refine embeddings and expand answers.",
      deliverables: ["Live Production Deployment", "Weekly Accuracy Analytics", "24/7 SLA Uptime Guarantee"],
      icon: <FaRocket className="text-2xl text-white" />,
      gradient: "from-rose-500 to-orange-500",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const techStack = [
    { name: "OpenAI GPT-4o", icon: <SiOpenai className="text-2xl text-emerald-600" />, type: "LLM Foundation" },
    { name: "WhatsApp Cloud API", icon: <FaWhatsapp className="text-2xl text-emerald-500" />, type: "Omnichannel" },
    { name: "Python / FastAPI", icon: <SiPython className="text-2xl text-blue-500" />, type: "RAG Backend" },
    { name: "Telegram Bot API", icon: <TbBrandTelegram className="text-2xl text-sky-500" />, type: "Messaging" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 lg:h-[420px] overflow-hidden relative">
          <img
            src="/assets/video/ai.webp"
            alt="AI Chatbot Integration Company Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
              <FaRobot /> Enterprise Generative AI & Automation
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              AI Chatbot Integration Services
            </h1>

            <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
              Automate customer support, capture high-intent leads 24/7, and deploy intelligent conversational AI agents across your website and WhatsApp without hallucinations.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-10 text-left space-y-12">
        {/* Executive Overview */}
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
            24/7 Intelligent Automation
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1 mb-4">
            Convert Every Visitor Into a Qualified Opportunity with Custom AI
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            At <strong>Creovate Technologies</strong>, we build conversational AI chatbots powered by cutting-edge Large Language Models (LLMs) and custom vector databases. Our solutions answer complex customer questions, schedule meetings, process support tickets, and integrate seamlessly into your existing CRM.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-center gap-3">
              <FaCheckCircle className="text-orange-500 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">80%+ Support Query Deflection</span>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">&lt;2 Second Instant Response</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800">100% WhatsApp API Verified</span>
            </div>
          </div>
        </div>

        {/* Specialized Capabilities Grid */}
        <div>
          <div className="text-left mb-8">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
              Core Solutions
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              End-to-End Chatbot Capabilities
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
              Implementation Roadmap
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-2">
              How We Build & Deploy Your AI Chatbot
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl leading-relaxed">
              From knowledge base ingestion to production omnichannel deployment with continuous hallucination prevention.
            </p>

            <div className="hidden sm:flex items-center gap-2 pt-4 pb-2 text-xs font-semibold text-gray-500 overflow-x-auto">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">01 Audit</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200">02 RAG Setup</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">03 Omnichannel</span>
              <span className="text-gray-300">➔</span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">04 Red-Teaming</span>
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
                      Final Milestone · Live Production Rollout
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
                      AI Accuracy Guarantee
                    </span>
                    <div className="space-y-2 text-left text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Zero Data Retention Privacy Compliance</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Instant Human Fallback & Escalation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Real-Time Lead Alert Notifications</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Continuous Model Accuracy Calibration</span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20AI%20Chatbot%20Integration"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      Deploy Your AI Chatbot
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
              AI Frameworks & Platforms
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
              Technologies Powering Our AI Agents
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
                Ready to Automate Customer Inquiries?
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1 mb-2">
                Get an AI Chatbot Built For Your Business
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Let us build a customized, 24/7 intelligent agent tailored to your products, services, and CRM.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.me/919827373867?text=Hi%20Creovate%2C%20I%20am%20interested%20in%20an%20AI%20Chatbot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all"
              >
                <FaWhatsapp className="text-lg" />
                WhatsApp Demo
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition-all"
              >
                <span>Request Custom Quote</span>
                <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiChatbotContent;
