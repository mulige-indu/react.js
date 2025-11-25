import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What is Frontend Mentor, and how will it help me?",
      answer:
        "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It’s suitable for all levels and ideal for portfolio building.",
    },
    {
      question: "Is Frontend Mentor free?",
      answer: "",
    },
    {
      question: "Can I use Frontend Mentor projects in my portfolio?",
      answer: "",
    },
    {
      question: "How can I get help if I’m stuck on a challenge?",
      answer: "",
    },
  ];

  const handleToggle = (index) => {
    if (openIndex === index) {
      setOpenIndex(-1);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  p-4">
      <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <span className="text-purple-600">✦</span> FAQs
        </h2>
        {faqs.map((faq, index) => (
          <div key={index} className="border-b last:border-b-0">
            <button
              onClick={() => handleToggle(index)}
              className="w-full flex justify-between items-center py-3 text-left font-medium text-gray-800"
            >
              <span>{faq.question}</span>
              {openIndex === index ? (
                <FiMinus className="text-purple-600" />
              ) : (
                <FiPlus className="text-purple-600" />
              )}
            </button>
            {openIndex === index && faq.answer && (
              <p className="text-sm text-gray-600 mb-3">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faqs