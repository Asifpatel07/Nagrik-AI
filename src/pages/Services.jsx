import { useState } from "react";

import Navbar from "../components/homepage/Navbar";
import Footer from "../components/homepage/Footer";

import SearchBar from "../components/services/SearchBar";
import CategoryTabs from "../components/services/CategoryTabs";
import ServiceGrid from "../components/services/ServiceGrid";

import { servicesData } from "../utils/ServiceData";

const Services = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredServices = servicesData.filter((service) => {
    const matchesCategory =
      category === "All" || service.category === category;

    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.department.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <section className="bg-slate-50 min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}

          <div className="text-center">

            <span className="text-[#FF9933] font-semibold uppercase tracking-wider">
              Government Services
            </span>

            <h1 className="text-5xl font-bold mt-3">
              Explore Government Services
            </h1>

            <p className="text-slate-500 mt-4 max-w-3xl mx-auto">
              Search certificates, government schemes and public services.
              Learn required documents, fees, office details and timelines.
            </p>

          </div>

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <CategoryTabs
            category={category}
            setCategory={setCategory}
          />

          <ServiceGrid services={filteredServices} />

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;