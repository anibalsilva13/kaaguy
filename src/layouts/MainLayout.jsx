import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import styles from './MainLayout.module.css';

function MainLayout() {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={`container ${styles.main}`}>
        {/* Aquí React Router muestra la página que corresponde a la URL actual. */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
