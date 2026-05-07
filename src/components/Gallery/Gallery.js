import './Gallery.css';
import { createImageCard } from '../ImageCard/ImageCard.js';
import { createElement } from '../../utils/createElement.js';

export function createGallery({ onRequestStats, onDownload }) {
  const loader = createElement('div', {
    className: 'gallery__loader hidden',
    textContent: 'Cargando...',
  });

  const grid = createElement('section', {
    className: 'gallery__grid',
    attributes: { 'aria-live': 'polite' },
  });

  const element = createElement('main', {
    className: 'gallery container',
    children: [loader, grid],
  });

  function appendPhotos(photos) {
    photos.forEach((photo) => {
      const card = createImageCard({ photo, onRequestStats, onDownload });
      grid.append(card.element);
    });
  }

  return {
    element,
    render(photos) {
      grid.replaceChildren();
      appendPhotos(photos);
    },
    append(photos) {
      appendPhotos(photos);
    },
    renderError(message) {
      const title = createElement('h2', { textContent: 'No se pudieron cargar las imágenes' });
      const description = createElement('p', { textContent: message });
      const help = createElement('p', {
        textContent: 'Revisa tu Access Key de Unsplash en el archivo .env.',
      });

      const errorCard = createElement('article', {
        className: 'message-card error-card',
        children: [title, description, help],
      });

      grid.replaceChildren(errorCard);
    },
    setLoading(isLoading) {
      loader.classList.toggle('hidden', !isLoading);
    },
  };
}
