import test from 'node:test';
import assert from 'node:assert/strict';

import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const fileContent = readFileSync(new URL('../assets/js/ui/url-state.js', import.meta.url), 'utf8');
const transformed = fileContent
  .replace(/export function /g, 'function ')
  .concat('\nmodule.exports = { buildShareUrl, readUrlState };');

function loadModule(windowObject) {
  const context = {
    module: { exports: {} },
    exports: {},
    window: windowObject,
    URL,
    URLSearchParams,
  };

  vm.runInNewContext(transformed, context);
  return context.module.exports;
}

test('buildShareUrl keeps dob, language, and theme in query string', () => {
  const { buildShareUrl } = loadModule({
    location: { href: 'https://example.com/app/' },
  });

  const result = buildShareUrl({
    year: 2000,
    month: 3,
    day: 4,
    language: 'ar',
    theme: 'dark',
  });

  assert.equal(result, 'https://example.com/app/?dob=2000-03-04&lang=ar&theme=dark');
});

test('readUrlState returns parsed shared date parts', () => {
  const { readUrlState } = loadModule({
    location: { search: '?dob=1998-12-06&lang=en&theme=light' },
  });

  const state = readUrlState();

  assert.equal(
    JSON.stringify(state),
    JSON.stringify({
      hasState: true,
      day: '06',
      month: '12',
      year: '1998',
      language: 'en',
      theme: 'light',
    })
  );
});
