import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { faqData } from "../../utils/faqData";

const FAQ = () => {
  const [openItems, setOpenItems] = useState([]);

    const toggleFAQ = (index) => {
        setOpenItems((prev) =>
            prev.includes(index)
            ? prev.filter((i) => i !== index)
            : [...prev, index]
        );
    };
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="uppercase tracking-widest text-[#FF9933] font-semibold">
            FAQs
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Frequently Asked Questions
          </h2>

          <p className="text-slate-500 mt-4">
            Everything you need to know before using Nagrik AI.
          </p>
        </motion.div>

        {/* FAQ List */}

        <div className="mt-14 space-y-5">
          {faqData.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                duration: 0.4,
              }}
              className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left bg-white hover:bg-slate-50 transition"
              >
                <h3 className="font-semibold text-lg text-slate-900">
                  {faq.question}
                </h3>

                {openItems.includes(index) ? (
                  <ChevronUp className="text-[#1E3A8A]" />
                ) : (
                  <ChevronDown className="text-slate-500" />
                )}
              </button>

              {openItems.includes(index) && (
                <div className="px-6 pb-6 text-slate-600 leading-8 bg-slate-50">
                  {faq.answer}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;