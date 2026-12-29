// src/components/AiChatbot/AiChatbotFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const AiChatbotFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How does an AI chatbot train on our business data?",
      answer:
        "We use Retrieval-Augmented Generation (RAG) and secure vector databases (Pinecone, Weaviate). We feed your product catalogs, FAQs, SOP documents, and website data so the AI answers with 100% accuracy specific to your business without hallucinations.",
    },
    {
      question: "Can the chatbot integrate with WhatsApp and our CRM?",
      answer:
        "Yes! We build omnichannel chatbots that seamlessly deploy to your website widget, WhatsApp Business API, Facebook Messenger, Instagram DMs, and sync leads directly into Salesforce, HubSpot, or custom CRMs in real time.",
    },
    {
      question: "What happens when a query requires human intervention?",
      answer:
        "Our chatbots include intelligent sentiment detection and human handoff protocols. If a customer requires human escalation, the bot routes the chat with full conversation history to your live support team via email, WhatsApp, or Slack.",
    },
    {
      question: "Is our proprietary company data kept secure and private?",
      answer:
        "Strictly yes. We utilize enterprise API tiers (OpenAI Enterprise, Azure OpenAI, Google Cloud Vertex) with zero data retention policies. Your confidential business knowledge is never used to train public foundation models.",
    },
    {
      question: "How quickly can we launch a custom AI chatbot?",
      answer:
        "A customized, knowledge-grounded AI chatbot prototype can be trained and tested within 3 to 7 business days, with full omnichannel deployment and CRM integration completed in 1 to 2 weeks.",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
      <div className="text-left mb-6">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
          FAQ
        </span>
        <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mt-1">
          AI Chatbot Questions
        </h4>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="border border-gray-200/80 rounded-2xl overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className="w-full flex items-center justify-between p-4 text-left font-bold text-sm sm:text-base text-gray-800 hover:text-orange-600 transition-colors bg-gray-50/50"
            >
              <span>{faq.question}</span>
              <span className="p-1 rounded-full bg-white text-orange-500 text-xs shadow-xs flex-shrink-0 ml-2">
                {openIndex === idx ? <FaMinus /> : <FaPlus />}
              </span>
            </button>

            {openIndex === idx && (
              <div className="p-4 text-xs sm:text-sm text-gray-600 leading-relaxed bg-white border-t border-gray-100 text-left">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AiChatbotFAQ;
