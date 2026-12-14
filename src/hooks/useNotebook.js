import { useState } from 'react';

// Clave con la que guardamos la libreta en el navegador.
const STORAGE_KEY = 'kaaguy-notebook';

// Lee las especies guardadas. Si todavía no hay ninguna, devuelve una lista vacía.
function getSavedSpecies() {
  const savedSpecies = localStorage.getItem(STORAGE_KEY);
  return savedSpecies ? JSON.parse(savedSpecies) : [];
}

// Hook propio: maneja las especies guardadas en "Mi libreta".
// Funciona igual que la sesión: el estado actualiza la pantalla y localStorage
// conserva la lista aunque se recargue la página.
export function useNotebook() {
  const [savedSpecies, setSavedSpecies] = useState(getSavedSpecies);

  // Cada cambio se guarda en los dos lugares a la vez.
  function updateNotebook(newList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    setSavedSpecies(newList);
  }

  // ¿Esta especie ya está en la libreta?
  function isSaved(id) {
    return savedSpecies.some((species) => species.id === id);
  }

  // Agrega una especie al principio de la lista: la más reciente se ve primero.
  // Guardamos solo los datos que muestra la tarjeta, no la ficha completa.
  function addSpecies(species) {
    const firstPhoto = species.photos[0];

    const newEntry = {
      id: species.id,
      commonName: species.commonName,
      scientificName: species.scientificName,
      photoUrl: firstPhoto ? firstPhoto.mediumUrl : null,
      photoCredit: firstPhoto ? firstPhoto.credit : null,
    };

    updateNotebook([newEntry, ...savedSpecies]);
  }

  // Quita una especie: filter conserva todas menos la que tiene ese id.
  function removeSpecies(id) {
    updateNotebook(savedSpecies.filter((species) => species.id !== id));
  }

  return { savedSpecies, isSaved, addSpecies, removeSpecies };
}
