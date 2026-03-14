import { readUrlState } from './ui/url-state.js';
import { setupLanguageToggle } from './i18n.js';
import { setupAgeForm } from './ui/form-handler.js';
import { setupKeyboardShortcuts } from './ui/keyboard-shortcuts.js';
import { setupThemeToggle } from './ui/theme-toggle.js';

const sharedState = readUrlState();

const languageControls = setupLanguageToggle({ initialLanguage: sharedState.language });
const themeControls = setupThemeToggle({ initialTheme: sharedState.theme });
const formControls = setupAgeForm({ sharedState });

setupKeyboardShortcuts({
  onReset: () => formControls.resetForm?.(),
  onToggleTheme: () => themeControls.toggleTheme?.(),
  onToggleLanguage: () => languageControls.toggleLanguage?.(),
});
