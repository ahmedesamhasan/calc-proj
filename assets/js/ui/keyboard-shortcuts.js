export function setupKeyboardShortcuts({ onReset, onToggleTheme, onToggleLanguage }) {
  document.addEventListener('keydown', (event) => {
    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

    if (event.altKey && event.key.toLowerCase() === 't') {
      event.preventDefault();
      onToggleTheme();
      return;
    }

    if (event.altKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      onToggleLanguage();
      return;
    }

    if (event.key === 'Escape' && isTyping) {
      event.preventDefault();
      onReset();
    }
  });
}
