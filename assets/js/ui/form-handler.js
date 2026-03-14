import { calculateAge, createDate, formatAgeSummary, validateBirthDate } from '../utils/date-utils.js';
import { getSavedLanguage, translate } from '../i18n.js';
import { trackEvent } from '../services/tracker.js';
import { addHistoryItem, setupHistoryControls } from './history-manager.js';
import { showToast } from './toast-manager.js';
import { clearUrlState, updateUrlState } from './url-state.js';

function getFieldParts() {
  return {
    day: document.getElementById('day'),
    month: document.getElementById('month'),
    year: document.getElementById('year'),
  };
}

function getResultParts() {
  return {
    years: document.getElementById('years-result'),
    months: document.getElementById('months-result'),
    days: document.getElementById('days-result'),
    summary: document.getElementById('result-summary'),
    grid: document.getElementById('result-grid'),
    emptyState: document.getElementById('result-empty-state'),
    copyButton: document.getElementById('copy-summary-button'),
    shareButton: document.getElementById('share-link-button'),
  };
}

function getStatusParts() {
  return {
    box: document.getElementById('status-box'),
    text: document.getElementById('status-text'),
  };
}

function getErrorElement(fieldName) {
  return document.getElementById(`${fieldName}-error`);
}

function getLabelElement(fieldName) {
  return document.querySelector(`label[for="${fieldName}"]`);
}

function setStatus(statusParts, message, tone = 'idle') {
  statusParts.box.dataset.tone = tone;
  statusParts.text.textContent = message;
}

function clearFieldState(fieldName, input) {
  input.classList.remove('field-input--error');
  input.removeAttribute('aria-invalid');
  getLabelElement(fieldName).classList.remove('field-label--error');
  getErrorElement(fieldName).textContent = '';
}

function applyFieldError(fieldName, input, message) {
  if (!message) {
    clearFieldState(fieldName, input);
    return;
  }

  input.classList.add('field-input--error');
  input.setAttribute('aria-invalid', 'true');
  getLabelElement(fieldName).classList.add('field-label--error');
  getErrorElement(fieldName).textContent = message;
}

function clearAllErrors(fields) {
  Object.entries(fields).forEach(([fieldName, input]) => clearFieldState(fieldName, input));
}

function readFormValues(fields) {
  return {
    dayInput: fields.day.value,
    monthInput: fields.month.value,
    yearInput: fields.year.value,
  };
}

function sanitizeInput(input) {
  input.value = input.value.replace(/\D/g, '');
}

function setActionButtonVisibility(button, isVisible) {
  if (!button) {
    return;
  }

  button.classList.toggle('is-hidden', !isVisible);
}

function setResultActionButtons(resultElements, isVisible) {
  setActionButtonVisibility(resultElements.copyButton, isVisible);
  setActionButtonVisibility(resultElements.shareButton, isVisible);
}

function resetResult(resultElements) {
  resultElements.years.textContent = '--';
  resultElements.months.textContent = '--';
  resultElements.days.textContent = '--';
  resultElements.summary.textContent = translate('resultIdle');
  resultElements.grid.classList.add('is-hidden');
  resultElements.emptyState.classList.remove('is-hidden');
  setResultActionButtons(resultElements, false);
}

function renderResult(resultElements, age) {
  resultElements.years.textContent = age.years;
  resultElements.months.textContent = age.months;
  resultElements.days.textContent = age.days;
  resultElements.summary.textContent = formatAgeSummary(age);
  resultElements.grid.classList.remove('is-hidden');
  resultElements.emptyState.classList.add('is-hidden');
  resultElements.grid.classList.remove('result-grid--pulse');
  void resultElements.grid.offsetWidth;
  resultElements.grid.classList.add('result-grid--pulse');
  setResultActionButtons(resultElements, true);
}

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function fillFormFromBirthDate(fields, birthDate) {
  fields.day.value = String(birthDate.getDate()).padStart(2, '0');
  fields.month.value = String(birthDate.getMonth() + 1).padStart(2, '0');
  fields.year.value = String(birthDate.getFullYear());
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  return false;
}

function buildShareStateFromBirthDate(birthDate) {
  return {
    day: birthDate.getDate(),
    month: birthDate.getMonth() + 1,
    year: birthDate.getFullYear(),
    language: getSavedLanguage(),
    theme: document.documentElement.dataset.theme || 'light',
  };
}

