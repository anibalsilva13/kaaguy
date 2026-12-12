import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import SearchBar from '../components/SearchBar.jsx';
import GroupFilter from '../components/GroupFilter.jsx';
import Loader from '../components/Loader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import SpeciesCard from '../components/SpeciesCard.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints, toSpeciesSummary } from '../services/api.js';
import { findGroupBySlug } from '../services/speciesGroups.js';
import styles from './Explore.module.css';

function Explore() {
  // Los filtros viven en la URL (/explorar?grupo=aves&q=loro): así se pueden compartir
  // y el botón "Atrás" del navegador funciona.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const group = findGroupBySlug(searchParams.get('grupo'));

  const { data, loading, error } = useFetch(
    endpoints.speciesList({ iconicTaxon: group?.iconicTaxon, query }),
  );

  // Actualiza la URL. Si un filtro no se pasa, conserva su valor actual.
  function updateFilters({ grupo = group?.slug ?? '', q = query }) {
    const params = {};
    if (grupo) params.grupo = grupo;
    if (q) params.q = q;
    setSearchParams(params);
  }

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
          title={
            query ? `No encontramos especies para «${query}»` : 'No hay especies en este grupo'
          }
          description="Busca con palabras completas, como «carpincho» o «tucán», o prueba con otro grupo."
        >
          <button type="button" className="button" onClick={() => setSearchParams({})}>
            Ver todas las especies
          </button>
        </StatusMessage>
      );
    }

    // Arma la frase en singular o en plural según el total ("1 especie" o "96 especies").
    const isSingular = data.total_results === 1;
    const total = data.total_results.toLocaleString('es-PY');
    const speciesWord = isSingular ? 'especie' : 'especies';
    const groupText = group ? ` del grupo ${group.label}` : '';
    const queryText = query ? ` que ${isSingular ? 'coincide' : 'coinciden'} con «${query}»` : '';
    const summary = `Mostrando ${speciesList.length} de ${total} ${speciesWord}${groupText}${queryText}.`;

    return (
      <>
        <p className={styles.summary}>{summary}</p>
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
        description="Filtra por grupo o busca por nombre entre las especies registradas en Paraguay."
      />

      <div className={styles.toolbar}>
        {/* La "key" reinicia el buscador cuando la búsqueda de la URL cambia (por ejemplo, con "Atrás"). */}
        <SearchBar
          key={query}
          initialValue={query}
          placeholder="Busca por nombre: carpincho, tucán, lapacho…"
          onSearch={(text) => updateFilters({ q: text })}
        />
        <GroupFilter
          selectedSlug={group?.slug ?? ''}
          onSelect={(slug) => updateFilters({ grupo: slug })}
        />
      </div>

      {renderContent()}
    </>
  );
}

export default Explore;
