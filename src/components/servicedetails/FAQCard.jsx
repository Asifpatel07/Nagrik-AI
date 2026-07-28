import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQCard = ({ service }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
      <h2 className="text-2xl font-bold mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {service.faqs?.map((faq, index) => (
          <div
            key={index}
            className="border border-slate-200 rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-5 text-left hover:bg-slate-50 transition"
            >
              <span className="font-semibold">{faq.q}</span>

              {activeIndex === index ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}
            </button>

            {activeIndex === index && (
              <div className="px-5 pb-5 text-slate-600 leading-7">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQCard;