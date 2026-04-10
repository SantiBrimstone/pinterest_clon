import './styles/style.css';
import { createHeader } from './components/Header.js';
import { createGallery } from './components/Gallery.js';
import { createStatusBar } from './components/StatusBar.js';
import {
  getEditorialPhotos,
  getPhotoStats,
  searchPhotos,
  trackPhotoDownload,
} from './services/unsplash.js';

const app = document.querySelector('#app');

const state = {
  initialPhotos: [],
  currentPhotos: [],
  currentQuery: '',
  statsCache: new Map(),
  isLoading: false,
};

const gallery = createGallery({
  onHoverCard: handleHoverCard,
  onDownload: handleDownload,
});

const statusBar = createStatusBar();
const header = createHeader({
  onSearch: handleSearch,
  onReset: resetToInitialState,
});

app.append(header.element, statusBar.element, gallery.element);

init();

async function init() {
  setLoading(true, 'Cargando imágenes iniciales...');

  try {
    const photos = await getEditorialPhotos();
    state.initialPhotos = photos;
    state.currentPhotos = photos;
    gallery.render(photos);
    statusBar.setMessage('Mostrando la carga inicial del proyecto.');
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

  state.currentQuery = query;
  setLoading(true, `Buscando “${query}”...`);

  try {
    const photos = await searchPhotos(query);
    state.currentPhotos = photos;

    if (!photos.length) {
      gallery.render([]);
      statusBar.setMessage(`No se encontraron resultados para “${query}”.`);
    } else {
      gallery.render(photos);
      statusBar.setMessage(`Resultados para “${query}”: ${photos.length} imágenes.`);
    }
  } catch (error) {
    showError(error.message);
  } finally {
    header.clearInput();
    setLoading(false);
  }
}

function resetToInitialState() {
  state.currentQuery = '';
  gallery.render(state.initialPhotos);
  statusBar.setMessage('Has vuelto al estado inicial de la página.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function handleHoverCard(photoId, cardApi) {
  if (state.statsCache.has(photoId)) {
    cardApi.updateStats(state.statsCache.get(photoId));
    return;
  }

  try {
    const stats = await getPhotoStats(photoId);
    state.statsCache.set(photoId, stats);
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
  state.isLoading = isLoading;
  gallery.setLoading(isLoading);

  if (message) {
    statusBar.setMessage(message);
  }
}

function showError(message) {
  gallery.renderError(message);
  statusBar.setMessage('Ha ocurrido un error al cargar los datos de Unsplash.');
}
