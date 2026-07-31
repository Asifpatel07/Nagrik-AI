import { benefitsData } from "../../utils/benefitsData";
import { motion } from "framer-motion";
import SectionHeader from "../common/SectionHeader";

const Benefits = () => {
  return (
    <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}

            <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
            >
                
            <span className="uppercase tracking-widest font-semibold text-[#FF9933]">
                Why Choose Nagrik AI
            </span>

            <h2 className="text-4xl font-bold mt-3">
                Everything You Need Before Visiting a Government Office
            </h2>

            <p className="mt-4 text-slate-500 max-w-3xl mx-auto leading-8">
                We simplify complex government procedures by providing verified
                information, AI-powered guidance, and step-by-step instructions
                in one place.
            </p>
            </motion.div>

            {/* Cards */}

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {benefitsData.map((benefit, index) => {

                const Icon = benefit.icon;

                return (

                <motion.div
                    key={benefit.id}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                    }}
                    className="bg-white rounded-3xl border border-slate-200 p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >

                    <div
                    className={`w-16 h-16 rounded-2xl ${benefit.color} flex items-center justify-center`}
                    >
                    <Icon
                        size={30}
                        className={benefit.iconColor}
                    />
                    </div>

                    <h3 className="mt-6 text-xl font-bold">
                    {benefit.title}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-7">
                    {benefit.description}
                    </p>

                </motion.div>

                );

            })}

            </div>
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    "Verified Government Sources",
                    "Multiple Departments Covered",
                    "Instant AI Responses",
                    "Secure & Private",
                ].map((item) => (
                    <div
                    key={item}
                    className="bg-white border border-slate-200 rounded-2xl py-5 px-4 text-center font-medium text-slate-700 shadow-sm"
                    >
                    {item}
                    </div>
                ))}
            </div>
        </div>
          
    </section>
  );
};

export default Benefits;