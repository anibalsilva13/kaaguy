import styles from './Pagination.module.css';

// Botones para moverse entre las páginas de resultados.
// No sabe nada de especies: solo recibe la página actual, el total y qué hacer al cambiar.
function Pagination({ currentPage, totalPages, onPageChange }) {
  // Con una sola página no hace falta mostrar nada.
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className={styles.pagination} aria-label="Paginación">
      {/* "disabled" desactiva el botón: en la primera página no hay una anterior. */}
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
