import { createContext } from 'react';

// "Canal" por el que viaja la sesión. AuthProvider lo llena y useAuth lo lee.
export const AuthContext = createContext(null);
