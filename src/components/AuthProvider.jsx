import { useState } from 'react';
import { AuthContext } from '../hooks/useAuth.js';

const STORAGE_KEY = 'kaaguy-user';

function getSavedUser() {
  const savedUser = localStorage.getItem(STORAGE_KEY);
  return savedUser ? JSON.parse(savedUser) : null;
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  // Sin un backend que la verifique, la contraseña no se recibe ni se guarda.
  function login(email) {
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
