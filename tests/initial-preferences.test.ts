import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

let values: Record<string, string[]> = {};
mock.module('next/headers.js', {
  namedExports: {
    cookies: async () => ({
      getAll: (name: string) =>
        (values[name] ?? []).map((value) => ({ name, value })),
    }),
  },
});

async function initialPreferences() {
  const { getInitialPreferences } = await import('../lib/initial-preferences');
  return getInitialPreferences();
}

test('reads language and theme from the request cookies', async () => {
  values = {
    'meeting-summary-language': ['en'],
    'meeting-summary-theme': ['dark'],
  };
  assert.deepEqual(await initialPreferences(), {
    initialLanguage: 'en',
    initialTheme: 'dark',
  });
});

test('defaults to Russian and light for absent or invalid cookies', async () => {
  for (const invalid of [[], ['invalid'], ['EN'], ['']]) {
    values = {
      'meeting-summary-language': invalid,
      'meeting-summary-theme': invalid,
    };
    assert.deepEqual(await initialPreferences(), {
      initialLanguage: 'ru',
      initialTheme: 'light',
    });
  }
});

test('accepts valid cookies after malformed ones with the same name', async () => {
  values = {
    'meeting-summary-language': ['invalid', 'en'],
    'meeting-summary-theme': ['invalid', 'dark'],
  };
  assert.deepEqual(await initialPreferences(), {
    initialLanguage: 'en',
    initialTheme: 'dark',
  });
});
