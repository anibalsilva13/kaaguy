import styles from './Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div>
          <p className={styles.brand}>Ka'aguy</p>
          <p className={styles.description}>
            La biodiversidad del Paraguay, con datos reales de la comunidad científica.
          </p>
        </div>
        <p className={styles.credits}>
          Datos y fotos:{' '}
          <a href="https://www.inaturalist.org/" target="_blank" rel="noreferrer">
            iNaturalist
          </a>
        </p>
      </div>
      <p className={`container ${styles.copyright}`}>
        © {currentYear} Ka'aguy · Proyecto Frontend Integrador
      </p>
    </footer>
  );
}

export default Footer;
