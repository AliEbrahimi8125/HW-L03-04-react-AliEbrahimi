const FilterBar = ({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  typeFilter,
  setTypeFilter,
  categories,
}) => {
  return (
    <div className="bg-slate-800 p-4 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4">
      <input
        type="text"
        placeholder="Search by title or amount..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-3 rounded bg-slate-700 outline-none"
      />

      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="p-3 rounded bg-slate-700 outline-none"
      >
        <option value="all">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="p-3 rounded bg-slate-700 outline-none"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
};

export default FilterBar;
