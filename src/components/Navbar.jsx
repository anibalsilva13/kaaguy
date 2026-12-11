import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/explorar', label: 'Explorar' },
  { to: '/mi-libreta', label: 'Mi libreta' },
];

// NavLink nos dice si el enlace corresponde a la página actual (isActive).
const getLinkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link);

function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label="Navegación principal">
        <Link to="/" className={styles.brand}>
          <img src="/favicon.svg" alt="" className={styles.logo} />
          Ka'aguy
        </Link>

        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              {/* "end" evita que "Inicio" quede activo en todas las páginas. */}
              <NavLink to={link.to} end={link.to === '/'} className={getLinkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/ingresar" className={styles.loginButton}>
          Ingresar
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
