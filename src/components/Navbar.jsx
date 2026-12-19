import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { useAuth } from '../hooks/useAuth.js';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/explorar', label: 'Explorar' },
  { to: '/mi-libreta', label: 'Mi libreta' },
];

const getLinkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link);

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label="Navegación principal">
        <Link to="/" className={styles.brand}>
          <img src={logo} alt="" className={styles.logo} />
          Ka'aguy
        </Link>

        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={getLinkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.session}>
          {user ? (
            <>
              <span className={styles.greeting}>Hola, {user.name}</span>
              <button type="button" className={styles.sessionButton} onClick={logout}>
                Salir
              </button>
            </>
          ) : (
            <Link to="/ingresar" className={styles.sessionButton}>
              Ingresar
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
