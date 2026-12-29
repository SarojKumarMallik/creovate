// src/components/BusinessAutomation/BusinessAutomationFAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const BusinessAutomationFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What types of business processes can be automated?",
      answer:
        "Almost any repetitive digital workflow can be automated: lead capture and CRM entry, invoice generation and dispatch, employee onboarding, automated email follow-ups, inventory reconciliation between ERPs and e-commerce stores, and cross-platform reporting.",
    },
    {
      question: "Do we need to replace our current software to automate?",
      answer:
        "No. We connect your existing software stack (such as Tally, Zoho, Google Workspace, QuickBooks, Shopify, and custom databases) using APIs, webhooks, and automation pipelines without disrupting your daily operations.",
    },
    {
      question: "What return on investment (ROI) can we expect?",
      answer:
        "Most businesses reduce manual administrative time by 60% to 85% within the first month. By eliminating manual data entry, processing errors drop to near zero and staff can focus on revenue-generating sales and client care.",
    },
    {
      question: "How secure is our automated business data?",
      answer:
        "We implement bank-grade TLS encryption, OAuth 2.0 token authentication, role-based access control, and complete audit logging. We ensure full GDPR and Indian IT Act data compliance.",
    },
    {
      question: "What happens if a connected third-party service experiences downtime?",
      answer:
        "Our automation engines feature automated retries, exponential backoff, dead-letter queues, and instant alert notifications (via WhatsApp or Slack) so no transaction or lead is ever lost.",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
      <div className="text-left mb-6">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
          FAQ
        </span>
        <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mt-1">
          Automation Questions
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

export default BusinessAutomationFAQ;
