import './StatusBar.css';
import { createElement } from '../../utils/createElement.js';

export function createStatusBar() {
  const element = createElement('section', {
    className: 'status-bar container',
    attributes: { 'aria-live': 'polite' },
  });

  return {
    element,
    setMessage(message) {
      element.textContent = message;
    },
  };
}
