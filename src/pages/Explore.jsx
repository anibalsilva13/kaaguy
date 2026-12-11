import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import styles from './Explore.module.css';

// Especies de ejemplo para probar la ruta dinámica. En el paso 5 vendrán de la API.
const SAMPLE_SPECIES = [
  { id: 41970, name: 'Jaguar (yaguareté)' },
  { id: 74442, name: 'Carpincho' },
  { id: 11275, name: 'Hornero' },
];

function Explore() {
  return (
    <>
      <PageHeader
        title="Explorar"
        description="Descubre las especies registradas en Paraguay por la comunidad."
      />
      <ul className={styles.list}>
        {SAMPLE_SPECIES.map((species) => (
          <li key={species.id}>
            <Link to={`/especie/${species.id}`} className={styles.item}>
              {species.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Explore;
