import { ArrowRight, Bot, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Badge from "../common/Badge";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Background Blur */}
      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl"></div>
      <div className="absolute top-10 right-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            {/* Badge */}

            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#1E3A8A] border border-blue-100 rounded-full px-4 py-2 text-sm font-medium mb-6">

              <ShieldCheck size={18} />

              Trusted Government Guidance

            </div>

            {/* Heading */}

            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">

              Government Services

              <span className="block text-[#1E3A8A]">

                Simplified.

              </span>

            </h1>

            {/* Description */}

            <p className="mt-8 text-lg text-slate-600 leading-8 max-w-xl">

              Know exactly which documents you need, where to go,
              how much it costs and how long it takes before visiting
              any government office.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <NavLink
                to="/chat"
                className="flex items-center gap-2 bg-[#FF9933] hover:bg-orange-500 transition text-white px-6 py-4 rounded-xl shadow-lg"
              >
                Ask AI Assistant

                <ArrowRight size={18} />

              </NavLink>

              <NavLink
                to="/services"
                className="border border-slate-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition px-6 py-4 rounded-xl"
              >
                Browse Services
              </NavLink>

            </div>

            {/* Stats */}

            <div className="mt-14 grid grid-cols-3 gap-8">

              <div>

                <h2 className="text-3xl font-bold text-[#1E3A8A]">

                  50+

                </h2>

                <p className="text-slate-500">

                  Government Services

                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold text-[#1E3A8A]">

                  24x7

                </h2>

                <p className="text-slate-500">

                  AI Assistance

                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold text-[#1E3A8A]">

                  100%

                </h2>

                <p className="text-slate-500">

                  Free to Use

                </p>

              </div>

            </div>

          </motion.div>

          {/* Right Illustration */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="rounded-3xl bg-white shadow-2xl border border-slate-200 p-10">

              <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto">

                <Bot
                  size={42}
                  className="text-[#1E3A8A]"
                />

              </div>

              <h3 className="text-center mt-6 text-2xl font-bold">

                AI Government Assistant

              </h3>

              <p className="text-center text-slate-500 mt-4">

                Get instant answers for certificates,
                documents, fees, timelines and government procedures.

              </p>

              <div className="mt-8 bg-slate-100 rounded-xl p-5">

                <p className="font-semibold">

                  Example Question

                </p>

                <p className="mt-2 text-slate-600">

                  "How can I apply for an Income Certificate in Maharashtra?"

                </p>

              </div>

            </div>

            {/* Floating Card */}

            <div className="absolute -left-8 top-10 bg-white rounded-xl shadow-lg p-4 border border-slate-200">

              <p className="text-sm font-semibold">

                ✓ Verified Information

              </p>

            </div>

            <div className="absolute -right-8 bottom-12 bg-white rounded-xl shadow-lg p-4 border border-slate-200">

              <p className="text-sm font-semibold">

                ⚡ <Badge>AI Powered</Badge>

              </p>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Hero;