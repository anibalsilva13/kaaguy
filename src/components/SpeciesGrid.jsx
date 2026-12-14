import SpeciesCard from './SpeciesCard.jsx';
import styles from './SpeciesGrid.module.css';

// Grilla de tarjetas de especies. La comparten Inicio, Explorar y Mi libreta.
// Si recibe "onRemove", agrega debajo de cada tarjeta un botón para quitarla (lo usa Mi libreta).
function SpeciesGrid({ speciesList, onRemove }) {
  return (
    <ul className={styles.grid}>
      {speciesList.map((species) => (
        <li key={species.id} className={styles.item}>
          <SpeciesCard species={species} />
          {onRemove && (
            <button
              type="button"
              className="button button-secondary"
              onClick={() => onRemove(species.id)}
              aria-label={`Quitar ${species.commonName} de mi libreta`}
            >
              Quitar
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default SpeciesGrid;
