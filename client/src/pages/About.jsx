import {
  Bot,
  ShieldCheck,
  Users,
  Target,
  Eye,
  Sparkles,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";
import SectionHeader from "../components/common/SectionHeader";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Footer from "../components/homepage/Footer";

const features = [
  {
    icon: Bot,
    title: "AI Powered Assistance",
    description:
      "Get instant answers to government service queries using an intelligent conversational assistant.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Information",
    description:
      "Access structured and easy-to-understand information about government services and procedures.",
  },
  {
    icon: Users,
    title: "Citizen Friendly",
    description:
      "Designed for everyone—from students to senior citizens—with a simple and intuitive experience.",
  },
];

const values = [
  "Simple and accessible user experience",
  "Reliable government service information",
  "Fast AI-powered assistance",
  "Secure and privacy-focused platform",
];

const About = () => {
  return (
    <div className="bg-slate-50 min-h-screen">

      <PageHeader
        title="About Nagrik AI"
        subtitle="Making government services simple, accessible, and AI-powered for every citizen."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">

        {/* Mission & Vision */}

        <section className="grid gap-8 lg:grid-cols-2">

          <Card className="p-8">
            <div className="flex items-center gap-3 mb-5">

              <Target className="text-[#1E3A8A]" />

              <h2 className="text-2xl font-bold">
                Our Mission
              </h2>

            </div>

            <p className="text-slate-600 leading-8">
              Nagrik AI aims to bridge the gap between citizens and
              government services by providing an intelligent,
              conversational platform that simplifies discovering,
              understanding, and accessing public services.
            </p>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-3 mb-5">

              <Eye className="text-[#FF9933]" />

              <h2 className="text-2xl font-bold">
                Our Vision
              </h2>

            </div>

            <p className="text-slate-600 leading-8">
              To become India's trusted AI assistant for government
              services, enabling every citizen to access accurate,
              transparent, and easy-to-understand public information.
            </p>
          </Card>

        </section>

        {/* Features */}

        <section>

          <SectionHeader
            title="Why Choose Nagrik AI?"
            subtitle="Built with modern technology to simplify the citizen experience."
            centered
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Card
                  key={feature.title}
                  className="p-8"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">

                    <Icon className="text-[#1E3A8A]" />

                  </div>

                  <h3 className="text-xl font-semibold mb-3">

                    {feature.title}

                  </h3>

                  <p className="text-slate-600 leading-7">

                    {feature.description}

                  </p>

                </Card>
              );
            })}

          </div>

        </section>

        {/* Values */}

        <section className="grid gap-10 lg:grid-cols-2 items-center">

          <div>

            <SectionHeader
              title="Our Core Values"
              subtitle="Everything we build is guided by these principles."
            />

            <div className="space-y-4 mt-8">

              {values.map((value) => (
                <div
                  key={value}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="text-green-600" />

                  <span className="text-slate-700">
                    {value}
                  </span>

                </div>
              ))}

            </div>

          </div>

          <Card className="p-10 bg-gradient-to-br from-blue-50 to-orange-50">

            <Sparkles
              size={42}
              className="text-[#FF9933] mb-5"
            />

            <h3 className="text-2xl font-bold mb-4">

              Empowering Citizens Through AI

            </h3>

            <p className="text-slate-600 leading-8">
              Our goal is to reduce complexity, save time, and make
              government information accessible to everyone using the
              power of Artificial Intelligence.
            </p>

          </Card>

        </section>

        {/* CTA */}

        <section>

          <Card className="bg-[#1E3A8A] text-black p-10 text-center">

            <h2 className="text-3xl font-bold">

              Ready to Explore Government Services?

            </h2>

            <p className="mt-4 text-blue-500 max-w-2xl mx-auto">
              Start asking questions, discover services, and let
              Nagrik AI guide you through government processes.
            </p>

            <div className="mt-8 flex justify-center">

              <Link to="/chat">

                <Button
                  className="bg-[#FF9933] hover:bg-orange-500"
                >
                  Ask Nagrik AI

                  <ArrowRight size={18} />

                </Button>



              </Link>

            </div>

          </Card>

        </section>

      </div>
    </div>
  );
};

export default About;