import { useParams, Navigate } from "react-router-dom";

import Navbar from "../components/homepage/Navbar";
import Footer from "../components/homepage/Footer";

import { servicesData } from "../utils/ServiceData";

// import ServiceHero from "../components/serviceDetails/ServiceHero";
// import OverviewCard from "../components/serviceDetails/OverviewCard";
// import EligibilityCard from "../components/serviceDetails/EligibilityCard";
// import DocumentsCard from "../components/serviceDetails/DocumentsCard";
// import FAQCard from "../components/serviceDetails/FAQCard";
// import OfficialWebsiteCard from "../components/serviceDetails/OfficialWebsiteCard";
// import RelatedServices from "../components/servicedetails/RelatedServices";
// import StickySidebar from "../components/serviceDetails/StickySidebar";

const ServiceDetails = () => {
  const { slug } = useParams();

  const service = servicesData.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      {/* <ServiceHero service={service} /> */}

      {/* Main Content */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-12 gap-8">

            {/* Left Content */}
            <div className="lg:col-span-8 space-y-8">

              {/* <OverviewCard service={service} />

              <EligibilityCard service={service} />

              <DocumentsCard service={service} />

              <FAQCard service={service} />

              <OfficialWebsiteCard service={service} />

              <RelatedServices service={service} /> */}

            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4">

              {/* <StickySidebar service={service} /> */}

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServiceDetails;