export const appState = {
  initialPhotos: [],
  currentPhotos: [],
  currentQuery: '',
  currentPage: 1,
  perPage: 24,
  statsCache: new Map(),
  isLoading: false,
};

export function resetPagination() {
  appState.currentPage = 1;
}

export function nextPage() {
  appState.currentPage += 1;
  return appState.currentPage;
}
