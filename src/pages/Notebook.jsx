import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import SpeciesGrid from '../components/SpeciesGrid.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useNotebook } from '../hooks/useNotebook.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

// Página privada: ProtectedRoute garantiza que aquí siempre hay una sesión iniciada.
function Notebook() {
  usePageTitle('Mi libreta');
  const { user } = useAuth();
  const { savedSpecies, removeSpecies } = useNotebook();

  return (
    <>
      <PageHeader
        title="Mi libreta"
        description={`Hola, ${user.name}. Aquí están las especies que guardaste.`}
      />

      {savedSpecies.length === 0 ? (
        <StatusMessage
          title="Tu libreta está vacía"
          description="Abre la ficha de una especie y presiona «Guardar en mi libreta» para verla aquí."
        >
          <Link to="/explorar" className="button">
            Explorar especies
          </Link>
        </StatusMessage>
      ) : (
        <SpeciesGrid speciesList={savedSpecies} onRemove={removeSpecies} />
      )}
    </>
  );
}

export default Notebook;
