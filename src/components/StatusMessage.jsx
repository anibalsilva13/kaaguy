import styles from './StatusMessage.module.css';

function StatusMessage({ title, description, variant, children }) {
  const isError = variant === 'error';

  return (
    <div
      className={`${styles.message} ${isError ? styles.error : ''}`}
      role={isError ? 'alert' : undefined}
    >
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      {children}
    </div>
  );
}

export default StatusMessage;
