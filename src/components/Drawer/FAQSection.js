"use client";
import { useState } from "react";
import { FaPlus, FaMinus} from "react-icons/fa";

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      {/* Question Section */}
      <button
        className="flex justify-between items-center w-full text-gray-900 font-semibold text-lg p-6 bg-white hover:bg-gray-50 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-left pr-4 break-words whitespace-normal">{question}</span>
        <div className="flex-shrink-0">
          {isOpen ? (
            <FaMinus className="text-teal-600 w-5 h-5 transition-transform duration-200 cursor-pointer" />
          ) : (
            <FaPlus className="text-teal-600 w-5 h-5 transition-transform duration-200 cursor-pointer" />
          )}
        </div>
      </button>

      {/* Answer Section with smooth animation */}
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-6 bg-gray-50 text-gray-700 text-base border-t border-gray-200 break-words whitespace-normal leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
};

export default FAQItem;
