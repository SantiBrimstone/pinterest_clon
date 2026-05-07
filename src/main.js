import './styles/global.css';
import { createHeader } from './components/Header/Header.js';
import { createGallery } from './components/Gallery/Gallery.js';
import { createStatusBar } from './components/StatusBar/StatusBar.js';
import { createLoadMoreButton } from './components/LoadMoreButton/LoadMoreButton.js';
import { appState, nextPage, resetPagination } from './state/appState.js';
import {
  getEditorialPhotos,
  getPhotoStats,
  searchPhotos,
  trackPhotoDownload,
} from './services/unsplash.js';

const app = document.querySelector('#app');

const gallery = createGallery({
  onRequestStats: handleRequestStats,
  onDownload: handleDownload,
});

const statusBar = createStatusBar();
const header = createHeader({
  onSearch: handleSearch,
  onReset: resetToInitialState,
});
const loadMoreButton = createLoadMoreButton({ onClick: loadMorePhotos });

app.append(header.element, statusBar.element, gallery.element, loadMoreButton.element);

init();

async function init() {
  setLoading(true, 'Cargando imágenes iniciales...');
  resetPagination();

  try {
    const photos = await getEditorialPhotos(appState.currentPage, appState.perPage);
    appState.initialPhotos = photos;
    appState.currentPhotos = photos;
    gallery.render(photos);
    loadMoreButton.show();
    statusBar.setMessage(`Mostrando la carga inicial del proyecto: ${photos.length} imágenes.`);
  } catch (error) {
    showError(error.message);
  } finally {
    setLoading(false);
  }
}

async function handleSearch(rawQuery) {
  const query = rawQuery.trim();

  if (!query) {
    statusBar.setMessage('Escribe una búsqueda para encontrar imágenes.');
    return;
  }

  appState.currentQuery = query;
  resetPagination();
  setLoading(true, `Buscando “${query}”...`);

  try {
    const photos = await searchPhotos(query, appState.currentPage, appState.perPage);
    appState.currentPhotos = photos;
    gallery.render(photos);
    loadMoreButton.show();

    statusBar.setMessage(
      photos.length
        ? `Resultados para “${query}”: ${photos.length} imágenes.`
        : `No se encontraron resultados para “${query}”.`
    );
  } catch (error) {
    showError(error.message);
  } finally {
    header.clearInput();
    setLoading(false);
  }
}

async function loadMorePhotos() {
  if (appState.isLoading) return;

  const page = nextPage();
  const query = appState.currentQuery;
  setLoading(true, `Cargando página ${page}...`);

  try {
    const newPhotos = query
      ? await searchPhotos(query, page, appState.perPage)
      : await getEditorialPhotos(page, appState.perPage);

    appState.currentPhotos = [...appState.currentPhotos, ...newPhotos];
    gallery.append(newPhotos);

    if (!newPhotos.length) {
      loadMoreButton.hide();
      statusBar.setMessage('No hay más imágenes para mostrar.');
      return;
    }

    statusBar.setMessage(`Página ${page} cargada. Total: ${appState.currentPhotos.length} imágenes.`);
  } catch (error) {
    showError(error.message);
  } finally {
    setLoading(false);
  }
}

function resetToInitialState() {
  appState.currentQuery = '';
  resetPagination();
  appState.currentPhotos = appState.initialPhotos;
  gallery.render(appState.initialPhotos);
  loadMoreButton.show();
  statusBar.setMessage('Has vuelto al estado inicial de la página.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function handleRequestStats(photoId, cardApi) {
  if (appState.statsCache.has(photoId)) {
    cardApi.updateStats(appState.statsCache.get(photoId));
    return;
  }

  try {
    const stats = await getPhotoStats(photoId);
    appState.statsCache.set(photoId, stats);
    cardApi.updateStats(stats);
  } catch (error) {
    cardApi.showStatsFallback();
  }
}

async function handleDownload(photo) {
  try {
    const downloadUrl = await trackPhotoDownload(photo.id);
    window.open(downloadUrl || photo.links.html, '_blank', 'noopener,noreferrer');
  } catch (error) {
    window.open(photo.links.html, '_blank', 'noopener,noreferrer');
  }
}

function setLoading(isLoading, message = '') {
  appState.isLoading = isLoading;
  gallery.setLoading(isLoading);
  loadMoreButton.setLoading(isLoading);

  if (message) {
    statusBar.setMessage(message);
  }
}

function showError(message) {
  gallery.renderError(message);
  statusBar.setMessage('Ha ocurrido un error al cargar los datos de Unsplash.');
}
