import { Link, createSearchParams, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import SpeciesGrid from '../components/SpeciesGrid.jsx';
import Loader from '../components/Loader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { endpoints, toGroupCounts, toSpeciesDetail, toSpeciesSummary } from '../services/api.js';
import { SPECIES_GROUPS } from '../services/speciesGroups.js';
import { getConservationLabel } from '../services/conservationStatus.js';
import styles from './Home.module.css';

// El jaguar (yaguareté) es la especie que presentamos en la portada.
const EMBLEMATIC_SPECIES_ID = 41970;

function Home() {
  usePageTitle();
  const navigate = useNavigate();

  // Tres peticiones independientes: cada sección se muestra apenas llegan sus datos.
  const featured = useFetch(endpoints.speciesList({ perPage: 8 }));
  const emblem = useFetch(endpoints.speciesDetail(EMBLEMATIC_SPECIES_ID));
  const counts = useFetch(endpoints.groupCounts());

  const emblemTaxon = emblem.data?.results?.[0];
  const emblemSpecies = emblemTaxon ? toSpeciesDetail(emblemTaxon) : null;
  const emblemPhoto = emblemSpecies?.photos[0];
  const groupCounts = counts.data ? toGroupCounts(counts.data.results) : {};
  const totalSpecies = featured.data?.total_results;

  // Al buscar desde la portada, lleva a Explorar con la búsqueda en la URL.
  function handleSearch(text) {
    navigate({
      pathname: '/explorar',
      search: text ? createSearchParams({ q: text }).toString() : '',
    });
  }

  function renderFeatured() {
    if (featured.loading) {
      return <Loader message="Cargando especies destacadas…" />;
    }

    if (featured.error) {
      return (
        <StatusMessage
          variant="error"
          title="No pudimos cargar las especies destacadas"
          description="Revisa tu conexión a internet e inténtalo de nuevo en unos minutos."
        />
      );
    }

    return <SpeciesGrid speciesList={featured.data.results.map(toSpeciesSummary)} />;
  }

  return (
    <>
      <section className={styles.hero}>
        <div>
          <p className={styles.badge}>Biodiversidad del Paraguay</p>
          <h1 className={styles.title}>
            Descubre la vida silvestre del <em>Paraguay</em>
          </h1>
          <p className={styles.subtitle}>
            {totalSpecies
              ? `${totalSpecies.toLocaleString('es-PY')} especies registradas`
              : 'Miles de especies registradas'}{' '}
            en el país por la comunidad de iNaturalist, con fotos reales y nombres en español.
          </p>
          <SearchBar
            placeholder="Busca una especie: carpincho, tucán, lapacho…"
            onSearch={handleSearch}
          />
        </div>

        <figure className={styles.emblem}>
          <div className={styles.emblemFrame}>
            {emblemPhoto && (
              <img
                src={emblemPhoto.url}
                alt={emblemSpecies.commonName}
                className={styles.emblemPhoto}
              />
            )}
            {emblemSpecies && (
              <Link to={`/especie/${emblemSpecies.id}`} className={styles.emblemCard}>
                <span className={styles.emblemLabel}>Especie emblemática</span>
                <strong>{emblemSpecies.commonName} (yaguareté)</strong>
                <span className={styles.emblemStatus}>
                  {getConservationLabel(emblemSpecies.conservationStatus)}
                </span>
              </Link>
            )}
          </div>
          {emblemPhoto && (
            <figcaption className={styles.emblemCredit}>Foto: {emblemPhoto.credit}</figcaption>
          )}
        </figure>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Explora por grupo</h2>
            <p>Especies registradas en Paraguay según su grupo.</p>
          </div>
        </div>
        <ul className={styles.groups}>
          {SPECIES_GROUPS.map((group) => (
            <li key={group.slug}>
              <Link to={`/explorar?grupo=${group.slug}`} className={styles.groupLink}>
                <span className={styles.groupName}>{group.label}</span>
                <span className={styles.groupCount}>
                  {groupCounts[group.iconicTaxon]
                    ? `${groupCounts[group.iconicTaxon].toLocaleString('es-PY')} especies`
                    : 'Ver especies'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Las más observadas en Paraguay</h2>
            <p>Según los registros verificados por la comunidad.</p>
          </div>
          <Link to="/explorar" className={styles.seeAll}>
            Ver todas →
          </Link>
        </div>
        {renderFeatured()}
      </section>
    </>
  );
}

export default Home;
