export function createElement(tagName, options = {}) {
  const element = document.createElement(tagName);
  const {
    className,
    textContent,
    attributes = {},
    children = [],
    events = {},
  } = options;

  if (className) element.className = className;
  if (textContent !== undefined) element.textContent = textContent;

  Object.entries(attributes).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      element.setAttribute(key, value);
    }
  });

  Object.entries(events).forEach(([eventName, handler]) => {
    element.addEventListener(eventName, handler);
  });

  children.forEach((child) => {
    if (child) element.append(child);
  });

  return element;
}
