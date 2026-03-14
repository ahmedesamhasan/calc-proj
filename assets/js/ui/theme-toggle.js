import { getSavedLanguage, translate } from '../i18n.js';

const THEME_STORAGE_KEY = 'age-calculator-theme';

function getPreferredTheme(urlTheme) {
  if (urlTheme === 'light' || urlTheme === 'dark') {
    return urlTheme;
  }

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeButton(button, theme) {
  const isDark = theme === 'dark';
  const icon = button.querySelector('.theme-toggle__icon');
  const text = button.querySelector('.theme-toggle__text');
  const language = getSavedLanguage();

  button.setAttribute('aria-pressed', String(isDark));
  icon.textContent = isDark ? '☀️' : '🌙';
  text.textContent = isDark ? translate('themeLight', {}, language) : translate('themeDark', {}, language);
}

function applyTheme(root, button, theme) {
  root.dataset.theme = theme;
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  updateThemeButton(button, theme);
}

export function syncThemeButtonLabel() {
  const toggleButton = document.getElementById('theme-toggle');
  if (!toggleButton) {
    return;
  }

  updateThemeButton(toggleButton, document.documentElement.dataset.theme || 'light');
}

export function setupThemeToggle(options = {}) {
  const toggleButton = document.getElementById('theme-toggle');

  if (!toggleButton) {
    return {};
  }

  const root = document.documentElement;
  const initialTheme = getPreferredTheme(options.initialTheme);

  root.dataset.theme = initialTheme;
  updateThemeButton(toggleButton, initialTheme);

  const toggleTheme = () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(root, toggleButton, nextTheme);
  };

  toggleButton.addEventListener('click', toggleTheme);

  document.addEventListener('languagechange', () => {
    updateThemeButton(toggleButton, root.dataset.theme || 'light');
  });

  return {
    toggleTheme,
  };
}
