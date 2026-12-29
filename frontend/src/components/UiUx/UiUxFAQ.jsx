// src/components/UiUx/UiUxFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const UiUxFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What design deliverables do you provide at the end of the project?",
      answer: "You receive organized, developer-ready Figma files with interactive clickable prototypes, a full design system (color tokens, typography, auto-layout components, icon library), design specs, and exported production assets.",
    },
    {
      question: "What tools do you use for UI/UX design and prototyping?",
      answer: "Our primary tool is industry-standard Figma for collaborative design, auto-layout, and prototyping. We also utilize Framer, ProtoPie for advanced micro-interactions, and Adobe Creative Suite for specialized graphics.",
    },
    {
      question: "Can you redesign our existing web or mobile app to improve conversions?",
      answer: "Yes, we conduct comprehensive UX audits to identify friction points, drop-off stages, and navigation issues, followed by a modernized redesign that significantly boosts user retention and conversion rates.",
    },
    {
      question: "How do you ensure seamless handoff between designers and developers?",
      answer: "We build strictly using developer-aligned component properties, CSS flexbox/grid auto-layouts, spacing tokens, and clean naming conventions so engineering teams can implement designs with 100% pixel fidelity.",
    },
    {
      question: "Do you design according to accessibility standards (WCAG)?",
      answer: "Yes, all our color contrasts, font scales, tap target sizes, and interactive states comply with WCAG 2.1 AA standards to ensure an inclusive experience for every user.",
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
            UI/UX FAQs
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

export default UiUxFAQ;
