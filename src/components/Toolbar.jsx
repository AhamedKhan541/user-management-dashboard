function Toolbar({
  search,
  setSearch,
  sort,
  setSort,
  openForm,
}) {
  return (
    <div className="toolbar">

      <input
        className="search"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort</option>
        <option value="asc">Name A-Z</option>
        <option value="desc">Name Z-A</option>
      </select>

      <button
        className="addBtn"
        onClick={openForm}
      >
        + Add User
      </button>

    </div>
  );
}

export default Toolbar;