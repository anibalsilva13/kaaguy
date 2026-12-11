import styles from './Loader.module.css';

// Indicador de carga. role="status" hace que los lectores de pantalla anuncien el mensaje.
function Loader({ message = 'Cargando…' }) {
  return (
    <div className={styles.loader} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export default Loader;
