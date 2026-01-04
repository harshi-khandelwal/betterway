export default function Filters({
  products,
  search,
  category,
  sort,
  setSearch,
  setCategory,
  setSort
}) {
  
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="filters">
      {/* search by name */}
      <input
        placeholder="Search products"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* filter by category */}
      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* filter / sort by price */}
      <select
        value={sort}
        onChange={e => setSort(e.target.value)}
      >
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      {/* clear all filters */}
      <button
        onClick={() => {
          setSearch("");
          setCategory("");
          setSort("");
        }}
      >
        Clear Filters
      </button>
    </div>
  );
}
