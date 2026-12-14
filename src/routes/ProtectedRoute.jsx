import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

// Envuelve una página privada: si no hay sesión, lleva a "Ingresar".
// En "state" anotamos qué página se quería ver, para volver a ella después de ingresar.
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/ingresar" replace state={{ from: location.pathname }} />;
  }

  // Con la sesión iniciada, la página se muestra normalmente.
  return children;
}

export default ProtectedRoute;
