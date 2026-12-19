import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Loader from '../components/Loader.jsx';
import styles from './MainLayout.module.css';

function MainLayout() {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={`container ${styles.main}`}>
        {/* Si Suspense rodeara todo el layout, el menú y el pie desaparecerían en cada carga. */}
        <Suspense fallback={<Loader message="Cargando la página…" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
