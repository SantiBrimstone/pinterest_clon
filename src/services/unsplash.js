const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const BASE_URL = 'https://api.unsplash.com';

if (!ACCESS_KEY) {
  console.warn('Falta la variable VITE_UNSPLASH_ACCESS_KEY en el archivo .env');
}

async function apiFetch(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`,
      'Accept-Version': 'v1',
    },
  });

  if (!response.ok) {
    const message = `Error ${response.status}: ${response.statusText}`;
    throw new Error(message);
  }

  return response.json();
}

export async function getEditorialPhotos(page = 1, perPage = 24) {
  return apiFetch(`/photos?page=${page}&per_page=${perPage}`);
}

export async function searchPhotos(query, page = 1, perPage = 24) {
  const data = await apiFetch(
    `/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&orientation=portrait`
  );

  return data.results;
}

export async function getPhotoStats(photoId) {
  const data = await apiFetch(`/photos/${photoId}/statistics`);

  return {
    views: data.views?.total ?? 0,
    downloads: data.downloads?.total ?? 0,
  };
}

export async function trackPhotoDownload(photoId) {
  const data = await apiFetch(`/photos/${photoId}/download`);
  return data.url;
}
