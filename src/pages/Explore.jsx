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

const SPECIES_PER_PAGE = 24;

function Explore() {
  usePageTitle('Explorar');

  // Con useState, la búsqueda no se podría compartir ni recuperar con el botón «Atrás».
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const group = findGroupBySlug(searchParams.get('grupo'));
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

  function saveFilters(groupSlug, searchText, newPage = 1) {
    const params = {};
    if (groupSlug) params.grupo = groupSlug;
    if (searchText) params.q = searchText;
    if (newPage > 1) params.pagina = newPage;
    setSearchParams(params);
  }

  function handleGroupSelect(slug) {
    saveFilters(slug, query);
  }

  function handleSearch(text) {
    saveFilters(group?.slug, text);
  }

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

    const isSingular = data.total_results === 1;
    const total = data.total_results.toLocaleString('es-PY');
    const speciesWord = isSingular ? 'especie' : 'especies';
    const groupText = group ? ` del grupo ${group.label}` : '';
    const queryText = query ? ` que ${isSingular ? 'coincide' : 'coinciden'} con «${query}»` : '';
    const summary = `Encontramos ${total} ${speciesWord}${groupText}${queryText}.`;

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
        {/* Sin esta "key", el buscador conservaría el texto anterior al volver con «Atrás». */}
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
