import PageHeader from "../components/common/PageHeader";
import Card from "../components/common/Card";

const sections = [
  {
    title: "Information We Collect",
    content:
      "We may collect information such as your name, email address, and account preferences when you register. Chat history and interactions may also be stored to improve your experience.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Your information is used to provide personalized assistance, maintain your account, improve our services, and enhance the overall user experience.",
  },
  {
    title: "Data Security",
    content:
      "We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, disclosure, or misuse.",
  },
  {
    title: "Cookies",
    content:
      "Cookies and similar technologies may be used to remember your preferences, maintain sessions, and improve website performance.",
  },
  {
    title: "Third-Party Services",
    content:
      "Some features may integrate with trusted third-party services such as AI providers or authentication platforms. Their respective privacy policies also apply.",
  },
  {
    title: "Your Rights",
    content:
      "You may update your profile information, request deletion of your account, or contact us regarding any concerns about your personal data.",
  },
  {
    title: "Policy Updates",
    content:
      "This Privacy Policy may be updated periodically. Continued use of the platform indicates acceptance of the latest version.",
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="bg-slate-50 min-h-screen">

      <PageHeader
        title="Privacy Policy"
        subtitle="Learn how we collect, use, and protect your information."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <div className="max-w-5xl mx-auto px-6 py-16">

        <Card className="p-8 space-y-10">

          {sections.map((section) => (

            <div key={section.title}>

              <h2 className="text-2xl font-bold mb-4">

                {section.title}

              </h2>

              <p className="text-slate-600 leading-8">

                {section.content}

              </p>

            </div>

          ))}

        </Card>

      </div>

    </div>
  );
};

export default PrivacyPolicy;