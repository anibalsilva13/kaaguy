import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import SpeciesCard from '../components/SpeciesCard.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints, toSpeciesSummary } from '../services/api.js';
import styles from './Explore.module.css';

function Explore() {
  const { data, loading, error } = useFetch(endpoints.topSpecies());

  // Decide qué mostrar según el estado de la petición: solo un caso a la vez.
  function renderContent() {
    if (loading) {
      return <Loader message="Cargando especies…" />;
    }

    if (error) {
      return (
        <StatusMessage
          variant="error"
          title="No pudimos cargar las especies"
          description="Revisa tu conexión a internet e inténtalo de nuevo en unos minutos."
        />
      );
    }

    const speciesList = data.results.map(toSpeciesSummary);

    if (speciesList.length === 0) {
      return (
        <StatusMessage
          title="No hay especies para mostrar"
          description="Vuelve a intentarlo más tarde."
        />
      );
    }

    return (
      <>
        <p className={styles.summary}>
          Mostrando las {speciesList.length} especies más observadas de{' '}
          {data.total_results.toLocaleString('es-PY')} registradas.
        </p>
        <ul className={styles.grid}>
          {speciesList.map((species) => (
            <li key={species.id}>
              <SpeciesCard species={species} />
            </li>
          ))}
        </ul>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Explorar"
        description="Las especies más observadas en Paraguay por la comunidad de iNaturalist."
      />
      {renderContent()}
    </>
  );
}

export default Explore;
