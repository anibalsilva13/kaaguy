import { useState } from 'react';
import styles from './SearchBar.module.css';

function SearchBar({ initialValue = '', placeholder, onSearch }) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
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
