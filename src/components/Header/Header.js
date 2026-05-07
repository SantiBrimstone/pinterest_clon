import './Header.css';
import { createElement } from '../../utils/createElement.js';

export function createHeader({ onSearch, onReset }) {
  const logoMark = createElement('span', { className: 'logo__mark', textContent: 'P' });
  const logoText = createElement('span', { className: 'logo__text', textContent: 'Pinterclone' });
  const logo = createElement('button', {
    className: 'logo',
    attributes: { type: 'button', 'aria-label': 'Volver al inicio' },
    children: [logoMark, logoText],
    events: { click: onReset },
  });

  const label = createElement('label', {
    className: 'sr-only',
    textContent: 'Buscar imágenes',
    attributes: { for: 'search-input' },
  });

  const input = createElement('input', {
    className: 'search-form__input',
    attributes: {
      id: 'search-input',
      type: 'search',
      placeholder: 'Buscar imágenes',
      autocomplete: 'off',
    },
  });

  const submitButton = createElement('button', {
    className: 'search-form__button',
    textContent: 'Buscar',
    attributes: { type: 'submit' },
  });

  const form = createElement('form', {
    className: 'search-form',
    children: [label, input, submitButton],
    events: {
      submit: (event) => {
        event.preventDefault();
        onSearch(input.value);
      },
    },
  });

  const inner = createElement('div', {
    className: 'header__inner container',
    children: [logo, form],
  });

  const element = createElement('header', {
    className: 'header',
    children: [inner],
  });

  return {
    element,
    clearInput() {
      input.value = '';
    },
  };
}
