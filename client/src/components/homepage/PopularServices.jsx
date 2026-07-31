import {servicesData} from "../../utils/ServiceData";
import ServiceCard from "../services/ServiceCard";
import { Link } from "react-router-dom";
import SectionHeader from "../common/SectionHeader";
import Badge from "../common/Badge";

const PopularServices = () => {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="text-[#FF9933] font-semibold uppercase tracking-widest">
            Popular Services
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Most Frequently Used Government Services
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Find detailed information about the most commonly
            requested certificates and government services.
          </p>

        </div>
        {/* <SectionHeader

          align="center"

          badge={

          <Badge>

          Popular

          </Badge>

          }

          title="Popular Government Services"

          subtitle="Explore the most frequently used government services across India."

        /> */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

        <div className="text-center mt-14">

          <Link
            to="/services"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[#1E3A8A] text-white hover:bg-blue-800 transition"
          >
            View All Services
          </Link>

        </div>

      </div>

    </section>
  );
};

export default PopularServices;