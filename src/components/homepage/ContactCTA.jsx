import { ArrowRight, BotMessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ContactCTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1E3A8A] via-[#2949b8] to-[#1E3A8A] text-white p-10 lg:p-16"
        >

          {/* Background Blur */}

          <div className="absolute -top-20 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

          <div className="absolute -bottom-20 -left-10 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Left */}

            <div className="max-w-2xl">

              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">

                <BotMessageSquare size={34} />

              </div>

              <h2 className="text-4xl font-bold leading-tight">
                Still Have Questions?
              </h2>

              <p className="mt-5 text-blue-100 text-lg leading-8">
                Let Nagrik AI guide you through government procedures,
                required documents, office details, fees, and timelines
                in just a few seconds.
              </p>

            </div>

            {/* Right */}

            <div className="flex flex-col sm:flex-row gap-4">

              <Link
                to="/chat"
                className="inline-flex items-center justify-center gap-2 bg-[#FF9933] hover:bg-orange-500 px-7 py-4 rounded-xl font-semibold transition"
              >
                Ask AI Assistant

                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl border border-white/30 hover:bg-white hover:text-[#1E3A8A] transition"
              >
                Browse Services
              </Link>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default ContactCTA;