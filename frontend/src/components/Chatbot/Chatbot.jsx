import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  MessageSquare,
  Send,
  X,
  Bot,
  RotateCcw,
  Minus,
  Maximize2,
  Minimize2,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import "./Chatbot.css";




const BOT_KNOWLEDGE = {
  greetings: {
    title: "Welcome to Creovate Technologies 👋",
    text: "Hello! I am Creovate's AI Concierge. We are a premier software engineering and AI agency based in Bhubaneswar, Odisha. We specialize in custom Web Development (MERN, React, Next.js), Mobile Apps (React Native, Flutter), and Autonomous AI Chatbots & Automations. How can we assist you with your project today?",
    highlights: [
      "Custom Full-Stack Web Development (MERN & Next.js)",
      "Native & Cross-Platform Mobile Apps (iOS & Android)",
      "Autonomous 24/7 AI Chatbots & Intelligent Agents",
      "Complimentary Technical Architecture & Discovery Session",
    ],
    techStack: ["MERN Stack", "Next.js", "AI Agents", "React Native", "Flutter", "Cloud"],
    actions: [
      { label: "Explore Web Development", href: "/services/web-development", isExternal: false },
      { label: "View All Services", href: "/services", isExternal: false },
      { label: "Chat on WhatsApp", href: "https://wa.me/919827373867?text=Hi%20Creovate,%20I'd%20like%20to%20discuss%20a%20project", isExternal: true },
    ],
  },
  mern: {
    title: "MERN Stack Architecture & Engineering",
    text: "MERN is an enterprise-grade full-stack JavaScript/TypeScript architecture comprising MongoDB, Express.js, React 19, and Node.js. At Creovate Technologies, MERN is our flagship development stack, engineered for high throughput, sub-second latency, and scalable multi-tenant web platforms.",
    highlights: [
      "MongoDB: High-performance NoSQL database for flexible data modeling and rapid queries",
      "Express.js: Lightweight, ultra-fast backend REST & GraphQL microservices",
      "React 19: Dynamic, component-driven client-side UI with seamless client state",
      "Node.js: Asynchronous event-driven server runtime handling high concurrent traffic",
      "Creovate Advantage: Production-grade JWT security, Redis caching & Docker deployment",
    ],
    techStack: ["MongoDB", "Express.js", "React 19", "Node.js", "Tailwind CSS", "REST / GraphQL"],
    actions: [
      { label: "View Web Development", href: "/services/web-development", isExternal: false },
      { label: "Build a MERN Project", href: "https://wa.me/919827373867?text=Hi%20Creovate,%20I%20want%20to%20build%20a%20MERN%20Stack%20application", isExternal: true },
      { label: "Request Tech Blueprint", href: "/contact", isExternal: false },
    ],
  },
  "web-dev": {
    title: "Full-Stack Web & SaaS Engineering",
    text: "Creovate Technologies specializes in building robust, secure, and lightning-fast web applications. We work with enterprise-grade architectures that scale seamlessly as your user base grows.",
    highlights: [
      "Custom Web Applications & SaaS Platforms (React 19, Next.js, Node.js)",
      "High-converting corporate websites with sub-second page loads",
      "Headless CMS, E-Commerce, and secure RESTful & GraphQL APIs",
      "SEO-first semantic structure and responsive cross-browser testing",
    ],
    techStack: ["React", "Next.js", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    actions: [
      { label: "View Web Development", href: "/services/web-development", isExternal: false },
      { label: "Consult on WhatsApp", href: "https://wa.me/919827373867?text=Hi%20Creovate,%20I'm%20looking%20for%20Web%20Development%20services", isExternal: true },
    ],
  },
  "app-dev": {
    title: "Cross-Platform Mobile App Development",
    text: "We build intuitive, fluid mobile applications for iOS and Android. Our team ensures that your product delivers native-grade performance with clean modular codebases.",
    highlights: [
      "Cross-platform efficiency using React Native & Flutter",
      "Native device integration (Biometrics, Push Notifications, Camera, GPS)",
      "Offline-first sync architectures with encrypted local storage",
      "Full App Store & Google Play submission management",
    ],
    techStack: ["React Native", "Flutter", "iOS Swift", "Android Kotlin", "Firebase"],
    actions: [
      { label: "View Mobile App Dev", href: "/services/mobile-app-development", isExternal: false },
      { label: "Discuss App Concept", href: "https://wa.me/919827373867?text=Hi%20Creovate,%20I%20have%20an%20app%20idea%20to%20discuss", isExternal: true },
    ],
  },
  "ai-bot": {
    title: "Enterprise AI Agents & Custom Chatbots",
    text: "We design and deploy autonomous AI assistants that integrate directly with your company's data, CRM, and customer support channels to automate operations 24/7.",
    highlights: [
      "RAG-powered conversational chatbots using OpenAI / Gemini / Claude models",
      "Website customer support & lead qualification automation",
      "WhatsApp & CRM multi-channel integration",
      "Private data grounding with strict data security protocols",
    ],
    techStack: ["OpenAI API", "Gemini AI", "LangChain", "Vector DBs", "Python", "Node.js"],
    actions: [
      { label: "View AI Chatbot Service", href: "/services/ai-chatbot-integration", isExternal: false },
      { label: "WhatsApp AI Demo", href: "https://wa.me/919827373867?text=Hello%20Creovate,%20I'd%20like%20to%20see%20an%20AI%20Chatbot%20demo", isExternal: true },
    ],
  },
  pricing: {
    title: "Project Estimations & Scope",
    text: "We offer transparent, milestone-based pricing with no hidden costs. Every project begins with a structured discovery phase to define clear deliverables, tech stack, and delivery milestones.",
    highlights: [
      "Custom quotes tailored precisely to your functional requirements",
      "Flexible engagement models: Fixed Bid or Dedicated Engineering Sprint",
      "Comprehensive warranty & post-launch support included",
      "Complimentary technical discovery and architectural blueprint",
    ],
    techStack: ["Free Estimate", "Transparent Milestones", "Fast Turnaround"],
    actions: [
      { label: "Get a Free Project Quote", href: "/contact", isExternal: false },
      { label: "Instant Quote on WhatsApp", href: "https://wa.me/919827373867?text=Hi%20Creovate,%20I'd%20like%20a%20price%20quote%20for%20my%20project", isExternal: true },
    ],
  },
  marketing: {
    title: "SEO, Performance & Growth Marketing",
    text: "Building great software is half the journey; getting customers is the other. Our growth specialists implement data-backed organic and paid strategies to drive high-intent inquiries.",
    highlights: [
      "Core Web Vitals & Technical SEO optimization for top Google ranking",
      "High-converting landing page design and A/B conversion rate optimization",
      "Data analytics setup (Google Analytics 4, Tag Manager, Heatmaps)",
      "Targeted Google & Meta advertising campaigns",
    ],
    techStack: ["Technical SEO", "Google Ads", "Conversion Rate Opt", "GA4"],
    actions: [
      { label: "Request SEO Audit", href: "/contact", isExternal: false },
      { label: "WhatsApp Growth Lead", href: "https://wa.me/919827373867?text=Hi%20Creovate,%20I'm%20interested%20in%20SEO%20and%20marketing", isExternal: true },
    ],
  },
  career: {
    title: "Careers & Internships at Creovate",
    text: "We are always looking for passionate full-stack developers, mobile engineers, UI/UX designers, and AI enthusiasts to build impactful software products with us.",
    highlights: [
      "Open roles in MERN Stack, React Native, AI Agents, and Growth Marketing",
      "Hands-on architectural ownership and enterprise client projects",
      "Competitive compensation with continuous learning and mentorship",
    ],
    techStack: ["Full-Time", "Internships", "Hybrid / Remote", "Bhubaneswar"],
    actions: [
      { label: "View Careers Page", href: "/career", isExternal: false },
      { label: "Send Resume via Email", href: "mailto:creovatetechnologies@gmail.com?subject=Job%20Application%20at%20Creovate", isExternal: true },
    ],
  },
  about: {
    title: "About Creovate Technologies",
    text: "Creovate Technologies is a digital engineering agency based in Bhubaneswar, Odisha, India. We empower businesses globally with high-impact software, scalable web systems, mobile apps, and autonomous AI automations.",
    highlights: [
      "Headquarters: Bhubaneswar, Odisha, India",
      "Global delivery model serving startups and enterprises worldwide",
      "Agile sprints, rigorous QA testing, and clean maintainable code",
      "Direct technical consultation with project architects",
    ],
    techStack: ["Bhubaneswar, Odisha", "Global Delivery", "Agile Sprints", "ISO Standards"],
    actions: [
      { label: "About Us", href: "/about", isExternal: false },
      { label: "Contact Us", href: "/contact", isExternal: false },
      { label: "Chat on WhatsApp", href: "https://wa.me/919827373867", isExternal: true },
    ],
  },
  contact: {
    title: "Connect with Creovate Leadership",
    text: "Our headquarters is based in Bhubaneswar, Odisha, serving domestic and international clients with modern digital solutions. You can reach our senior technical leads directly:",
    highlights: [
      "Direct Hotline / WhatsApp: +91 98273 73867",
      "Official Email: creovatetechnologies@gmail.com",
      "Headquarters: Bhubaneswar, Odisha, India",
      "Typical response time: Under 15 minutes during business hours",
    ],
    techStack: ["Phone", "WhatsApp", "Email", "Office"],
    actions: [
      { label: "Direct Phone Call", href: "tel:+919827373867", isExternal: true },
      { label: "Connect on WhatsApp", href: "https://wa.me/919827373867", isExternal: true },
      { label: "Submit Contact Form", href: "/contact", isExternal: false },
    ],
  },
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [typingStatus, setTypingStatus] = useState("Analyzing requirement...");
  const [copiedId, setCopiedId] = useState(null);
  const [feedbackGiven, setFeedbackGiven] = useState({});

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen, isExpanded]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen]);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (msgId, type) => {
    setFeedbackGiven((prev) => ({ ...prev, [msgId]: type }));
  };

  // Parses markdown bold (**text**), italics, bullets, and numbers into clean HTML without raw asterisks
  const renderFormattedText = (text, isUser) => {
    if (!text || typeof text !== "string") return null;

    // Join any lines where phone or email label and value were split across lines
    const sanitizedText = text
      .replace(/([📞📱✉️📧]?\s*(?:Phone|WhatsApp|Email|Office|Location|Address)\s*[:：])\s*\n\s*/gi, "$1 ")
      .replace(/(Phone\s*(?:\/\s*WhatsApp)?\s*[:：])\s*\n\s*/gi, "$1 ")
      .replace(/(Email\s*[:：])\s*\n\s*/gi, "$1 ");

    const lines = sanitizedText.split("\n");

    const formatInline = (str, keyPrefix) => {
      const parts = str.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);

      return parts.map((part, pIdx) => {
        const key = `${keyPrefix}-${pIdx}`;
        // **bold text**
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          const content = part.slice(2, -2);
          return (
            <strong
              key={key}
              className={`font-semibold ${isUser ? "text-white" : "text-slate-900"}`}
            >
              {content}
            </strong>
          );
        }
        // *italic text*
        if (part.startsWith("*") && part.endsWith("*") && part.length >= 3) {
          const content = part.slice(1, -1);
          return (
            <em key={key} className="italic">
              {content}
            </em>
          );
        }
        // `code`
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          const content = part.slice(1, -1);
          return (
            <code
              key={key}
              className={`px-1.5 py-0.5 rounded text-[11.5px] font-mono ${
                isUser
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-[#0052CC] border border-slate-200"
              }`}
            >
              {content}
            </code>
          );
        }

        // Render phone numbers and emails as non-breaking elements so they stay on one line
        const subTokens = part.split(/(\+91[\s\d-]{10,15}|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g);
        if (subTokens.length > 1) {
          return subTokens.map((sub, sIdx) => {
            const subKey = `${key}-${sIdx}`;
            if (/^\+91[\s\d-]{10,15}$/.test(sub.trim())) {
              return (
                <span key={subKey} className="whitespace-nowrap font-medium">
                  {sub}
                </span>
              );
            }
            if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(sub.trim())) {
              return (
                <a
                  key={subKey}
                  href={`mailto:${sub.trim()}`}
                  className={`whitespace-nowrap underline underline-offset-2 ${
                    isUser ? "text-white" : "text-[#0052CC] hover:text-blue-700"
                  }`}
                >
                  {sub}
                </a>
              );
            }
            return sub;
          });
        }

        return part;
      });
    };

    return lines.map((line, idx) => {
      const trimmed = line.trim();

      // Bullet line like "* item" or "- item"
      const bulletMatch = line.match(/^(\*|-|•)\s+(.*)$/);
      if (bulletMatch) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1 pl-0.5">
            <span
              className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                isUser ? "bg-white" : "bg-[#0052CC]"
              }`}
            />
            <div className="flex-1 leading-relaxed min-w-0">
              {formatInline(bulletMatch[2], `b-${idx}`)}
            </div>
          </div>
        );
      }

      // Numbered list like "1. item"
      const numberMatch = line.match(/^(\d+)\.\s+(.*)$/);
      if (numberMatch) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1 pl-0.5">
            <span
              className={`font-semibold text-xs mt-0.5 flex-shrink-0 ${
                isUser ? "text-white" : "text-[#0052CC]"
              }`}
            >
              {numberMatch[1]}.
            </span>
            <div className="flex-1 leading-relaxed min-w-0">
              {formatInline(numberMatch[2], `n-${idx}`)}
            </div>
          </div>
        );
      }

      // Empty line creates paragraph spacing
      if (!trimmed) {
        return <div key={idx} className="h-1.5" />;
      }

      return (
        <div key={idx} className="leading-relaxed min-w-0">
          {formatInline(line, `p-${idx}`)}
        </div>
      );
    });
  };

  const generateBotReply = (userText) => {
    const textLower = userText.toLowerCase().trim();

    let matchedKey = null;

    // Greetings check (matches "hi", "hii", "hello", "hey", etc.)
    if (/\b(hi|hii|hello|hey|namaste|greetings|hola|good morning|good afternoon|good evening|sup|yo)\b/i.test(textLower)) {
      matchedKey = "greetings";
    }
    // MERN Stack specific check
    else if (textLower.includes("mern") || textLower.includes("mongodb") || textLower.includes("mongo") || textLower.includes("express") || (textLower.includes("react") && textLower.includes("node"))) {
      matchedKey = "mern";
    }
    // AI Chatbots & Agents
    else if (textLower.includes("ai") || textLower.includes("chat") || textLower.includes("bot") || textLower.includes("agent") || textLower.includes("rag") || textLower.includes("llm") || textLower.includes("gpt") || textLower.includes("gemini")) {
      matchedKey = "ai-bot";
    }
    // Web Development & SaaS
    else if (textLower.includes("web") || textLower.includes("site") || textLower.includes("react") || textLower.includes("next") || textLower.includes("frontend") || textLower.includes("backend") || textLower.includes("saas") || textLower.includes("portal")) {
      matchedKey = "web-dev";
    }
    // Mobile Apps
    else if (textLower.includes("app") || textLower.includes("mobile") || textLower.includes("ios") || textLower.includes("android") || textLower.includes("flutter") || textLower.includes("react native")) {
      matchedKey = "app-dev";
    }
    // Pricing & Quotes
    else if (textLower.includes("cost") || textLower.includes("price") || textLower.includes("quote") || textLower.includes("budget") || textLower.includes("rate") || textLower.includes("package") || textLower.includes("how much") || textLower.includes("estimate")) {
      matchedKey = "pricing";
    }
    // SEO & Marketing
    else if (textLower.includes("seo") || textLower.includes("market") || textLower.includes("growth") || textLower.includes("rank") || textLower.includes("traffic") || textLower.includes("ads") || textLower.includes("campaign")) {
      matchedKey = "marketing";
    }
    // Careers & Jobs
    else if (textLower.includes("job") || textLower.includes("career") || textLower.includes("intern") || textLower.includes("hiring") || textLower.includes("vacancy") || textLower.includes("opening") || textLower.includes("apply") || textLower.includes("resume")) {
      matchedKey = "career";
    }
    // About & Company
    else if (textLower.includes("about") || textLower.includes("who are you") || textLower.includes("company") || textLower.includes("bhubaneswar") || textLower.includes("odisha") || textLower.includes("location") || textLower.includes("office") || textLower.includes("address")) {
      matchedKey = "about";
    }
    // Contact & Inquiries
    else if (textLower.includes("contact") || textLower.includes("call") || textLower.includes("email") || textLower.includes("phone") || textLower.includes("number") || textLower.includes("whatsapp") || textLower.includes("reach") || textLower.includes("talk") || textLower.includes("speak")) {
      matchedKey = "contact";
    }

    if (matchedKey && BOT_KNOWLEDGE[matchedKey]) {
      return BOT_KNOWLEDGE[matchedKey];
    }

    return {
      title: "Creovate Engineering Discovery",
      text: "Thank you for reaching out to Creovate Technologies! We design, architect, and deploy custom digital solutions—ranging from full-stack Web & MERN platforms to native/cross-platform Mobile Apps and Autonomous AI Chatbots. To discuss your exact requirements and get an architectural estimate, connect directly with our technical team.",
      highlights: [
        "Custom Web, Mobile & Enterprise AI Architecture",
        "Direct 1-on-1 discovery with senior technical architects",
        "Milestone-based delivery with continuous code deployment",
      ],
      techStack: ["Web Systems", "Mobile Apps", "AI Automation", "Cloud"],
      actions: [
        { label: "Discuss on WhatsApp", href: `https://wa.me/919827373867?text=Hi%20Creovate,%20I'm%20inquiring%20about:%20${encodeURIComponent(userText)}`, isExternal: true },
        { label: "Book a Discovery Call", href: "/contact", isExternal: false },
      ],
    };
  };

  const handleSendMessage = async (textToSend = null) => {
    const query = (textToSend || inputVal).trim();
    if (!query) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputVal("");
    setIsTyping(true);
    setTypingStatus("Analyzing requirement...");

    const phase1 = setTimeout(() => {
      setTypingStatus("Evaluating architecture & technical scope...");
    }, 1800);

    const phase2 = setTimeout(() => {
      setTypingStatus("Finalizing recommendation...");
    }, 3600);

    try {
      const rawApi = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const cleanApi = rawApi.replace(/\/api\/?$/, "");
      const isLocal = typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
      const apiUrl = isLocal ? "http://localhost:5000" : cleanApi;

      // Realistic typing pacing (600ms) for snappy, natural conversation
      const delayPromise = new Promise((resolve) => setTimeout(resolve, 600));

      let serverReply = null;
      try {
        const response = await axios.post(
          `${apiUrl}/api/chat`,
          {
            message: query,
            conversationHistory: messages,
          },
          { timeout: 7000 }
        );
        if (response?.data?.reply) {
          serverReply = response.data.reply;
        }
      } catch (err) {
        // Backend or OpenAI offline/quota reached; gracefully fall back to local trained knowledge
      }

      await delayPromise;

      clearTimeout(phase1);
      clearTimeout(phase2);

      const botResponse = generateBotReply(query);
      const displayText = serverReply || botResponse.text;

      const botMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        title: botResponse.title,
        text: displayText,
        highlights: botResponse.highlights,
        techStack: botResponse.techStack,
        actions: botResponse.actions,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
      setTypingStatus("Analyzing requirement...");
    } catch (err) {
      clearTimeout(phase1);
      clearTimeout(phase2);

      const botResponse = generateBotReply(query);
      const botMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        title: botResponse.title,
        text: botResponse.text,
        highlights: botResponse.highlights,
        techStack: botResponse.techStack,
        actions: botResponse.actions,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
      setTypingStatus("Analyzing requirement...");
    }
  };

  const handleReset = () => {
    setMessages([]);
    setIsTyping(false);
  };

  return (
    <>
      {/* ================= FLOATING LAUNCHER BUTTON (Visible when chat is closed) ================= */}
      <AnimatePresence>
        {!isOpen && (
          <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-[999] flex items-center">
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsOpen(true)}
              className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#081229] via-[#0A1B44] to-[#0052CC] border border-blue-500/40 hover:border-cyan-400 launcher-ambient-glow text-white shadow-2xl flex items-center justify-center transition-all duration-300 cursor-pointer chatbot-launcher-btn group"
              aria-label="Open Creovate AI Concierge"
            >
              <MessageSquare size={23} className="text-white transition-transform duration-200 group-hover:scale-110 drop-shadow-sm" />
              {/* Online pulse indicator */}
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-400 border-2 border-[#0A1B44]"></span>
              </span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* ================= CHATBOT CONCIERGE WINDOW ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              width: isExpanded ? "min(640px, calc(100vw - 1.5rem))" : "min(440px, calc(100vw - 1.5rem))",
              height: isExpanded ? "min(650px, calc(100dvh - 120px))" : "min(530px, calc(100dvh - 130px))",
            }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="chatbot-container chatbot-root fixed bottom-3 sm:bottom-6 right-3 sm:right-6 z-[1000] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden backdrop-blur-2xl max-h-[calc(100dvh-110px)]"
            style={{
              boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.35), 0 0 0 1px rgba(15, 23, 42, 0.08)",
            }}
          >
            {/* ================= HEADER ================= */}
            <div className="relative bg-gradient-to-r from-[#070D1E] via-[#0A173B] to-[#0A1128] text-white p-4 sm:p-5 select-none overflow-hidden border-b border-slate-800/80">
              {/* Signature Creovate 3-stripe top ambient bar */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-amber-500 via-rose-500 to-sky-400"></div>
              
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-2xl bg-white p-1.5 shadow-md flex items-center justify-center flex-shrink-0 border border-slate-600/40">
                    <img
                      src="/assets/images/favicon.png"
                      alt="Creovate"
                      className="w-full h-full object-contain p-0.5"
                    />
                    {/* Glowing active indicator dot */}
                    <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400 border-2 border-[#0A173B]"></span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-white tracking-tight">
                      Creovate Concierge
                    </h3>
                    <p className="text-[11px] text-cyan-300 font-medium mt-0.5">
                      Online • Instant Response
                    </p>
                  </div>
                </div>

                {/* Header Action Tools */}
                <div className="flex items-center gap-1 text-slate-400">
                  <button
                    onClick={handleReset}
                    title="Reset Conversation"
                    className="p-2 hover:text-white hover:bg-white/10 rounded-xl transition duration-150 cursor-pointer"
                    aria-label="Reset Conversation"
                  >
                    <RotateCcw size={15} />
                  </button>

                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    title={isExpanded ? "Standard Size" : "Expand Size"}
                    className="p-2 hover:text-white hover:bg-white/10 rounded-xl transition duration-150 hidden sm:block cursor-pointer"
                    aria-label="Expand Window"
                  >
                    {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                  </button>

                  <button
                    onClick={() => setIsOpen(false)}
                    title="Close"
                    className="p-2 hover:text-white hover:bg-white/10 rounded-xl transition duration-150 cursor-pointer"
                    aria-label="Close Chat"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
            </div>

            {/* ================= CHAT STREAM ================= */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 chat-pattern-bg chat-custom-scroll text-sm">
              {/* Executive Clean Welcome (Displayed when no conversation yet) */}
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="py-3 px-1 flex flex-col items-start text-left"
                >
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    How can we help your business today?
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Ask about our custom Web & Mobile Engineering, AI Chatbots, or request an instant scope & quote.
                  </p>

                  {/* Clean lightweight prompt suggestions with Creovate brand hover */}
                  <div className="mt-4 w-full flex flex-col gap-2">
                    {[
                      { label: "Web Architecture & SaaS Capabilities", query: "Tell me about your Web Development & SaaS capabilities." },
                      { label: "Mobile Apps (iOS & Android)", query: "What is your approach to Mobile App Development?" },
                      { label: "Custom AI Chatbots & Workflows", query: "How can you build an AI Chatbot for my company?" },
                      { label: "Project Timeline & Cost Estimate", query: "How much does a typical project cost and how do you estimate?" },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(item.query)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white hover:bg-gradient-to-r hover:from-white hover:to-blue-50/70 border border-slate-200/80 hover:border-blue-400/80 shadow-2xs hover:shadow-xs transition-all duration-150 text-xs font-semibold text-slate-700 hover:text-[#0052CC] flex items-center justify-between group cursor-pointer"
                      >
                        <span className="truncate pr-2">{item.label}</span>
                        <ArrowRight size={13} className="text-slate-400 group-hover:text-[#0052CC] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Message History */}
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-end gap-2 max-w-[96%] sm:max-w-[92%]">
                    {msg.sender === "bot" && (
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white p-1 border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-xs mb-1">
                        <img src="/assets/images/favicon.png" alt="Bot" className="w-full h-full object-contain" />
                      </div>
                    )}

                    <div
                      className={`px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-2xl shadow-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-[#081738] via-[#0A2255] to-[#0052CC] text-white shadow-md shadow-blue-950/20 border border-blue-900/60 rounded-br-xs font-medium text-[13.5px]"
                          : "bg-white text-slate-800 border border-slate-200/90 rounded-bl-xs shadow-sm"
                      }`}
                    >
                      {/* Bot Title Header */}
                      {msg.title && (
                        <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-slate-100">
                          <span className="text-xs font-bold text-slate-900 tracking-tight">
                            {msg.title}
                          </span>
                        </div>
                      )}

                      <div
                        className={`text-[13px] leading-relaxed space-y-1 ${
                          msg.sender === "user" ? "text-white font-medium" : "text-slate-700 font-normal"
                        }`}
                      >
                        {renderFormattedText(msg.text, msg.sender === "user")}
                      </div>

                      {/* Highlights Bullet List */}
                      {msg.highlights && msg.highlights.length > 0 && (
                        <div className="mt-3 space-y-1.5 bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                          {msg.highlights.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-[12px] text-slate-700">
                              <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-snug">{point}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech Stack Pills */}
                      {msg.techStack && msg.techStack.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="text-[10.5px] font-medium px-2 py-0.5 bg-blue-50 text-[#0052CC] rounded-md border border-blue-200/60"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Action CTAs */}
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                          {msg.actions.map((act, i) => (
                            <a
                              key={i}
                              href={act.href}
                              target={act.isExternal ? "_blank" : "_self"}
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 bg-slate-50 hover:bg-gradient-to-r hover:from-[#0052CC] hover:to-[#0066FF] text-slate-800 hover:text-white rounded-xl transition duration-200 border border-slate-200/90 shadow-2xs group cursor-pointer"
                            >
                              <span>{act.label}</span>
                              {act.isExternal ? (
                                <ExternalLink size={11} className="opacity-70 group-hover:opacity-100" />
                              ) : (
                                <ArrowRight size={11} className="opacity-70 group-hover:opacity-100" />
                              )}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message Meta Info (Timestamp, Copy & Feedback) */}
                  <div
                    className={`flex items-center gap-2 mt-1 px-1 text-[10.5px] text-slate-400 ${
                      msg.sender === "user" ? "justify-end" : "justify-start ml-10"
                    }`}
                  >
                    <span>{msg.time}</span>
                    {msg.sender === "bot" && (
                      <>
                        <span>•</span>
                        <button
                          onClick={() => handleCopy(msg.id, `${msg.title ? msg.title + "\n" : ""}${msg.text}`)}
                          className="hover:text-slate-700 flex items-center gap-1 transition cursor-pointer"
                          title="Copy text"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check size={11} className="text-emerald-500" />
                              <span className="text-emerald-600 font-medium">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={11} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleFeedback(msg.id, "up")}
                            className={`p-0.5 rounded hover:text-slate-700 transition cursor-pointer ${
                              feedbackGiven[msg.id] === "up" ? "text-emerald-500" : ""
                            }`}
                            title="Helpful"
                          >
                            <ThumbsUp size={11} />
                          </button>
                          <button
                            onClick={() => handleFeedback(msg.id, "down")}
                            className={`p-0.5 rounded hover:text-slate-700 transition cursor-pointer ${
                              feedbackGiven[msg.id] === "down" ? "text-rose-500" : ""
                            }`}
                            title="Not helpful"
                          >
                            <ThumbsDown size={11} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing State */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-xl bg-white p-1 border border-blue-200 flex items-center justify-center flex-shrink-0 shadow-xs animate-pulse">
                    <img src="/assets/images/favicon.png" alt="Bot" className="w-full h-full object-contain" />
                  </div>
                  <div className="bg-white border border-blue-100 rounded-2xl rounded-bl-xs px-4 py-3 shadow-xs flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#0052CC] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-[#0066FF] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                    <span className="text-xs text-slate-600 font-medium ml-1 transition-all duration-300">
                      {typingStatus}
                    </span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>


            {/* ================= INPUT DOCK ================= */}
            <div className="p-3 sm:p-4 bg-white border-t border-slate-100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Type your message or ask a question..."
                    disabled={isTyping}
                    className="w-full pl-4 pr-3 py-3 bg-slate-50 focus:bg-white text-slate-800 text-xs sm:text-sm rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all placeholder:text-slate-400 disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputVal.trim() || isTyping}
                  className="h-11 px-4 rounded-2xl bg-gradient-to-r from-[#0052CC] to-[#0066FF] hover:from-[#0041A3] hover:to-[#0052CC] active:scale-95 text-white flex items-center justify-center gap-1.5 transition-all duration-200 disabled:opacity-35 disabled:cursor-not-allowed shadow-md shadow-blue-900/20 flex-shrink-0 font-semibold text-xs border border-blue-400/40 cursor-pointer"
                  aria-label="Send message"
                >
                  <Send size={15} />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
