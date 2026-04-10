import { compactNumber } from '../utils/format.js';

export function createImageCard({ photo, onHoverCard, onDownload }) {
  const element = document.createElement('article');
  element.className = 'card';

  const description = photo.alt_description || photo.description || 'Imagen de Unsplash';

  element.innerHTML = `
    <img
      class="card__image"
      src="${photo.urls.small}"
      srcset="${photo.urls.small} 400w, ${photo.urls.regular} 1080w"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      alt="${escapeHtml(description)}"
      loading="lazy"
    />

    <div class="card__overlay">
      <div class="card__top">
        <span class="card__likes">❤ ${compactNumber(photo.likes ?? 0)}</span>
        <a class="card__save" href="${photo.links.html}" target="_blank" rel="noopener noreferrer" aria-label="Ver foto en Unsplash">Ver</a>
      </div>

      <div class="card__stats" aria-label="Estadísticas de la imagen">
        <span data-stat="views">👁 --</span>
        <span data-stat="downloads">⬇ --</span>
      </div>

      <div class="card__bottom">
        <a class="card__author" href="${photo.user.links.html}?utm_source=pinterclone&utm_medium=referral" target="_blank" rel="noopener noreferrer">
          <img class="card__avatar" src="${photo.user.profile_image.medium}" alt="Foto de perfil de ${escapeHtml(photo.user.name)}" />
          <div>
            <strong>${escapeHtml(photo.user.name)}</strong>
            <span>@${escapeHtml(photo.user.username)}</span>
          </div>
        </a>

        <button class="card__download" type="button" aria-label="Descargar imagen">
          Descargar
        </button>
      </div>
    </div>
  `;

  const statsContainer = element.querySelector('.card__stats');
  const downloadButton = element.querySelector('.card__download');
  let statsLoaded = false;

  element.addEventListener('mouseenter', async () => {
    if (statsLoaded) return;

    await onHoverCard(photo.id, {
      updateStats(stats) {
        statsLoaded = true;
        statsContainer.querySelector('[data-stat="views"]').textContent = `👁 ${compactNumber(stats.views)}`;
        statsContainer.querySelector('[data-stat="downloads"]').textContent = `⬇ ${compactNumber(stats.downloads)}`;
      },
      showStatsFallback() {
        statsContainer.querySelector('[data-stat="views"]').textContent = '👁 N/D';
        statsContainer.querySelector('[data-stat="downloads"]').textContent = '⬇ N/D';
      },
    });
  });

  downloadButton.addEventListener('click', () => onDownload(photo));

  return { element };
}

function escapeHtml(value = '') {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
