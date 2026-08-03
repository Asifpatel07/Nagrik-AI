import {
  Bot,
  User,
  Shield,
  FileText,
  Search,
  HelpCircle,
  Mail,
} from "lucide-react";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";
import SectionHeader from "../components/common/SectionHeader";
import Card from "../components/common/Card";
import SearchInput from "../components/common/SearchInput";
import Button from "../components/common/Button";

const helpCards = [
  {
    title: "Using AI Assistant",
    description:
      "Learn how to ask better questions and get accurate responses.",
    icon: Bot,
  },
  {
    title: "Government Services",
    description:
      "Find certificates, schemes, and public services easily.",
    icon: FileText,
  },
  {
    title: "Account & Profile",
    description:
      "Manage your profile, password, and preferences.",
    icon: User,
  },
  {
    title: "Privacy & Security",
    description:
      "Understand how your information is protected.",
    icon: Shield,
  },
];

const faqs = [
  {
    question: "What is Nagrik AI?",
    answer:
      "Nagrik AI is an AI-powered assistant that helps citizens understand and access government services.",
  },
  {
    question: "Do I need an account?",
    answer:
      "Browsing services does not require an account, but chat history and profile features do.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Yes. Your information is securely stored and only used to improve your experience.",
  },
  {
    question: "Can I apply for services directly?",
    answer:
      "Currently, Nagrik AI helps you understand services and guides you through the application process.",
  },
  {
    question: "Is Nagrik AI free?",
    answer:
      "Yes. The platform is free to use.",
  },
];

const HelpCenter = () => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null);

  const filteredFAQs = useMemo(() => {
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="bg-slate-50 min-h-screen">

      <PageHeader
        title="Help Center"
        subtitle="Find answers, explore guides, and learn how to use Nagrik AI."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Help Center" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        <SearchInput
          placeholder="Search help articles..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <section>

          <SectionHeader
            title="Quick Help"
            subtitle="Choose a topic to get started."
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

            {helpCards.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="p-6 text-center hover:-translate-y-1 transition"
                >
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5">

                    <Icon className="text-[#1E3A8A]" />

                  </div>

                  <h3 className="font-semibold text-lg">

                    {item.title}

                  </h3>

                  <p className="text-slate-600 mt-3 text-sm">

                    {item.description}

                  </p>

                </Card>
              );
            })}

          </div>

        </section>

        <section>

          <SectionHeader
            title="Frequently Asked Questions"
            subtitle={`${filteredFAQs.length} articles found`}
          />

          <div className="space-y-4 mt-8">

            {filteredFAQs.map((faq, index) => (

              <Card
                key={faq.question}
                className="p-6 cursor-pointer"
                onClick={() =>
                  setOpen(
                    open === index
                      ? null
                      : index
                  )
                }
              >

                <div className="flex justify-between items-center">

                  <h3 className="font-semibold">

                    {faq.question}

                  </h3>

                  <HelpCircle size={18} />

                </div>

                {open === index && (

                  <p className="mt-4 text-slate-600 leading-7">

                    {faq.answer}

                  </p>

                )}

              </Card>

            ))}

          </div>

        </section>

        <Card className="bg-[#1E3A8A] text-black p-10 text-center">

          <Mail
            size={42}
            className="mx-auto mb-5"
          />

          <h2 className="text-3xl font-bold">

            Still Need Help?

          </h2>

          <p className="mt-4 text-blue-500">

            Contact our support team if you couldn't find the answer.

          </p>

          <div className="mt-8">

            <Link to="/contact">

              <Button
                className="bg-[#FF9933] hover:bg-orange-500"
              >
                Contact Support
              </Button>

            </Link>

          </div>

        </Card>

      </div>

    </div>
  );
};

export default HelpCenter;