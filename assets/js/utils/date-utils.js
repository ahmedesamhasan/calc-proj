import { formatUnit, getSavedLanguage, translate } from '../i18n.js';

export function getToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export function getDaysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}

export function createDate(year, month, day) {
  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function calculateAge(birthDate, currentDate = getToday()) {
  let years = currentDate.getFullYear() - birthDate.getFullYear();
  let months = currentDate.getMonth() - birthDate.getMonth();
  let days = currentDate.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;

    const previousMonth = currentDate.getMonth() === 0 ? 12 : currentDate.getMonth();
    const previousMonthYear =
      currentDate.getMonth() === 0 ? currentDate.getFullYear() - 1 : currentDate.getFullYear();

    days += getDaysInMonth(previousMonth, previousMonthYear);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

export function validateBirthDate(parts, limits = {}) {
  const today = limits.today || getToday();
  const minimumYear = limits.minimumYear || 1900;
  const language = limits.language || getSavedLanguage();
  const errors = { day: '', month: '', year: '' };

  const hasDay = String(parts.dayInput || '').trim() !== '';
  const hasMonth = String(parts.monthInput || '').trim() !== '';
  const hasYear = String(parts.yearInput || '').trim() !== '';

  if (!hasDay) {
    errors.day = translate('dayRequired', {}, language);
  }

  if (!hasMonth) {
    errors.month = translate('monthRequired', {}, language);
  }

  if (!hasYear) {
    errors.year = translate('yearRequired', {}, language);
  }

  if (errors.day || errors.month || errors.year) {
    return { isValid: false, errors };
  }

  const day = Number(parts.dayInput);
  const month = Number(parts.monthInput);
  const year = Number(parts.yearInput);

  if (day < 1 || day > 31) {
    errors.day = translate('dayRange', {}, language);
  }

  if (month < 1 || month > 12) {
    errors.month = translate('monthRange', {}, language);
  }

  if (String(year).length !== 4 || year < minimumYear || year > today.getFullYear()) {
    errors.year = translate(
      'invalidYear',
      {
        minimumYear,
        currentYear: today.getFullYear(),
      },
      language
    );
  }

  if (errors.day || errors.month || errors.year) {
    return { isValid: false, errors };
  }

  const maxDay = getDaysInMonth(month, year);

  if (day > maxDay) {
    errors.day = translate('impossibleDay', {}, language);
    return { isValid: false, errors };
  }

  const birthDate = createDate(year, month, day);

  if (birthDate > today) {
    errors.year = translate('futureDate', {}, language);
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors,
    birthDate,
  };
}

export function formatAgeSummary(age, language = getSavedLanguage()) {
  return translate(
    'exactAge',
    {
      years: formatUnit(age.years, 'year', language),
      months: formatUnit(age.months, 'month', language),
      days: formatUnit(age.days, 'day', language),
    },
    language
  );
}
