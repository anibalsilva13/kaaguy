import styles from './StatusMessage.module.css';

// Mensaje reutilizable para errores o resultados vacíos.
// "children" permite agregar debajo un botón o un enlace cuando haga falta.
function StatusMessage({ title, description, variant = 'info', children }) {
  const isError = variant === 'error';

  return (
    <div
      className={`${styles.message} ${isError ? styles.error : ''}`}
      role={isError ? 'alert' : undefined}
    >
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </div>
  );
}

export default StatusMessage;
