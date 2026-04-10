import { createImageCard } from './ImageCard.js';

export function createGallery({ onHoverCard, onDownload }) {
  const element = document.createElement('main');
  element.className = 'gallery container';

  const grid = document.createElement('section');
  grid.className = 'gallery__grid';
  grid.setAttribute('aria-live', 'polite');

  const loader = document.createElement('div');
  loader.className = 'gallery__loader hidden';
  loader.textContent = 'Cargando...';

  element.append(loader, grid);

  return {
    element,
    render(photos) {
      grid.innerHTML = '';

      photos.forEach((photo) => {
        const card = createImageCard({ photo, onHoverCard, onDownload });
        grid.append(card.element);
      });
    },
    renderError(message) {
      grid.innerHTML = `
        <article class="message-card error-card">
          <h2>No se pudieron cargar las imágenes</h2>
          <p>${message}</p>
          <p>Revisa tu Access Key de Unsplash en el archivo <code>.env</code>.</p>
        </article>
      `;
    },
    setLoading(isLoading) {
      loader.classList.toggle('hidden', !isLoading);
    },
  };
}
