import SpeciesCard from './SpeciesCard.jsx';
import styles from './SpeciesGrid.module.css';

// Grilla de tarjetas de especies. La comparten las páginas Explorar e Inicio.
function SpeciesGrid({ speciesList }) {
  return (
    <ul className={styles.grid}>
      {speciesList.map((species) => (
        <li key={species.id}>
          <SpeciesCard species={species} />
        </li>
      ))}
    </ul>
  );
}

export default SpeciesGrid;
