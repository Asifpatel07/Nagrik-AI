import { AlertTriangle, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Disclaimer = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-amber-50 border border-amber-200 rounded-3xl p-8 lg:p-10 shadow-sm"
        >

          <div className="flex flex-col lg:flex-row gap-6">

            {/* Icon */}

            <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0">

              <AlertTriangle
                className="text-amber-600"
                size={34}
              />

            </div>

            {/* Content */}

            <div>

              <h2 className="text-2xl font-bold text-slate-900">
                Important Disclaimer
              </h2>

              <p className="mt-4 text-slate-600 leading-8">

                Nagrik AI is an independent AI-powered assistant created to
                simplify government procedures and improve citizen awareness.
                We are <span className="font-semibold">not affiliated with any Government department.</span>

              </p>

              <p className="mt-4 text-slate-600 leading-8">

                Although we collect information from official government
                portals and manually verify it, AI-generated responses may
                occasionally be incomplete or outdated due to policy changes.

              </p>

              <p className="mt-4 text-slate-600 leading-8">

                Before submitting any application or visiting a government
                office, always verify the latest information using the
                official government website.

              </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[
                    "Official Government Sources",
                    "AI Summarized Guidance",
                    "Human Verification",
                    "Always Verify Before Applying",
                ].map((item) => (
                    <div
                    key={item}
                    className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 p-4"
                    >
                    <div className="w-3 h-3 rounded-full bg-green-600"></div>
                    <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                ))}
            </div>
              {/* Buttons */}

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to="/services"
                  className="bg-[#1E3A8A] text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
                >
                  Browse Services
                </Link>

                <Link
                  to="/chat"
                  className="flex items-center gap-2 border border-slate-300 px-6 py-3 rounded-xl hover:bg-white transition"
                >
                  Ask AI Assistant

                  <ExternalLink size={18} />

                </Link>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Disclaimer;