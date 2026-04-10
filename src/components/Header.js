export function createHeader({ onSearch, onReset }) {
  const element = document.createElement('header');
  element.className = 'header';

  element.innerHTML = `
    <div class="header__inner container">
      <button class="logo" type="button" aria-label="Volver al estado inicial">
        <span class="logo__mark">P</span>
        <span class="logo__text">Pinterclone</span>
      </button>

      <form class="search-form" role="search">
        <label class="sr-only" for="searchInput">Buscar imágenes</label>
        <input
          id="searchInput"
          class="search-form__input"
          type="search"
          name="query"
          placeholder="Buscar imágenes..."
          autocomplete="off"
        />
        <button class="search-form__button" type="submit">Buscar</button>
      </form>
    </div>
  `;

  const form = element.querySelector('.search-form');
  const input = element.querySelector('.search-form__input');
  const logo = element.querySelector('.logo');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    onSearch(input.value);
  });

  logo.addEventListener('click', onReset);

  return {
    element,
    clearInput() {
      input.value = '';
    },
  };
}
