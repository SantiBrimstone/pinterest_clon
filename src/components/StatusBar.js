export function createStatusBar() {
  const element = document.createElement('section');
  element.className = 'status-bar container';
  element.setAttribute('aria-live', 'polite');

  return {
    element,
    setMessage(message) {
      element.textContent = message;
    },
  };
}
