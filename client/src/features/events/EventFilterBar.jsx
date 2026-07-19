function EventFilterBar({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-3 mb-6">
      <input
        name="search"
        value={filters.search || ""}
        onChange={handleChange}
        placeholder="Search by title..."
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <select
        name="category"
        value={filters.category || ""}
        onChange={handleChange}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Categories</option>
        <option value="Hackathon">Hackathon</option>
        <option value="Coding Contest">Coding Contest</option>
        <option value="Workshop">Workshop</option>
        <option value="Webinar">Webinar</option>
        <option value="Other">Other</option>
      </select>

      <select
        name="mode"
        value={filters.mode || ""}
        onChange={handleChange}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Modes</option>
        <option value="Online">Online</option>
        <option value="Offline">Offline</option>
      </select>

      <input
        type="date"
        name="startDate"
        value={filters.startDate || ""}
        onChange={handleChange}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="date"
        name="endDate"
        value={filters.endDate || ""}
        onChange={handleChange}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={() => setFilters({})}
        className="text-sm text-blue-600 font-medium px-3"
      >
        Clear
      </button>
    </div>
  );
}

export default EventFilterBar;
