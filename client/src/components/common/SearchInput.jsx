import { Search, X } from "lucide-react";
import Input from "./Input";

const SearchInput = ({
  value,
  onChange,
  onClear,
  placeholder = "Search...",
  className,
  ...props
}) => {
  const handleClear = () => {
    if (onClear) {
      onClear();
      return;
    }

    // Fallback if only onChange is provided
    onChange?.({
      target: {
        value: "",
      },
    });
  };

  return (
    <Input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
      leftIcon={
        <Search
          size={18}
          className="text-slate-400"
        />
      }
      rightIcon={
        value ? (
          <button
            type="button"
            onClick={handleClear}
            className="rounded-full p-1 transition hover:bg-slate-100"
            aria-label="Clear search"
          >
            <X
              size={16}
              className="text-slate-500"
            />
          </button>
        ) : null
      }
      {...props}
    />
  );
};

export default SearchInput;