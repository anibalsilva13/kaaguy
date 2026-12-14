import { Link } from 'react-router-dom';
import styles from './SpeciesCard.module.css';

function SpeciesCard({ species }) {
  const { id, commonName, scientificName, photoUrl, photoCredit, observationsCount } = species;

  return (
    <Link to={`/especie/${id}`} className={styles.card}>
      <div className={styles.media}>
        {/* "title" muestra el crédito de la foto al pasar el mouse por encima. */}
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={commonName}
            title={photoCredit}
            className={styles.photo}
            loading="lazy"
          />
        ) : (
          <span className={styles.noPhoto}>Foto no disponible</span>
        )}
      </div>
      <div className={styles.body}>
        <h2 className={styles.name}>{commonName}</h2>
        <p className={styles.scientificName}>{scientificName}</p>
        {/* En Mi libreta no guardamos este número, así que la línea solo aparece si existe. */}
        {observationsCount > 0 && (
          <p className={styles.meta}>
            {observationsCount.toLocaleString('es-PY')} registros en Paraguay
          </p>
        )}
      </div>
    </Link>
  );
}

export default SpeciesCard;
