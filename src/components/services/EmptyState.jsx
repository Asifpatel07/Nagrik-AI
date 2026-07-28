import { SearchX } from "lucide-react";

const EmptyState = () => {
  return (
    <div className="text-center py-20">

      <SearchX
        size={70}
        className="mx-auto text-slate-300"
      />

      <h2 className="text-3xl font-bold mt-6">
        No Services Found
      </h2>

      <p className="text-slate-500 mt-3">
        Try searching with another keyword or category.
      </p>

    </div>
  );
};

export default EmptyState;