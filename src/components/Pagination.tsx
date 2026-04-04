interface PaginationProps {
  page: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
}

function Pagination({
  page,
  totalPages,
  onPrevious,
  onNext,
}: PaginationProps) {
  return (
    <div className="pagination-container">
      <button
        className="secondary-button"
        onClick={onPrevious}
        disabled={page === 0}
      >
        ← Anterior
      </button>

      <div className="pagination-pill">
        Página {totalPages === 0 ? 0 : page + 1} de {totalPages}
      </div>

      <button
        className="secondary-button"
        onClick={onNext}
        disabled={page + 1 >= totalPages}
      >
        Siguiente →
      </button>
    </div>
  );
}

export default Pagination;