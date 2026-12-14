import { useState } from 'react';
import styles from './SearchBar.module.css';

// Buscador controlado: el texto del campo vive en el estado del componente.
function SearchBar({ initialValue = '', onSearch, placeholder = 'Buscar…' }) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event) {
    // Evita que el formulario recargue la página, que es lo que haría el navegador por defecto.
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {/* aria-label le dice a los lectores de pantalla para qué sirve el campo. */}
      <input
        type="search"
        aria-label="Buscar especies por nombre"
        className={`input ${styles.input}`}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
      />
      <button type="submit" className="button">
        Buscar
      </button>
    </form>
  );
}

export default SearchBar;
