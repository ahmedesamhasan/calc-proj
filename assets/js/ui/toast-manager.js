import { translate } from '../i18n.js';

const TOAST_ROOT_ID = 'toast-root';

function getToastRoot() {
  let root = document.getElementById(TOAST_ROOT_ID);

  if (root) {
    return root;
  }

  root = document.createElement('div');
  root.id = TOAST_ROOT_ID;
  root.className = 'toast-root';
  root.setAttribute('aria-live', 'polite');
  root.setAttribute('aria-atomic', 'true');
  document.body.appendChild(root);
  return root;
}

function removeToast(toast) {
  toast.classList.add('is-leaving');
  window.setTimeout(() => toast.remove(), 180);
}

export function showToast(message, tone = 'info') {
  const root = getToastRoot();
  const toast = document.createElement('div');
  const closeButton = document.createElement('button');
  const text = document.createElement('p');

  toast.className = 'toast';
  toast.dataset.tone = tone;

  text.className = 'toast__text';
  text.textContent = message;

  closeButton.type = 'button';
  closeButton.className = 'toast__close';
  closeButton.setAttribute('aria-label', translate('closeToast'));
  closeButton.textContent = '×';
  closeButton.addEventListener('click', () => removeToast(toast));

  toast.append(text, closeButton);
  root.appendChild(toast);

  window.setTimeout(() => removeToast(toast), 2600);
}
