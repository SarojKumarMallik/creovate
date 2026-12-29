// src/components/DigitalMarketing/DigitalMarketingFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const DigitalMarketingFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Which platforms should my business run paid advertisements on?",
      answer:
        "The ideal platform depends on your business model: For B2C and e-commerce, Meta Ads (Instagram & Facebook) and Google Performance Max generate rapid customer volume. For B2B and enterprise services, Google Search Ads (capturing high-intent searches) and LinkedIn Campaign Manager yield the highest quality corporate leads.",
    },
    {
      question: "What minimum advertising budget is recommended to begin?",
      answer:
        "We recommend a minimum media budget of ₹15,000 to ₹30,000 per month for local testing, which allows algorithms to exit the learning phase and generate statistically significant conversion data. We optimize bids relentlessly to maximize your Return on Ad Spend (ROAS).",
    },
    {
      question: "Do you design the ad graphics, write the copy, and edit videos?",
      answer:
        "Yes, 100% full-service. Our in-house creative team writes high-converting ad copy, designs static carousels, and edits high-impact video reels and shorts tailored to each ad platform's best-performing formats.",
    },
    {
      question: "How do you track leads, sales, and Return on Ad Spend (ROAS)?",
      answer:
        "We configure server-side tracking (Meta Conversions API, Google Tag Manager, Google Analytics 4) to bypass browser ad-blockers and iOS privacy restrictions. Every rupee spent is linked directly to lead submissions, phone calls, or e-commerce purchases.",
    },
    {
      question: "Can we review and approve ad creatives before campaigns go live?",
      answer:
        "Always. Before any campaign or social media post is published, you receive an interactive approval staging deck with all copy, visual assets, targeting parameters, and budget allocations for your sign-off.",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
      <div className="text-left mb-6">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
          FAQ
        </span>
        <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mt-1">
          Marketing Questions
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

export default DigitalMarketingFAQ;
