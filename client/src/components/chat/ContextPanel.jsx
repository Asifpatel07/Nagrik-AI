import clsx from "clsx";
import {
  BadgeCheck,
  Building2,
  Clock3,
  FileText,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

import InfoItem from "./InfoItem";
import OfficialWebsiteCard from "./OfficialWebsiteCard";
import Badge from "../common/Badge";
import Card from "../common/Card";

const service = {
  name: "Income Certificate",
  department: "Revenue Department",
  office: "Tehsil Office",
  fee: "₹20",
  timeline: "7–15 Working Days",
  documents: 4,
  website: "https://aaplesarkar.mahaonline.gov.in",
};

const ContextPanel = ({ compact = false }) => {
  return (
    <div
      className={clsx(
        compact ? "p-0" : "h-full overflow-y-auto p-6"
      )}
    >
      <div className="sticky top-6">

        <Card>

          {/* Header */}
          <Card.Header className="p-6 mb-0">


            <Badge
                variant="success"
                icon={<ShieldCheck size={14} />}
            >
                Verified Government Information
            </Badge>


            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              {service.name}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {service.department}
            </p>

          </Card.Header>

          {/* Summary */}
          <div className="p-6">

            <div className="flex items-center gap-2 mb-5">

              <BadgeCheck
                size={18}
                className="text-[#1E3A8A]"
              />

              <h3 className="font-semibold text-slate-900">
                Service Summary
              </h3>

            </div>

            <div className="space-y-5">

              <InfoItem
                icon={Building2}
                label="Office"
                value={service.office}
              />

              <InfoItem
                icon={IndianRupee}
                label="Application Fee"
                value={service.fee}
              />

              <InfoItem
                icon={Clock3}
                label="Processing Time"
                value={service.timeline}
              />

              <InfoItem
                icon={FileText}
                label="Required Documents"
                value={`${service.documents} Documents`}
              />

            </div>

            {/* Official Website */}

            <div className="mt-8">

              <OfficialWebsiteCard
                website={service.website}
              />

            </div>

            {/* Disclaimer */}

            <div className="mt-8 rounded-2xl bg-amber-50 border border-amber-200 p-4">

              <p className="text-sm leading-6 text-amber-800">

                Information shown here is summarized from official
                government sources. Rules, fees, and timelines may
                change over time. Please verify important details on
                the official government website before applying.

              </p>

            </div>

          </div>

        </Card>

      </div>
    </div>
  );
};

export default ContextPanel;