import './ImageCard.css';
import { compactNumber } from '../../utils/format.js';
import { createElement } from '../../utils/createElement.js';

export function createImageCard({ photo, onRequestStats, onDownload }) {
  const description = photo.alt_description || photo.description || 'Imagen de Unsplash';

  const image = createElement('img', {
    className: 'card__image',
    attributes: {
      src: photo.urls.regular,
      alt: description,
      loading: 'lazy',
    },
  });

  const likes = createElement('span', {
    className: 'card__likes',
    textContent: `❤ ${compactNumber(photo.likes)}`,
  });

  const views = createElement('span', {
    textContent: 'Ver estadísticas',
    attributes: { 'data-stat': 'views' },
  });

  const downloads = createElement('span', {
    textContent: '⬇ --',
    attributes: { 'data-stat': 'downloads' },
  });

  const statsContainer = createElement('div', {
    className: 'card__stats',
    children: [views, downloads],
  });

  const statsButton = createElement('button', {
    className: 'card__stats-button',
    textContent: 'Stats',
    attributes: { type: 'button' },
  });

  const top = createElement('div', {
    className: 'card__top',
    children: [likes, statsButton],
  });

  const avatar = createElement('img', {
    className: 'card__avatar',
    attributes: {
      src: photo.user.profile_image.small,
      alt: `Avatar de ${photo.user.name}`,
      loading: 'lazy',
    },
  });

  const authorName = createElement('strong', {
    className: 'card__author-name',
    textContent: photo.user.name,
  });

  const authorUsername = createElement('span', {
    className: 'card__author-username',
    textContent: `@${photo.user.username}`,
  });

  const authorInfo = createElement('div', {
    className: 'card__author-info',
    children: [authorName, authorUsername],
  });

  const authorLink = createElement('a', {
    className: 'card__author',
    attributes: {
      href: photo.user.links.html,
      target: '_blank',
      rel: 'noopener noreferrer',
    },
    children: [avatar, authorInfo],
  });

  const downloadButton = createElement('button', {
    className: 'card__download',
    textContent: 'Descargar',
    attributes: { type: 'button' },
    events: { click: () => onDownload(photo) },
  });

  const bottom = createElement('div', {
    className: 'card__bottom',
    children: [authorLink, downloadButton],
  });

  const overlay = createElement('div', {
    className: 'card__overlay',
    children: [top, statsContainer, bottom],
  });

  const element = createElement('article', {
    className: 'card',
    children: [image, overlay],
  });

  statsButton.addEventListener('click', async () => {
    statsButton.disabled = true;
    statsButton.textContent = 'Cargando...';

    await onRequestStats(photo.id, {
      updateStats(stats) {
        views.textContent = `👁 ${compactNumber(stats.views)}`;
        downloads.textContent = `⬇ ${compactNumber(stats.downloads)}`;
        statsButton.textContent = 'Stats';
      },
      showStatsFallback() {
        views.textContent = '👁 N/D';
        downloads.textContent = '⬇ N/D';
        statsButton.textContent = 'Stats';
      },
    });

    statsButton.disabled = false;
  });

  return { element };
}
