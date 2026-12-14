import { useState } from 'react';
import { AuthContext } from './AuthContext.js';

// Clave con la que guardamos la sesión en el navegador.
const STORAGE_KEY = 'kaaguy-user';

// Lee la sesión guardada en el navegador. Si no hay ninguna, devuelve null.
function getSavedUser() {
  const savedUser = localStorage.getItem(STORAGE_KEY);
  return savedUser ? JSON.parse(savedUser) : null;
}

// Guarda quién inició sesión y lo comparte con todos los componentes de la app.
function AuthProvider({ children }) {
  // Le pasamos la función sin paréntesis: React la ejecuta solo la primera vez.
  const [user, setUser] = useState(getSavedUser);

  // Inicio de sesión simulado: no hay servidor, solo guardamos el correo en el navegador.
  // La contraseña nunca se guarda.
  function login(email) {
    // El nombre es la parte del correo antes de la "@", con mayúscula inicial: "ana@correo.com" → "Ana".
    const name = email.split('@')[0];
    const newUser = { email, name: name.charAt(0).toUpperCase() + name.slice(1) };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
