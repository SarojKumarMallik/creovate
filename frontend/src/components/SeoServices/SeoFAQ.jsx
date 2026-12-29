// src/components/SeoServices/SeoFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const SeoFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How long does it take to see real results from SEO?",
      answer:
        "Typically, initial keyword movement and indexation improvements are visible within 4 to 8 weeks. Substantial organic traffic growth, top 3 Google rankings, and high-volume customer inquiries usually accelerate between months 3 to 6 as search engine authority compounds.",
    },
    {
      question: "Do you use safe, White-Hat SEO techniques?",
      answer:
        "100% yes. We strictly follow Google Search Essentials (Webmaster Guidelines). We never use shady PBNs, automated spam backlinks, or keyword stuffing. Our focus is technical precision, outstanding content value, high-authority PR mentions, and exceptional user experience.",
    },
    {
      question: "Can you help our local business rank #1 in Bhubaneswar and Odisha?",
      answer:
        "Absolutely. Our Local SEO package optimizes your Google Business Profile (Google Maps), builds local citations in leading Odisha directories, generates localized reviews, and ranks geo-targeted keywords like 'near me' and city-specific queries.",
    },
    {
      question: "How do you measure and report SEO campaign progress?",
      answer:
        "You receive transparent, real-time Looker Studio dashboards tracking organic clicks, impressions, target keyword ranking positions (from Google Search Console), and tangible lead form / phone call conversions.",
    },
    {
      question: "What is the difference between On-Page and Technical SEO?",
      answer:
        "On-Page SEO focuses on search intent, content quality, keyword density, meta tags, and internal linking. Technical SEO focuses on site architecture, Core Web Vitals speed scores, schema markup, mobile friendliness, XML sitemaps, and fixing crawl errors.",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
      <div className="text-left mb-6">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
          FAQ
        </span>
        <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mt-1">
          SEO Questions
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

export default SeoFAQ;
