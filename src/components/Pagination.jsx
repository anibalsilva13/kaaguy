import styles from './Pagination.module.css';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className={styles.pagination} aria-label="Paginación">
      <button
        type="button"
        className="button button-secondary"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ← Anterior
      </button>

      <p className={styles.status}>
        Página {currentPage} de {totalPages}
      </p>

      <button
        type="button"
        className="button button-secondary"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Siguiente →
      </button>
    </nav>
  );
}

export default Pagination;
