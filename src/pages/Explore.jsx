import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import SearchBar from '../components/SearchBar.jsx';
import GroupFilter from '../components/GroupFilter.jsx';
import Loader from '../components/Loader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import SpeciesGrid from '../components/SpeciesGrid.jsx';
import Pagination from '../components/Pagination.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { endpoints, toSpeciesSummary } from '../services/api.js';
import { findGroupBySlug } from '../services/speciesGroups.js';
import styles from './Explore.module.css';

// Cantidad de especies por página.
const SPECIES_PER_PAGE = 24;

function Explore() {
  usePageTitle('Explorar');

  // Los filtros y la página viven en la URL (/explorar?grupo=aves&q=loro&pagina=2):
  // así se pueden compartir y el botón "Atrás" del navegador funciona.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const group = findGroupBySlug(searchParams.get('grupo'));

  // Si la página falta o no es válida (por ejemplo, "?pagina=abc"), usamos la 1.
  const pageNumber = Number(searchParams.get('pagina'));
  const page = pageNumber > 1 ? pageNumber : 1;

  const { data, loading, error } = useFetch(
    endpoints.speciesList({
      iconicTaxon: group?.iconicTaxon,
      query,
      page,
      perPage: SPECIES_PER_PAGE,
    }),
  );

  // Guarda en la URL el grupo, la búsqueda y la página. Los valores vacíos y la página 1 no se agregan.
  function saveFilters(groupSlug, searchText, newPage = 1) {
    const params = {};
    if (groupSlug) params.grupo = groupSlug;
    if (searchText) params.q = searchText;
    if (newPage > 1) params.pagina = newPage;
    setSearchParams(params);
  }

  // Al elegir un grupo se conserva la búsqueda y se vuelve a la página 1.
  function handleGroupSelect(slug) {
    saveFilters(slug, query);
  }

  // Al buscar se conserva el grupo y se vuelve a la página 1.
  function handleSearch(text) {
    saveFilters(group?.slug, text);
  }

  // Al cambiar de página se conservan los filtros, y subimos al principio para ver los nuevos resultados.
  function handlePageChange(newPage) {
    saveFilters(group?.slug, query, newPage);
    window.scrollTo(0, 0);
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

    // La página de la URL no existe (por ejemplo, "?pagina=999"): ofrecemos volver a la primera.
    if (speciesList.length === 0 && page > 1) {
      return (
        <StatusMessage
          title="Esta página no tiene resultados"
          description="Puede que el enlace sea antiguo o tenga un número de página que no existe."
        >
          <button type="button" className="button" onClick={() => handlePageChange(1)}>
            Ir a la primera página
          </button>
        </StatusMessage>
      );
    }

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
    const summary = `Encontramos ${total} ${speciesWord}${groupText}${queryText}.`;

    // Math.ceil redondea hacia arriba: 4.340 especies ÷ 24 = 180,8 → 181 páginas.
    const totalPages = Math.ceil(data.total_results / SPECIES_PER_PAGE);

    return (
      <>
        <p className={styles.summary}>{summary}</p>
        <SpeciesGrid speciesList={speciesList} />
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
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
          onSearch={handleSearch}
        />
        <GroupFilter selectedSlug={group?.slug ?? ''} onSelect={handleGroupSelect} />
      </div>

      {renderContent()}
    </>
  );
}

export default Explore;
