import { CircleCheck } from "lucide-react";

const EligibilityCard = ({ service }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

      <h2 className="text-2xl font-bold mb-8">
        Eligibility Criteria
      </h2>

      <div className="space-y-5">

        {service.eligibility?.map((item, index) => (

          <div
            key={index}
            className="flex items-start gap-4"
          >

            <CircleCheck
              className="text-green-600 mt-1"
              size={22}
            />

            <p className="text-slate-600">
              {item}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
};

export default EligibilityCard;