import { useState } from 'react';
import styles from './PhotoGallery.module.css';

const MAX_THUMBNAILS = 6;

// Galería: una foto grande con su crédito y miniaturas para elegir otra.
function PhotoGallery({ photos, altText }) {
  // Posición de la foto que se muestra en grande.
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (photos.length === 0) {
    return <div className={styles.empty}>No hay fotos de uso libre para esta especie.</div>;
  }

  const selectedPhoto = photos[selectedIndex];

  return (
    <div>
      <figure className={styles.figure}>
        <div className={styles.frame}>
          <img src={selectedPhoto.url} alt={altText} className={styles.mainPhoto} />
        </div>
        {/* El crédito es obligatorio en las licencias Creative Commons. */}
        <figcaption className={styles.credit}>Foto: {selectedPhoto.credit}</figcaption>
      </figure>

      {photos.length > 1 && (
        <ul className={styles.thumbnails}>
          {photos.slice(0, MAX_THUMBNAILS).map((photo, index) => (
            <li key={photo.id}>
              <button
                type="button"
                className={`${styles.thumbnail} ${index === selectedIndex ? styles.selected : ''}`}
                aria-label={`Ver foto ${index + 1}`}
                aria-pressed={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
              >
                <img src={photo.thumbnailUrl} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PhotoGallery;
