import { Search } from "lucide-react";
import SearchInput from "../common/SearchInput"

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="my-10">
      <SearchInput

        placeholder="Search government services..."

        value={search}

        onChange={(e)=>setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;