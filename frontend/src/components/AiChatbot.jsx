// src/components/AiChatbot.jsx - AI Chatbot Integration Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import AiChatbotContent from "./AiChatbot/AiChatbotContent";
import AiChatbotFAQ from "./AiChatbot/AiChatbotFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const AiChatbot = () => {
  const title = "AI Chatbot Integration Services in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies integrates custom Generative AI chatbots, WhatsApp Business bots, and RAG knowledge-base agents for enterprise automation.";
  const canonical = "https://creovatetechnologies.in/services/ai-chatbot-integration";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="AI Chatbot Integration Bhubaneswar, WhatsApp Chatbot, ChatGPT for Business, RAG Vector Search, Conversational AI Odisha"
        canonical={canonical}
        imageAlt="AI Chatbot Integration Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "AI Chatbot Integration", url: "/services/ai-chatbot-integration" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AI Chatbot Integration",
            serviceType: "AI Chatbot Integration",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="AI Chatbot Integration"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "AI Chatbot Integration", link: "/services/ai-chatbot-integration" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <AiChatbotContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/ai-chatbot-integration" />
              <AiChatbotFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AiChatbot;
