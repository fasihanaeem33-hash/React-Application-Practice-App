const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 mb-6">
      <h2 className="text-xl font-bold text-gray-700 mb-4">
        🔍 Search Student
      </h2>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>

        <input
          type="text"
          placeholder="Search by student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};

export default SearchBar;