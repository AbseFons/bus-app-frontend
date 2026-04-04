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
    <div style={{ marginTop: "20px" }}>
      <button onClick={onPrevious} disabled={page === 0}>
        Anterior
      </button>

      <span style={{ margin: "0 12px" }}>
        Página {totalPages === 0 ? 0 : page + 1} de {totalPages}
      </span>

      <button onClick={onNext} disabled={page + 1 >= totalPages}>
        Siguiente
      </button>
    </div>
  );
}

export default Pagination;