import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.js';

// Hook propio: da acceso a la sesión desde cualquier componente.
// Devuelve { user, login, logout }.
export function useAuth() {
  return useContext(AuthContext);
}
