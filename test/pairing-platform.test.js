import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CONNECTION_CONFIG } from '../lib/Defaults/index.js';
import { Browsers } from '../lib/Utils/browser-utils.js';
import { getPairingCodePlatform } from '../lib/Utils/companion-reg-client-utils.js';

test('the default browser identity follows the host platform', () => {
  assert.deepEqual(DEFAULT_CONNECTION_CONFIG.browser, Browsers.appropriate('Chrome'));
});

test('Windows Chrome uses canonical pairing metadata', () => {
  assert.deepEqual(getPairingCodePlatform(Browsers.windows('Chrome')), {
    id: '1',
    display: 'Chrome (Windows)'
  });
});

test('custom browser labels fall back to canonical Chrome on Windows', () => {
  assert.deepEqual(getPairingCodePlatform(['PASQUA MD', 'Chrome', '20.0.04']), {
    id: '1',
    display: 'Chrome (Mac OS)'
  });
});

test('supported browser names retain their canonical IDs', () => {
  assert.deepEqual(getPairingCodePlatform(Browsers.windows('Edge')), {
    id: '6',
    display: 'Edge (Windows)'
  });
});
