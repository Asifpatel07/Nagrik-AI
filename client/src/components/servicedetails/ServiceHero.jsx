import {
  ArrowLeft,
  Building2,
  CalendarDays,
  IndianRupee,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

const ServiceHero = ({ service }) => {
  const Icon = service.icon;

  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-orange-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Back */}

        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-[#1E3A8A] transition"
        >
          <ArrowLeft size={18} />

          Back to Services
        </Link>

        <div className="mt-8 flex flex-col lg:flex-row justify-between gap-10">

          {/* Left */}

          <div className="flex gap-6">

            <div
              className={`w-20 h-20 rounded-3xl ${service.color} flex items-center justify-center`}
            >
              <Icon
                className={service.iconColor}
                size={42}
              />
            </div>

            <div>

              <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-[#1E3A8A] font-medium text-sm">
                {service.category}
              </span>

              <h1 className="text-5xl font-bold mt-4">
                {service.title}
              </h1>

              <p className="text-slate-500 mt-3 text-lg">
                {service.department}
              </p>

              <p className="mt-6 max-w-3xl leading-8 text-slate-600">
                {service.description}
              </p>

            </div>

          </div>

          {/* Right */}

          <div>

            <Link
              to={`/chat?service=${service.slug}`}
              className="inline-flex items-center gap-2 bg-[#FF9933] text-white px-8 py-4 rounded-2xl hover:bg-orange-500 transition"
            >
              <Sparkles size={20} />

              Ask AI

            </Link>

          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white rounded-2xl border p-5 flex items-center gap-4">

            <IndianRupee className="text-green-600" />

            <div>

              <p className="text-slate-500 text-sm">
                Fee
              </p>

              <h3 className="font-bold">
                {service.fee}
              </h3>

            </div>

          </div>

          <div className="bg-white rounded-2xl border p-5 flex items-center gap-4">

            <CalendarDays className="text-blue-600" />

            <div>

              <p className="text-slate-500 text-sm">
                Timeline
              </p>

              <h3 className="font-bold">
                {service.timeline}
              </h3>

            </div>

          </div>

          <div className="bg-white rounded-2xl border p-5 flex items-center gap-4">

            <Building2 className="text-orange-600" />

            <div>

              <p className="text-slate-500 text-sm">
                Office
              </p>

              <h3 className="font-bold">
                {service.office}
              </h3>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ServiceHero;