// src/components/MobileApp/MobileAppFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const MobileAppFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Do you build both iOS and Android applications?",
      answer: "Yes, we develop native apps using Swift (iOS) and Kotlin (Android), as well as cross-platform applications using React Native and Flutter that work flawlessly across both platforms with a single codebase.",
    },
    {
      question: "How long does it take to develop a custom mobile app?",
      answer: "A Minimum Viable Product (MVP) typically takes 6 to 10 weeks, while full-featured enterprise applications with complex backends, custom APIs, and real-time features take 12 to 16 weeks.",
    },
    {
      question: "Do you assist with Google Play and Apple App Store submissions?",
      answer: "Yes, we handle the complete deployment lifecycle, including developer account setup, provisioning profiles, asset creation, metadata optimization (ASO), and strict compliance checks to guarantee store approval.",
    },
    {
      question: "Can my app function offline without an active internet connection?",
      answer: "Yes, we engineer offline-first architectures using local caching, SQLite/WatermelonDB, and background synchronization so your users can access core features without connectivity.",
    },
    {
      question: "What post-launch maintenance and support do you provide?",
      answer: "We offer comprehensive SLAs covering OS version compatibility updates (new iOS & Android releases), security patches, bug fixes, performance monitoring, and server scaling.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="p-6 md:p-8">
        <div className="text-left mb-6">
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Got Questions?</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
            Mobile App FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-orange-200"
            >
              <button
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-orange-50/50 transition-colors duration-300 cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-sm md:text-base font-semibold text-gray-900 cursor-pointer">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 cursor-pointer">
                  {activeIndex === index ? (
                    <FaMinus className="text-orange-500 text-xs" />
                  ) : (
                    <FaPlus className="text-orange-500 text-xs" />
                  )}
                </span>
              </button>

              {activeIndex === index && (
                <div className="px-5 pb-4 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3 bg-gray-50/50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileAppFAQ;
