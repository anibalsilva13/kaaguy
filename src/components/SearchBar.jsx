import { useId, useState } from 'react';
import styles from './SearchBar.module.css';

// Buscador controlado: el texto del campo vive en el estado del componente.
function SearchBar({ initialValue = '', onSearch, placeholder = 'Buscar…' }) {
  const [value, setValue] = useState(initialValue);

  // useId genera un identificador único para unir la etiqueta con su campo.
  const inputId = useId();

  function handleSubmit(event) {
    // Evita que el formulario recargue la página, que es lo que haría el navegador por defecto.
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="visually-hidden">
        Buscar especies por nombre
      </label>
      <input
        id={inputId}
        type="search"
        className={styles.input}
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
