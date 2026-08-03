import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import SectionHeader from "../components/common/SectionHeader";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

const Contact = () => {
  return (
    <div className="bg-slate-50">

      <PageHeader
        title="Contact Us"
        subtitle="Have questions, suggestions, or feedback? We'd love to hear from you."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Form */}

          <Card className="p-8">

            <SectionHeader
              title="Send a Message"
              subtitle="We'll get back to you as soon as possible."
            />

            <form className="space-y-5 mt-8">

              <Input
                label="Full Name"
                placeholder="Enter your name"
              />

              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
              />

              <Input
                label="Subject"
                placeholder="Subject"
              />

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
                />

              </div>

              <Button fullWidth>

                <Send size={18} />

                Send Message

              </Button>

            </form>

          </Card>

          {/* Contact Information */}

          <Card className="p-8">

            <SectionHeader
              title="Contact Information"
              subtitle="Reach us through the following channels."
            />

            <div className="space-y-6 mt-8">

              <div className="flex gap-4">

                <Mail className="text-[#1E3A8A]" />

                <div>

                  <h4 className="font-semibold">
                    Email
                  </h4>

                  <p className="text-slate-600">
                    support@nagrikai.com
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <Phone className="text-[#1E3A8A]" />

                <div>

                  <h4 className="font-semibold">
                    Phone
                  </h4>

                  <p className="text-slate-600">
                    +91 98765 43210
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <MapPin className="text-[#1E3A8A]" />

                <div>

                  <h4 className="font-semibold">
                    Address
                  </h4>

                  <p className="text-slate-600">
                    Bengaluru, Karnataka, India
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <Clock className="text-[#1E3A8A]" />

                <div>

                  <h4 className="font-semibold">
                    Office Hours
                  </h4>

                  <p className="text-slate-600">
                    Monday - Friday
                  </p>

                  <p className="text-slate-600">
                    9:00 AM - 6:00 PM
                  </p>

                </div>

              </div>

            </div>

            {/* Map Placeholder */}

            <div className="mt-10 rounded-2xl bg-slate-100 h-64 flex items-center justify-center text-slate-500">

              Google Maps Placeholder

            </div>

          </Card>

        </div>

      </div>

    </div>
  );
};

export default Contact;