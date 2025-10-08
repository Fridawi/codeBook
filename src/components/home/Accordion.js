import { useState } from "react";

function Accordion({ faq }) {
  const [showId, setShowId] = useState(null);

  const handleToggle = (id) => {
    setShowId(showId === id ? null : id);
  };
  return (
    <div>
      <h2 id={`accordion-flush-heading-${faq.id}`}>
        <button
          type="button"
          className="text-lg flex items-center justify-between w-full py-5 font-medium text-left text-gray-500 border-b border-gray-200 dark:border-gray-700 dark:text-gray-400"
          onClick={() => handleToggle(faq.id)}
          aria-expanded={showId === faq.id ? "true" : "false"}
          aria-controls={`accordion-flush-body-${faq.id}`}
        >
          <span className="text-xl text-slate-900 dark:text-white">
            {faq.question}
          </span>
          <svg
            data-accordion-icon
            className={`w-6 h-6 shrink-0 transform transition-transform ${
              showId === faq.id ? "rotate-180" : ""
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            ></path>
          </svg>
        </button>
      </h2>
      {showId === faq.id && (
        <div
          id={`accordion-flush-body-${faq.id}`}
          className="py-5 border-b border-gray-200 dark:border-gray-700"
          aria-labelledby={`accordion-flush-heading-${faq.id}`}
        >
          <p className="text-lg mb-2 text-gray-500 dark:text-gray-400">
            {faq.answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default Accordion;
