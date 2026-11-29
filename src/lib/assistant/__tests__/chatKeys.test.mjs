/**
 * Live chat keys (src/lib/assistant/chatKeys.ts): only the browser that started a Slack
 * thread can read or post in it. If any of these pass a forged key, a stranger could read
 * someone else's conversation with Hassan.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { chatKey, validChatKey } from '../chatKeys.ts';

const SECRET = 'test-only-secret';
const THREAD = '1764400000.123456';

test('the key issued for a thread opens it', () => {
  assert.ok(validChatKey(THREAD, chatKey(THREAD, 'live', SECRET), 'live', SECRET));
});

test('forged, borrowed or malformed keys are refused', () => {
  const key = chatKey(THREAD, 'live', SECRET);
  assert.ok(!validChatKey(THREAD, 'x'.repeat(32), 'live', SECRET), 'made-up key');
  assert.ok(!validChatKey('1764400000.999999', key, 'live', SECRET), 'key from another thread');
  assert.ok(!validChatKey(THREAD, key, 'watch', SECRET), 'live key used on a watch thread');
  assert.ok(!validChatKey(THREAD, chatKey(THREAD, 'live', 'other-secret'), 'live', SECRET), 'key signed with another secret');
  assert.ok(!validChatKey(THREAD, key.slice(0, 31), 'live', SECRET), 'shortened key');
  assert.ok(!validChatKey(THREAD, undefined, 'live', SECRET), 'missing key');
  assert.ok(!validChatKey('not-a-ts', key, 'live', SECRET), 'bad thread id');
});