export function setupAgeForm(options = {}) {
  const form = document.getElementById('age-form');
  const resetButton = document.getElementById('reset-button');
  const calculateButton = document.getElementById('calculate-button');

  if (!form || !resetButton || !calculateButton) {
    return {};
  }

  const fields = getFieldParts();
  const resultElements = getResultParts();
  const statusParts = getStatusParts();
  let lastCalculatedBirthDate = null;
  let isBootstrappingSharedState = false;

  const handleReset = () => {
    form.reset();
    clearAllErrors(fields);
    resetResult(resultElements);
    clearUrlState();
    lastCalculatedBirthDate = null;
    setStatus(statusParts, translate('statusReset'), 'idle');
    trackEvent('age_form_reset');
    fields.day.focus();
  };

  const handleBirthDateReuse = (birthDate, source = 'manual') => {
    fillFormFromBirthDate(fields, birthDate);
    clearAllErrors(fields);
    lastCalculatedBirthDate = birthDate;
    updateUrlState(buildShareStateFromBirthDate(birthDate));
    trackEvent('age_history_reused', { source });
    fields.day.focus();
  };

  Object.entries(fields).forEach(([fieldName, input]) => {
    input.addEventListener('input', () => {
      sanitizeInput(input);
      clearFieldState(fieldName, input);
    });
  });

  setupHistoryControls({
    onStatusChange: (message) => setStatus(statusParts, message, 'idle'),
    onReuse: (historyItem) => {
      const birthDate = historyItem.dateParts
        ? createDate(historyItem.dateParts.year, historyItem.dateParts.month, historyItem.dateParts.day)
        : new Date(historyItem.birthDate);
      handleBirthDateReuse(birthDate, 'history');
      showToast(translate('statusHistoryLoaded'), 'success');
    },
  });

  document.addEventListener('languagechange', () => {
    if (lastCalculatedBirthDate) {
      const age = calculateAge(lastCalculatedBirthDate);
      renderResult(resultElements, age);
      setStatus(statusParts, translate('statusSuccess'), 'success');
      updateUrlState(buildShareStateFromBirthDate(lastCalculatedBirthDate));
      return;
    }

    resetResult(resultElements);
    setStatus(statusParts, translate('statusIdle'), 'idle');
  });

  document.addEventListener('themechange', () => {
    if (lastCalculatedBirthDate) {
      updateUrlState(buildShareStateFromBirthDate(lastCalculatedBirthDate));
    }
  });

  if (resultElements.copyButton) {
    resultElements.copyButton.addEventListener('click', async () => {
      const didCopy = await copyText(resultElements.summary.textContent);
      const message = didCopy ? translate('statusCopied') : translate('statusCopiedFallback');
      setStatus(statusParts, message, didCopy ? 'success' : 'error');
      showToast(message, didCopy ? 'success' : 'error');
      trackEvent('age_summary_copied', { success: didCopy });
    });
  }

  if (resultElements.shareButton) {
    resultElements.shareButton.addEventListener('click', async () => {
      if (!lastCalculatedBirthDate) {
        return;
      }

      const shareUrl = updateUrlState(buildShareStateFromBirthDate(lastCalculatedBirthDate));
      const didCopy = await copyText(shareUrl);
      const message = didCopy ? translate('statusShareCopied') : translate('statusCopiedFallback');
      setStatus(statusParts, message, didCopy ? 'success' : 'error');
      showToast(message, didCopy ? 'success' : 'error');
      trackEvent('age_share_link_copied', { success: didCopy });
    });
  }

  async function runCalculation() {
    clearAllErrors(fields);

    const validation = validateBirthDate(readFormValues(fields));

    if (!validation.isValid) {
      Object.entries(fields).forEach(([fieldName, input]) => {
        applyFieldError(fieldName, input, validation.errors[fieldName]);
      });
      setStatus(statusParts, translate('statusError'), 'error');
      trackEvent('age_calculation_failed');
      return;
    }

    calculateButton.disabled = true;
    calculateButton.classList.add('is-loading');
    setStatus(statusParts, translate('statusLoading'), 'loading');

    await wait(isBootstrappingSharedState ? 0 : 350);

    const age = calculateAge(validation.birthDate);
    const currentLanguage = getSavedLanguage();
    const englishSummary = formatAgeSummary(age, 'en');
    const arabicSummary = formatAgeSummary(age, 'ar');

    renderResult(resultElements, age);
    setStatus(statusParts, translate('statusSuccess'), 'success');
    lastCalculatedBirthDate = validation.birthDate;

    updateUrlState(buildShareStateFromBirthDate(validation.birthDate));

    addHistoryItem({
      birthDate: validation.birthDate.toISOString(),
      dateParts: {
        day: validation.birthDate.getDate(),
        month: validation.birthDate.getMonth() + 1,
        year: validation.birthDate.getFullYear(),
      },
      summary: currentLanguage === 'ar' ? arabicSummary : englishSummary,
      summaryByLanguage: {
        en: englishSummary,
        ar: arabicSummary,
      },
      createdAt: new Date().toISOString(),
    });

    calculateButton.disabled = false;
    calculateButton.classList.remove('is-loading');

    trackEvent('age_calculated', {
      years: age.years,
      months: age.months,
      days: age.days,
      source: isBootstrappingSharedState ? 'shared-link' : 'manual',
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    await runCalculation();
  });

  resetButton.addEventListener('click', handleReset);

  resetResult(resultElements);
  setStatus(statusParts, translate('statusIdle'), 'idle');

  if (options.sharedState?.hasState) {
    fields.day.value = options.sharedState.day;
    fields.month.value = options.sharedState.month;
    fields.year.value = options.sharedState.year;
    isBootstrappingSharedState = true;
    runCalculation().finally(() => {
      isBootstrappingSharedState = false;
      setStatus(statusParts, translate('statusAutoLoaded'), 'success');
      showToast(translate('statusAutoLoaded'), 'success');
    });
  }

  return {
    resetForm: handleReset,
    focusFirstField: () => fields.day.focus(),
  };
}
