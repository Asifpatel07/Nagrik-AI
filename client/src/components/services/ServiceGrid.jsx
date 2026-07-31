import ServiceCard from "./ServiceCard";
import EmptyState from "./EmptyState";
import { useState } from "react";

const ServiceGrid = ({ services }) => {
  const [search, setSearch] = useState("");

  const clearSearch = () => {
    setSearch("");
  };
  
  if (services.length === 0) {
    return <EmptyState

              title="No Services Found"

              description="Try another search."

              actionLabel="Clear Search"

              onAction={clearSearch}

            />;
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