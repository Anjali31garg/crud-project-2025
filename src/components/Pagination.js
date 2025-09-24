import React from "react";

const Pagination = ({ total, page, limit, onPageChange, onLimitChange }) => {
  const totalPages = Math.ceil(total / limit);

  const handlePrev = () => onPageChange(Math.max(1, page - 1));
  const handleNext = () => onPageChange(Math.min(totalPages, page + 1));

  return (
    <div className="pagination">
      <div>
        <button className="btn" onClick={() => onPageChange(1)} disabled={page === 1}>First</button>
        <button className="btn" onClick={handlePrev} disabled={page === 1}>Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button className="btn" onClick={handleNext} disabled={page === totalPages}>Next</button>
        <button className="btn" onClick={() => onPageChange(totalPages)} disabled={page === totalPages}>Last</button>
      </div>
      <div>
        <label>Rows per page: </label>
        <select value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
          {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
    </div>
  );
};

export default Pagination;
