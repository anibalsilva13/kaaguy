import { SPECIES_GROUPS } from '../services/speciesGroups.js';
import styles from './GroupFilter.module.css';

function GroupFilter({ selectedSlug, onSelect }) {
  const options = [{ slug: '', label: 'Todos' }, ...SPECIES_GROUPS];

  return (
    <div className={styles.filter} role="group" aria-label="Filtrar por grupo">
      {options.map((option) => {
        const isSelected = option.slug === selectedSlug;

        return (
          <button
            key={option.slug}
            type="button"
            className={`${styles.chip} ${isSelected ? styles.selected : ''}`}
            aria-pressed={isSelected}
            onClick={() => onSelect(option.slug)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default GroupFilter;
