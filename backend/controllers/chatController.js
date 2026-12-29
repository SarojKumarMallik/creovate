// backend/controllers/chatController.js
// Autonomous Smart Chatbot Controller for Creovate Technologies

export const handleChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "A valid message is required.",
      });
    }

    const q = message.toLowerCase().trim();
    let reply = "Thank you for reaching out to Creovate Technologies! We specialize in custom Web Development (MERN, Next.js), Mobile App Development (Flutter, React Native), UI/UX Design, Business Automation, SEO, and Performance Marketing. Connect with our technical team on WhatsApp at +91 98273 73867 or email creovatetechnologies@gmail.com.";

    // Greetings
    if (/\b(hi|hii|hello|hey|namaste|greetings|hola|good morning|good afternoon|good evening|sup|yo)\b/i.test(q)) {
      reply = "Hello! 👋 Welcome to Creovate Technologies. We are a premier software engineering and digital transformation agency based in Bhubaneswar, Odisha. We design and build enterprise Web Applications (MERN & Next.js), Native/Cross-platform Mobile Apps, UI/UX Design, and Custom Software. How can we help turn your idea into reality today?";
    }
    // MERN Stack
    else if (q.includes("mern") || q.includes("mongodb") || q.includes("express") || (q.includes("react") && q.includes("node"))) {
      reply = "MERN Stack is our flagship full-stack architecture comprising MongoDB (NoSQL Database), Express.js (High-performance API framework), React 19 (Component-driven dynamic UI), and Node.js (Scalable event-driven runtime). At Creovate Technologies, we engineer enterprise-grade MERN web apps, SaaS platforms, and custom business portals with sub-second response times, JWT security, and cloud scalability. Connect with us on WhatsApp at +91 98273 73867 to architect your MERN application.";
    }
    // Web Development
    else if (q.includes("web") || q.includes("website") || q.includes("next") || q.includes("frontend") || q.includes("backend") || q.includes("saas") || q.includes("portal")) {
      reply = "Creovate Technologies architects modern, high-performance web applications using MERN Stack, Next.js, and cloud systems. We offer custom web development, corporate portals, e-commerce, and high-concurrency SaaS platforms with SEO-first semantic design. Explore our Web Development services or reach out on WhatsApp (+91 98273 73867) for a free technical consultation.";
    }
    // Mobile Apps
    else if (q.includes("app") || q.includes("mobile") || q.includes("flutter") || q.includes("ios") || q.includes("android") || q.includes("react native") || q.includes("play store") || q.includes("app store")) {
      reply = "We develop cross-platform and native mobile apps for iOS and Android using React Native and Flutter. We manage everything from UI/UX design to biometrics, camera/GPS integrations, local offline-first databases, and 100% guaranteed App Store / Google Play approval. Reach out on WhatsApp at +91 98273 73867 to discuss your mobile app concept.";
    }
    // UI/UX Design
    else if (q.includes("ui") || q.includes("ux") || q.includes("design") || q.includes("figma") || q.includes("prototype") || q.includes("wireframe")) {
      reply = "Our UI/UX design studio crafts intuitive, human-centered web and mobile experiences. From exploratory customer research and low-to-high fidelity clickable Figma prototypes to complete atomic design systems, we build interfaces that maximize user engagement and business conversion. Connect with our design leads on WhatsApp at +91 98273 73867.";
    }
    // Business Automation
    else if (q.includes("automation") || q.includes("automate") || q.includes("rpa") || q.includes("workflow") || q.includes("webhook") || q.includes("crm integration")) {
      reply = "Creovate Technologies engineers smart business automation pipelines, robotic process automation (RPA), and multi-system webhook connectors. We automate manual data entry, invoicing, customer onboarding, and ERP/CRM syncing (Zoho, Salesforce, Tally) to save your team 20+ hours each week. Message us on WhatsApp (+91 98273 73867) for a free automation audit.";
    }
    // AI & Chatbots
    else if (q.includes("ai") || q.includes("chat") || q.includes("bot") || q.includes("agent") || q.includes("rag") || q.includes("llm")) {
      reply = "We engineer 24/7 intelligent AI Chatbots and conversational automation agents. We integrate state-of-the-art models with your company's proprietary data, documents, CRM, and WhatsApp Business API using secure zero-hallucination guardrails. Reach us on WhatsApp at +91 98273 73867 to see a live demo.";
    }
    // Custom Software Development
    else if (q.includes("custom software") || q.includes("software development") || q.includes("erp") || q.includes("microservice") || q.includes("docker") || q.includes("database")) {
      reply = "We engineer bespoke enterprise software, internal ERP/CRM systems, and scalable cloud microservices tailored specifically to your operating model with 100% source code IP ownership and zero per-seat licensing fees. Contact our architects on WhatsApp at +91 98273 73867.";
    }
    // SEO & Search Engine Optimization
    else if (q.includes("seo") || q.includes("rank") || q.includes("google ranking") || q.includes("keywords") || q.includes("organic traffic") || q.includes("backlink")) {
      reply = "Our White-Hat SEO services help businesses dominate Google's first page. We provide technical Core Web Vitals optimization, high-intent keyword mapping, local SEO (Google Maps 3-pack), on-page semantic structure, and high-authority digital PR backlinks. Connect on WhatsApp (+91 98273 73867) to request a complimentary SEO audit.";
    }
    // Digital Marketing & Ads
    else if (q.includes("market") || q.includes("marketing") || q.includes("ads") || q.includes("meta ads") || q.includes("google ads") || q.includes("facebook ads") || q.includes("social media") || q.includes("lead gen")) {
      reply = "We manage performance digital marketing across Meta Ads (Instagram & Facebook), Google Search & Performance Max, and LinkedIn B2B campaigns. With server-side tracking (CAPI) and high-converting creative testing, we focus strictly on high Return on Ad Spend (ROAS) and qualified customer acquisition. Inquire on WhatsApp at +91 98273 73867.";
    }
    // Pricing & Quotes
    else if (q.includes("price") || q.includes("cost") || q.includes("quote") || q.includes("budget") || q.includes("rate") || q.includes("estimate") || q.includes("how much")) {
      reply = "Our pricing is transparent, flexible, and milestone-based with no hidden fees. We offer fixed-bid milestone contracts as well as dedicated sprint engagements, accompanied by a complimentary architectural discovery phase. Reach our team on WhatsApp at +91 98273 73867 or book a call on our contact page to get a customized estimate.";
    }
    // Careers & Jobs
    else if (q.includes("job") || q.includes("career") || q.includes("intern") || q.includes("hiring") || q.includes("opening") || q.includes("apply") || q.includes("vacancy")) {
      reply = "Creovate Technologies is actively hiring talented MERN developers, mobile engineers, UI/UX designers, and digital growth specialists. Check our open roles on our Careers page or email your resume directly to creovatetechnologies@gmail.com with your portfolio and experience.";
    }
    // About & Location
    else if (q.includes("about") || q.includes("who are you") || q.includes("company") || q.includes("bhubaneswar") || q.includes("odisha") || q.includes("location") || q.includes("office") || q.includes("address")) {
      reply = "Creovate Technologies is a digital engineering consultancy headquartered in Bhubaneswar, Odisha, India. We partner with startups and forward-thinking enterprises globally to design, build, and scale world-class software, mobile apps, and digital platforms. Contact us at +91 98273 73867 or visit our office in Bhubaneswar.";
    }
    // Contact & Inquiries
    else if (q.includes("contact") || q.includes("call") || q.includes("phone") || q.includes("email") || q.includes("number") || q.includes("whatsapp") || q.includes("reach") || q.includes("talk") || q.includes("speak")) {
      reply = "You can connect directly with our technical leads via WhatsApp or phone call at +91 98273 73867, email us at creovatetechnologies@gmail.com, or submit a message on our Contact page. Our team typically replies within 15 minutes during business hours.";
    }

    return res.status(200).json({
      success: true,
      reply,
      source: "internal",
    });
  } catch (error) {
    console.error("Chat Error:", error);
    return res.status(500).json({
      success: false,
      message: "An internal server error occurred.",
    });
  }
};
