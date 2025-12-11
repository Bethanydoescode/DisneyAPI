import { useState } from "react";
function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    onSearch(query);
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="Search by name..."
        className="border border-gray-300 rounded-lg px-4 py-2 w-80 shadow-sm 
                   focus:ring focus:ring-purple-300 focus:outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />

      <button
        onClick={handleSubmit}
        className="ml-3 px-4 py-2 bg-purple-500 text-white rounded-lg 
                   hover:bg-purple-600 transition"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
