import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle.js';
import styles from './NotFound.module.css';

function NotFound() {
  usePageTitle('Página no encontrada');

  return (
    <section className={styles.notFound}>
      <p className={styles.code}>404</p>
      <h1>Esta página no existe</h1>
      <p className={styles.text}>
        Puede que el enlace esté roto o que la dirección tenga un error.
      </p>
      <Link to="/" className="button">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NotFound;
