import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';

function SpeciesDetail() {
  // useParams lee la parte variable de la URL: en /especie/41970, id vale "41970".
  const { id } = useParams();

  return (
    <>
      <PageHeader
        title={`Especie n.º ${id}`}
        description="Aquí verás la ficha completa de la especie: fotos, descripción y clasificación."
      />
      <Link to="/explorar">← Volver a explorar</Link>
    </>
  );
}

export default SpeciesDetail;
