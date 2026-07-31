import {
  ArrowUpRight,
  FileText,
  BadgeIndianRupee,
  Building2,
  FileBadge,
} from "lucide-react";

const suggestions = [
  {
    icon: FileText,
    title: "Income Certificate",
    description: "How do I apply for an Income Certificate?",
    prompt: "How do I apply for an Income Certificate?",
  },
  {
    icon: FileBadge,
    title: "Birth Certificate",
    description: "What documents are required?",
    prompt: "What documents are required for Birth Certificate?",
  },
  {
    icon: BadgeIndianRupee,
    title: "Government Fees",
    description: "Find application charges",
    prompt: "How much is the fee for Domicile Certificate?",
  },
  {
    icon: Building2,
    title: "Government Office",
    description: "Where should I apply?",
    prompt: "Where should I apply for Caste Certificate?",
  },
];

const SuggestedQuestions = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">

      {suggestions.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.title}
            onClick={() => onSelect(item.prompt)}
            className="group text-left bg-white border border-slate-200 rounded-3xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between">

              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">

                <Icon
                  size={22}
                  className="text-[#1E3A8A]"
                />

              </div>

              <ArrowUpRight
                size={18}
                className="text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </div>

            <h3 className="mt-5 text-lg font-semibold text-slate-900">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500 leading-6">
              {item.description}
            </p>

          </button>
        );
      })}

    </div>
  );
};

export default SuggestedQuestions;