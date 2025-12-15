export default function Filters({ filters, onChange }) {
  const categories = ["All", "Food", "Transport", "Bills", "Shopping", "Health", "Fun", "Other"];
  const handle = (patch) => onChange({ ...filters, ...patch });

  return (
    <div className="filters">
      <div className="row">
        <label>Search</label>
        <input
          value={filters.query}
          onChange={(e) => handle({ query: e.target.value })}
          placeholder="Search title..."
        />
      </div>
      <div className="row">
        <label>Category</label>
        <select
          value={filters.category}
          onChange={(e) => handle({ category: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="row">
        <label>Month</label>
        <select
          value={filters.month}
          onChange={(e) => handle({ month: e.target.value })}
        >
          <option value="All">All</option>
          {[...Array(12)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {String(i + 1).padStart(2, "0")}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}