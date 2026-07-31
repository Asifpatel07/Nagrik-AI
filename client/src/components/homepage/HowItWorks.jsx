import { howItWorks } from "../../utils/howItWorksData";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
// import SectionHeader from "../common/SectionHeader";
const HowItWorks = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-[#FF9933] uppercase tracking-widest font-semibold">
            How It Works
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Get Government Guidance in 3 Easy Steps
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Nagrik AI makes government procedures simple, saving you time,
            confusion, and unnecessary office visits.
          </p>
          {/* <SectionHeader

            align="center"

            title="How It Works"

            subtitle="Nagrik AI makes government procedures simple, saving you time,
            confusion, and unnecessary office visits."

          /> */}
        </motion.div>

        {/* Steps */}

        <div className="mt-20 grid lg:grid-cols-3 gap-8 relative">

          {howItWorks.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.5,
                }}
                className="relative bg-slate-50 rounded-3xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Step Number */}

                <div className="absolute -top-4 left-8 w-10 h-10 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center font-bold shadow-lg">
                  {step.id}
                </div>

                {/* Icon */}

                <div
                  className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mt-6`}
                >
                  <Icon
                    size={30}
                    className={step.iconColor}
                  />
                </div>

                {/* Title */}

                <h3 className="text-2xl font-bold mt-8">
                  {step.title}
                </h3>

                {/* Description */}

                <p className="text-slate-600 leading-7 mt-4">
                  {step.description}
                </p>

                {/* Arrow Between Cards */}

                {index !== howItWorks.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block absolute -right-7 top-1/2 text-slate-300"
                    size={36}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;