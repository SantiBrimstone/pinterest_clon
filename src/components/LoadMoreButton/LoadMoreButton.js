import './LoadMoreButton.css';
import { createElement } from '../../utils/createElement.js';

export function createLoadMoreButton({ onClick }) {
  const button = createElement('button', {
    className: 'load-more__button',
    textContent: 'Cargar más',
    attributes: { type: 'button' },
    events: { click: onClick },
  });

  const element = createElement('section', {
    className: 'load-more container',
    children: [button],
  });

  return {
    element,
    setLoading(isLoading) {
      button.disabled = isLoading;
      button.textContent = isLoading ? 'Cargando...' : 'Cargar más';
    },
    hide() {
      element.classList.add('hidden');
    },
    show() {
      element.classList.remove('hidden');
    },
  };
}
