const categories = [
  "All",
  "Revenue",
  "Municipal",
  "Civil",
  "Identity",
  "Certificates",
  "Education",
];

const CategoryTabs = ({ category, setCategory }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-300
            ${
              category === item
                ? "bg-[#1E3A8A] text-white shadow-lg"
                : "bg-white border border-slate-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;