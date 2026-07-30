import { Search } from "lucide-react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="my-10">
      <div className="relative max-w-3xl mx-auto">

        <Search
          size={20}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search certificates, services, departments..."
          className="w-full rounded-2xl border border-slate-300 bg-white py-4 pl-14 pr-5 text-lg outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-100 transition-all"
        />

      </div>
    </div>
  );
};

export default SearchBar;