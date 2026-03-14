import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAge,
  createDate,
  formatAgeSummary,
  getDaysInMonth,
  validateBirthDate,
} from '../assets/js/utils/date-utils.js';

test('getDaysInMonth returns 29 for leap-year February', () => {
  assert.equal(getDaysInMonth(2, 2024), 29);
});

test('validateBirthDate rejects impossible dates', () => {
  const result = validateBirthDate(
    {
      dayInput: '31',
      monthInput: '2',
      yearInput: '2024',
    },
    {
      today: createDate(2026, 3, 14),
    }
  );

  assert.equal(result.isValid, false);
  assert.equal(result.errors.day, 'This day does not exist in the selected month.');
});

test('validateBirthDate rejects future dates', () => {
  const result = validateBirthDate(
    {
      dayInput: '15',
      monthInput: '3',
      yearInput: '2026',
    },
    {
      today: createDate(2026, 3, 14),
    }
  );

  assert.equal(result.isValid, false);
  assert.equal(result.errors.year, 'Birth date cannot be in the future.');
});

test('calculateAge returns expected years, months, and days', () => {
  const age = calculateAge(createDate(2000, 3, 14), createDate(2026, 3, 14));

  assert.deepEqual(age, {
    years: 26,
    months: 0,
    days: 0,
  });
});

test('formatAgeSummary returns a readable summary', () => {
  assert.equal(
    formatAgeSummary({ years: 1, months: 2, days: 1 }),
    'Exact age: 1 year, 2 months, and 1 day.'
  );
});
