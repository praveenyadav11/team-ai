function EventFilterBar({ filters = {}, setFilters }) {
  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });
  const inputClass =
    "bg-white/70 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40";

  return (
    <div className="glass rounded-[24px] shadow-lg p-4 flex flex-wrap gap-3">
      <input
        name="search"
        value={filters.search || ""}
        onChange={handleChange}
        placeholder="Search by title..."
        className={`${inputClass} flex-1 min-w-[180px]`}
      />
      <select
        name="category"
        value={filters.category || ""}
        onChange={handleChange}
        className={inputClass}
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
        className={inputClass}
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
        className={inputClass}
      />
      <input
        type="date"
        name="endDate"
        value={filters.endDate || ""}
        onChange={handleChange}
        className={inputClass}
      />
      <button
        onClick={() => setFilters({})}
        className="text-sm text-[#6366F1] font-semibold px-3"
      >
        Clear
      </button>
    </div>
  );
}

export default EventFilterBar;
