import { useState } from 'react';

const STORAGE_KEY = 'kaaguy-notebook';

function getSavedSpecies() {
  const savedSpecies = localStorage.getItem(STORAGE_KEY);
  return savedSpecies ? JSON.parse(savedSpecies) : [];
}

export function useNotebook() {
  const [savedSpecies, setSavedSpecies] = useState(getSavedSpecies);

  function updateNotebook(newList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    setSavedSpecies(newList);
  }

  function isSaved(id) {
    return savedSpecies.some((species) => species.id === id);
  }

  function addSpecies(species) {
    const firstPhoto = species.photos[0];

    // Alcanza con los datos de la tarjeta: la ficha vuelve a pedir el resto a la API.
    const newEntry = {
      id: species.id,
      commonName: species.commonName,
      scientificName: species.scientificName,
      photoUrl: firstPhoto ? firstPhoto.mediumUrl : null,
      photoCredit: firstPhoto ? firstPhoto.credit : null,
    };

    updateNotebook([newEntry, ...savedSpecies]);
  }

  function removeSpecies(id) {
    updateNotebook(savedSpecies.filter((species) => species.id !== id));
  }

  return { savedSpecies, isSaved, addSpecies, removeSpecies };
}
