import { formatBirthDate, getSavedLanguage, translate } from '../i18n.js';
import { createDate } from '../utils/date-utils.js';

const HISTORY_STORAGE_KEY = 'age-calculator-history';
const MAX_HISTORY_ITEMS = 5;

function readHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

function saveHistory(historyItems) {
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(historyItems));
}

function createHistoryText(item, language) {
  const sourceDate = item.dateParts
    ? createDate(item.dateParts.year, item.dateParts.month, item.dateParts.day)
    : new Date(item.birthDate);
  const birthDate = formatBirthDate(sourceDate, language);
  return translate('historyItemDate', { date: birthDate }, language);
}

function createActionButton(label, className, action, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.dataset.action = action;
  button.dataset.index = String(index);
  button.textContent = label;
  return button;
}

export function addHistoryItem(historyEntry) {
  const currentHistory = readHistory();
  const uniqueHistory = currentHistory.filter((item) => item.birthDate !== historyEntry.birthDate);
  const updatedHistory = [historyEntry, ...uniqueHistory].slice(0, MAX_HISTORY_ITEMS);
  saveHistory(updatedHistory);
  renderHistory();
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_STORAGE_KEY);
  renderHistory();
}

export function deleteHistoryItem(index) {
  const currentHistory = readHistory();
  const updatedHistory = currentHistory.filter((_, itemIndex) => itemIndex !== index);
  saveHistory(updatedHistory);
  renderHistory();
}

export function getHistoryItem(index) {
  return readHistory()[index] || null;
}

export function renderHistory() {
  const historyList = document.getElementById('history-list');
  const historyEmpty = document.getElementById('history-empty');

  if (!historyList || !historyEmpty) {
    return;
  }

  const language = getSavedLanguage();
  const historyItems = readHistory();

  historyList.innerHTML = '';

  if (historyItems.length === 0) {
    historyEmpty.classList.remove('is-hidden');
    return;
  }

  historyEmpty.classList.add('is-hidden');

  historyItems.forEach((item, index) => {
    const listItem = document.createElement('li');
    listItem.className = 'history-list__item';

    const content = document.createElement('div');
    content.className = 'history-list__content';

    const title = document.createElement('p');
    title.className = 'history-list__title';
    title.textContent = createHistoryText(item, language);

    const summary = document.createElement('p');
    summary.className = 'history-list__summary';
    summary.textContent = item.summaryByLanguage?.[language] || item.summaryByLanguage?.en || item.summary;

    content.append(title, summary);

    const actions = document.createElement('div');
    actions.className = 'history-list__actions';
    actions.append(
      createActionButton(translate('useHistory', {}, language), 'history-action', 'reuse', index),
      createActionButton(translate('deleteHistory', {}, language), 'history-action history-action--danger', 'delete', index)
    );

    listItem.append(content, actions);
    historyList.appendChild(listItem);
  });
}

export function setupHistoryControls({ onStatusChange, onReuse }) {
  const clearHistoryButton = document.getElementById('clear-history-button');
  const historyList = document.getElementById('history-list');

  if (!clearHistoryButton || !historyList) {
    return;
  }

  clearHistoryButton.addEventListener('click', () => {
    clearHistory();
    onStatusChange(translate('clearHistoryLabel'));
  });

  historyList.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');

    if (!actionButton) {
      return;
    }

    const index = Number(actionButton.dataset.index);

    if (actionButton.dataset.action === 'delete') {
      deleteHistoryItem(index);
      onStatusChange(translate('statusHistoryDeleted'));
      return;
    }

    if (actionButton.dataset.action === 'reuse') {
      const item = getHistoryItem(index);

      if (item) {
        onReuse(item);
        onStatusChange(translate('statusHistoryLoaded'));
      }
    }
  });

  document.addEventListener('languagechange', () => {
    renderHistory();
  });

  renderHistory();
}
