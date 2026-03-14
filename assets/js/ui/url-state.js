function pad(value) {
  return String(value).padStart(2, '0');
}

export function buildShareUrl({ year, month, day, language, theme }) {
  const url = new URL(window.location.href);
  url.searchParams.set('dob', `${year}-${pad(month)}-${pad(day)}`);

  if (language) {
    url.searchParams.set('lang', language);
  }

  if (theme) {
    url.searchParams.set('theme', theme);
  }

  return url.toString();
}

export function updateUrlState({ year, month, day, language, theme }) {
  const nextUrl = buildShareUrl({ year, month, day, language, theme });
  window.history.replaceState({}, '', nextUrl);
  return nextUrl;
}

export function clearUrlState() {
  const url = new URL(window.location.href);
  url.search = '';
  window.history.replaceState({}, '', url.toString());
}

export function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const dob = params.get('dob');
  const language = params.get('lang');
  const theme = params.get('theme');

  if (!dob) {
    return {
      hasState: false,
      language,
      theme,
    };
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);

  if (!match) {
    return {
      hasState: false,
      language,
      theme,
    };
  }

  return {
    hasState: true,
    day: match[3],
    month: match[2],
    year: match[1],
    language,
    theme,
  };
}
