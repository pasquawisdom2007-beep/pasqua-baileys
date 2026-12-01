import assert from 'node:assert/strict';
import test from 'node:test';
import {
    MEDIA_HKDF_KEY_MAPPING,
    MEDIA_KEYS,
    MEDIA_PATH_MAP,
} from '../lib/Defaults/index.js';

test('chat wallpaper media uses the image upload endpoint and image key family', () => {
    assert.equal(MEDIA_PATH_MAP['chat-wallpaper-image'], '/mms/image');
    assert.equal(MEDIA_HKDF_KEY_MAPPING['chat-wallpaper-image'], 'Image');
    assert.ok(MEDIA_KEYS.includes('chat-wallpaper-image'));
});
