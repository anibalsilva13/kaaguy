import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.hero}>
      <p className={styles.badge}>Biodiversidad del Paraguay</p>
      <h1 className={styles.title}>Ka'aguy</h1>
      <p className={styles.subtitle}>
        Descubre la fauna y la flora del Paraguay con fotos y datos reales de la comunidad
        científica.
      </p>
      <Link to="/explorar" className="button">
        Explorar especies
      </Link>
    </section>
  );
}

export default Home;
