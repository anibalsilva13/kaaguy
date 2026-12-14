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
        {/* Suspense muestra el Loader mientras se descarga la página (carga diferida).
            El Navbar y el Footer quedan afuera, así siguen visibles mientras tanto. */}
        <Suspense fallback={<Loader message="Cargando la página…" />}>
          {/* Aquí React Router muestra la página que corresponde a la URL actual. */}
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
