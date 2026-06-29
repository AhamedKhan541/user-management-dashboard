function Pagination({
  totalUsers,
  rowsPerPage,
  setRowsPerPage,
  currentPage,
  setCurrentPage,
}) {
  const pages = Math.ceil(totalUsers / rowsPerPage);

  return (
    <div className="pagination">

      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>

      <span>
        {currentPage} / {pages}
      </span>

      <button
        disabled={currentPage === pages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>

      <select
        value={rowsPerPage}
        onChange={(e) => {
          setRowsPerPage(Number(e.target.value));
          setCurrentPage(1);
        }}
      >
        <option>10</option>
        <option>25</option>
        <option>50</option>
        <option>100</option>
      </select>

    </div>
  );
}

export default Pagination;