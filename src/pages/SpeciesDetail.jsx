import { Link, useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import PhotoGallery from '../components/PhotoGallery.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useFetch } from '../hooks/useFetch.js';
import { useNotebook } from '../hooks/useNotebook.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { endpoints, toSpeciesDetail } from '../services/api.js';
import { findGroupByIconicTaxon } from '../services/speciesGroups.js';
import { getConservationLabel } from '../services/conservationStatus.js';
import styles from './SpeciesDetail.module.css';

function SpeciesDetail() {
  // useParams lee la parte variable de la URL: en /especie/41970, id vale "41970".
  const { id } = useParams();

  // Dos peticiones independientes, cada una con sus propios estados de carga y error.
  const { data, loading, error } = useFetch(endpoints.speciesDetail(id));
  const { data: countData } = useFetch(endpoints.paraguayObservations(id));

  // La sesión y la libreta, para el botón "Guardar en mi libreta".
  const { user } = useAuth();
  const { isSaved, addSpecies, removeSpecies } = useNotebook();

  const taxon = data?.results?.[0];
  const species = taxon ? toSpeciesDetail(taxon) : null;

  // Los hooks siempre se llaman antes de cualquier "return" (es una regla de React).
  usePageTitle(species?.commonName);

  if (loading) {
    return <Loader message="Cargando la ficha de la especie…" />;
  }

  if (error) {
    return (
      <StatusMessage
        variant="error"
        title="No pudimos cargar esta especie"
        description="Puede que el enlace esté mal escrito o que no haya conexión a internet."
      >
        <Link to="/explorar" className="button">
          Volver a explorar
        </Link>
      </StatusMessage>
    );
  }

  if (!species) {
    return (
      <StatusMessage
        title="Especie no encontrada"
        description="No existe ninguna especie con ese identificador."
      >
        <Link to="/explorar" className="button">
          Volver a explorar
        </Link>
      </StatusMessage>
    );
  }

  const group = findGroupByIconicTaxon(species.iconicTaxon);
  const conservationLabel = getConservationLabel(species.conservationStatus);
  const paraguayCount = countData ? countData.total_results.toLocaleString('es-PY') : '…';
  const saved = isSaved(species.id);

  // Guarda o quita la especie, según si ya estaba en la libreta.
  function handleNotebookClick() {
    if (saved) {
      removeSpecies(species.id);
    } else {
      addSpecies(species);
    }
  }

  return (
    <article>
      <Link to="/explorar" className={styles.back}>
        ← Volver a explorar
      </Link>

      <div className={styles.layout}>
        {/* La "key" reinicia la galería al pasar a otra especie, para empezar por la primera foto. */}
        <PhotoGallery key={species.id} photos={species.photos} altText={species.commonName} />

        <div>
          <div className={styles.badges}>
            {group && <span className={styles.badge}>{group.label}</span>}
            {conservationLabel && (
              <span className={`${styles.badge} ${styles.badgeAccent}`}>
                {conservationLabel} (UICN)
              </span>
            )}
          </div>

          <h1 className={styles.title}>{species.commonName}</h1>
          <p className={styles.scientificName}>{species.scientificName}</p>

          {/* Con sesión se puede guardar. Sin sesión, invitamos a ingresar y luego volvemos a esta ficha. */}
          <div className={styles.actions}>
            {user ? (
              <button
                type="button"
                className={saved ? 'button button-secondary' : 'button'}
                onClick={handleNotebookClick}
              >
                {saved ? 'Quitar de mi libreta' : 'Guardar en mi libreta'}
              </button>
            ) : (
              <Link
                to="/ingresar"
                state={{ from: `/especie/${species.id}` }}
                replace
                className="button button-secondary"
              >
                Ingresa para guardarla en tu libreta
              </Link>
            )}
          </div>

          <dl className={styles.stats}>
            <div>
              <dt>Registros en Paraguay</dt>
              <dd>{paraguayCount}</dd>
            </div>
            <div>
              <dt>Observaciones en el mundo</dt>
              <dd>{species.worldObservations.toLocaleString('es-PY')}</dd>
            </div>
            <div>
              <dt>Fotos de uso libre</dt>
              <dd>{species.photos.length}</dd>
            </div>
          </dl>

          {species.description && (
            <section className={styles.panel}>
              <h2>Descripción</h2>
              <p className={styles.description}>{species.description}</p>
              <p className={styles.source}>Fuente: Wikipedia</p>
            </section>
          )}

          {species.classification.length > 0 && (
            <section className={styles.panel}>
              <h2>Clasificación</h2>
              <dl className={styles.classification}>
                {species.classification.map((level) => (
                  <div key={level.label}>
                    <dt>{level.label}</dt>
                    <dd>
                      {level.commonName ?? level.scientificName}{' '}
                      {level.commonName && <em>({level.scientificName})</em>}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <a href={species.inaturalistUrl} target="_blank" rel="noreferrer">
            Ver esta especie en iNaturalist ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export default SpeciesDetail;
