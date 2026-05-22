import MultiSelect from './MultiSelect';

export default function ProductFilters({
  search,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  categories,
}) {
  return (
    <div className="filters-bar">
      <div className="field field--search">
        <label className="field__label" htmlFor="search">
          Search by name
        </label>
        <div className="field__input-wrap">
          <span className="field__icon" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            id="search"
            type="search"
            className="field__input field__input--icon"
            placeholder="Search products..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
      <MultiSelect
        id="filter-categories"
        label="Filter by categories"
        options={categories}
        value={categoryFilter}
        onChange={onCategoryFilterChange}
        placeholder="All categories"
      />
    </div>
  );
}
