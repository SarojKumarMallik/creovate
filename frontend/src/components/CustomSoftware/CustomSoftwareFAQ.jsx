// src/components/CustomSoftware/CustomSoftwareFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const CustomSoftwareFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Why should we build custom software instead of buying off-the-shelf SaaS?",
      answer:
        "Off-the-shelf software charges expensive per-seat monthly subscription fees, forces you to fit rigid workflows, and doesn't give you intellectual property (IP) ownership. Custom software is 100% tailored to your competitive advantage, scales with zero per-user licensing fees, and becomes an invaluable enterprise asset you fully own.",
    },
    {
      question: "Do we own the full source code and intellectual property (IP)?",
      answer:
        "Yes, 100%. Upon project milestone completion, complete intellectual property rights, Git repositories, database schemas, and cloud deployment credentials are fully transferred to your company with zero lock-in.",
    },
    {
      question: "What technology stack do you recommend for enterprise custom software?",
      answer:
        "We choose proven, scalable technologies based on your performance needs. Our primary enterprise stack features React/Next.js for interactive frontends, Node.js or Python for microservice APIs, PostgreSQL or MongoDB for robust databases, and Docker/AWS for elastic cloud scaling.",
    },
    {
      question: "How do you handle software maintenance, bug fixes, and security patches?",
      answer:
        "We offer guaranteed Service Level Agreements (SLAs), 24/7 uptime monitoring, automated vulnerability scanning, and dedicated monthly sprint cycles for feature iterations and continuous performance tuning.",
    },
    {
      question: "Can you modernize or migrate our existing legacy software?",
      answer:
        "Yes. We specialize in legacy code refactoring, database migrations, monolith-to-microservice transitions, and cloud re-platforming without interrupting your live production operations.",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
      <div className="text-left mb-6">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
          FAQ
        </span>
        <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mt-1">
          Software Dev Questions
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

export default CustomSoftwareFAQ;
