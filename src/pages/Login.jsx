import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import styles from './Login.module.css';

function Login() {
  usePageTitle('Ingresar');
  const { user, login } = useAuth();

  // Formulario controlado: el valor de cada campo vive en el estado, como en el buscador.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    // Evita que el formulario recargue la página.
    event.preventDefault();

    // Validación sencilla: si algo está mal, mostramos el error y no seguimos.
    if (!email.includes('@')) {
      setError('Escribe un correo válido, por ejemplo: ana@correo.com');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    login(email.trim());
  }

  // Si ya hay una sesión iniciada (por ejemplo, justo después de ingresar),
  // <Navigate> lleva al usuario a su libreta en lugar de mostrar el formulario.
  if (user) {
    return <Navigate to="/mi-libreta" replace />;
  }

  return (
    <>
      <PageHeader
        title="Ingresar"
        description="Inicia sesión para guardar especies en tu libreta."
      />

      {/* noValidate apaga los avisos automáticos del navegador: mostramos los nuestros. */}
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {/* Al poner el campo dentro de su etiqueta, quedan unidos: un clic en el texto activa el campo. */}
        <label className={styles.field}>
          Correo electrónico
          <input
            type="email"
            className="input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ana@correo.com"
            autoComplete="email"
          />
        </label>

        <label className={styles.field}>
          Contraseña
          <input
            type="password"
            className="input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Al menos 6 caracteres"
            autoComplete="current-password"
          />
        </label>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button">
          Ingresar
        </button>

        <p className={styles.note}>
          Es un inicio de sesión de demostración: no hay servidor, la sesión se guarda solo en este
          navegador y la contraseña no se guarda en ningún lado.
        </p>
      </form>
    </>
  );
}

export default Login;
