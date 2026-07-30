import ServiceCard from "./ServiceCard";
import EmptyState from "./EmptyState";

const ServiceGrid = ({ services }) => {
  if (services.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
        />
      ))}
    </div>
  );
};

export default ServiceGrid;