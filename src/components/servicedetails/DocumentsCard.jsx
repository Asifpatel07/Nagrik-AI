import { FileBadge2 } from "lucide-react";

const DocumentsCard = ({ service }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

      <h2 className="text-2xl font-bold mb-8">
        Required Documents
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        {service.documents?.map((doc, index) => (

          <div
            key={index}
            className="border rounded-2xl p-5 flex items-center gap-4 hover:border-[#1E3A8A] transition"
          >

            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">

              <FileBadge2 className="text-green-700" />

            </div>

            <div>

              <h4 className="font-semibold">
                {doc}
              </h4>

              <p className="text-sm text-slate-500">
                Required Document
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default DocumentsCard;