import { servicesData } from "../../utils/ServiceData";
import ServiceCard from "../services/ServiceCard";

const RelatedServices = ({ service }) => {

  const relatedServices = servicesData
    .filter(
      (item) =>
        item.category === service.category &&
        item.id !== service.id
    )
    .slice(0, 3);

  if (relatedServices.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

      <h2 className="text-2xl font-bold mb-8">
        Related Services
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {relatedServices.map((item) => (
          <ServiceCard
            key={item.id}
            service={item}
          />
        ))}
      </div>

    </div>
  );
};

export default RelatedServices;