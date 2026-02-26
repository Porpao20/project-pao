function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-10">
      <div className="relative">
        <input
          type="text"
          placeholder="ค้นหาข่าวฟุตบอล..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-5 py-3 rounded-full shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <span className="absolute right-4 top-3 text-gray-400">
          🔍
        </span>
      </div>
    </div>
  );
}

export default SearchBar;