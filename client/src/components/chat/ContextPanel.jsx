import {
    Building2,
    Clock3,
    IndianRupee,
    FileText
} from "lucide-react";

import InfoItem from "./InfoItem";
import OfficialWebsiteCard from "./OfficialWebsiteCard";
import clsx from "clsx";

const service = {

    name:"Income Certificate",

    department:"Revenue Department",

    office:"Tehsil Office",

    fee:"₹20",

    timeline:"7-15 Working Days",

    documents:4,

    website:"https://aaplesarkar.mahaonline.gov.in"

}
const ContextPanel = ({ compact = false }) => {

  return(

    <div className={clsx(compact ? "p-0" : "h-full overflow-y-auto p-6")}>

      <div className="sticky top-6">

        <div className="bg-white rounded-3xl shadow-sm border p-6">

          <div className="mb-6">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">

              Verified

            </div>

            <h2 className="text-2xl font-bold mt-2">

              {service.name}

            </h2>

            <p className="text-sm text-slate-500 mt-1">

              {service.department}

            </p>

          </div>

          <div className="space-y-4">

            <InfoItem

              icon={Building2}

              label="Office"

              value={service.office}

            />
            
            💰
            <InfoItem
              icon={IndianRupee}

              label="Fee"

              value={service.fee}

            />

            <InfoItem

              icon={Clock3}

              label="Timeline"

              value={service.timeline}

            />

            <InfoItem

              icon={FileText}

              label="Documents"

              value={`${service.documents} Required`}

            />

          </div>

          <div className="mt-6">

            <OfficialWebsiteCard

              website={service.website}

            />

          </div>

        </div>

      </div>

    </div>

  )

}

export default ContextPanel;