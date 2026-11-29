import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AuditRateLimitConfigurationError,
  claimQuoteSubmission,
  enforceAuditLeadRateLimit,
  enforceAuditRateLimit,
  enforceLiveChatRateLimit,
  enforceQuoteRateLimit,
  FORM_GLOBAL_HOURLY_LIMIT,
  hashedAuditClientIdentifier,
  releaseQuoteSubmission,
  resetAuditRateLimitMemoryForTests,
} from '../auditRateLimit.ts';

const redisVariables = [
  'AUDIT_RATE_LIMIT_REDIS_REST_URL',
  'AUDIT_RATE_LIMIT_REDIS_REST_TOKEN',
  'KV_REST_API_URL',
  'KV_REST_API_TOKEN',
  'UPSTASH_REDIS_REST_URL',
  'UPSTASH_REDIS_REST_TOKEN',
];

function preserveEnvironment(names) {
  const before = new Map(names.map((name) => [name, process.env[name]]));
  return () => {
    for (const [name, value] of before) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  };
}

// Production with no Redis DEGRADES to the in-memory limiter rather than throwing.
// This assertion was inverted on 2026-09-08 for a reason recorded in auditRateLimit.ts:
// the throwing version returned 503 on both lead-capture paths for the entire period it
// shipped, because Redis was never configured. The property worth testing is that the
// endpoint still limits, not that it refuses to serve.
test('production degrades to the in-memory limiter instead of refusing to serve', async () => {
  const names = ['NODE_ENV', 'AUDIT_RATE_LIMIT_MODE', ...redisVariables];
  const restore = preserveEnvironment(names);

  try {
    // reset before switching: the helper refuses to run in production by design
    resetAuditRateLimitMemoryForTests();
    process.env.NODE_ENV = 'production';
    delete process.env.AUDIT_RATE_LIMIT_MODE;
    redisVariables.forEach((name) => delete process.env[name]);

    const result = await enforceAuditRateLimit(
      { headers: { get: () => null } },
      new URL('https://example.com/'),
    );
    assert.equal(result.allowed, true, 'a configured-but-undurable limiter still serves');
  } finally {
    process.env.NODE_ENV = 'development';
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

test('production accepts an explicit in-memory limiter', async () => {
  const names = ['NODE_ENV', 'AUDIT_RATE_LIMIT_MODE', ...redisVariables];
  const restore = preserveEnvironment(names);

  try {
    resetAuditRateLimitMemoryForTests();
    process.env.NODE_ENV = 'production';
    process.env.AUDIT_RATE_LIMIT_MODE = 'memory';
    redisVariables.forEach((name) => delete process.env[name]);

    const result = await enforceAuditRateLimit(
      { headers: { get: () => null } },
      new URL('https://example.com/'),
    );
    assert.equal(result.allowed, true, 'AUDIT_RATE_LIMIT_MODE=memory is a supported production choice');
  } finally {
    process.env.NODE_ENV = 'development';
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

test('lead limits hash client identifiers and enforce client and global budgets', async () => {
  const names = ['NODE_ENV', 'AUDIT_RATE_LIMIT_MODE', 'AUDIT_RATE_LIMIT_SECRET'];
  const restore = preserveEnvironment(names);

  try {
    process.env.NODE_ENV = 'development';
    process.env.AUDIT_RATE_LIMIT_MODE = 'memory';
    process.env.AUDIT_RATE_LIMIT_SECRET = 'test-audit-secret-that-is-long-enough';
    resetAuditRateLimitMemoryForTests();

    const clientRequest = {
      headers: new Headers({ 'x-forwarded-for': '198.51.100.10' }),
    };
    const digest = hashedAuditClientIdentifier(clientRequest);
    assert.match(digest, /^[a-f0-9]{32}$/);
    assert.equal(digest.includes('198.51.100.10'), false);

    for (let index = 0; index < 5; index += 1) {
      assert.equal((await enforceAuditLeadRateLimit(clientRequest)).allowed, true);
    }
    const clientBlocked = await enforceAuditLeadRateLimit(clientRequest);
    assert.equal(clientBlocked.allowed, false);
    assert.equal(clientBlocked.blockedBy, 'client');

    // Derived from the module constant on purpose. This loop hardcoded 100 while the
    // budget was 50, so it asserted nothing except that the number had not changed.
    resetAuditRateLimitMemoryForTests();
    for (let index = 0; index < FORM_GLOBAL_HOURLY_LIMIT; index += 1) {
      const octet = index + 1;
      const uniqueRequest = {
        headers: new Headers({
          'x-forwarded-for': `198.51.${Math.floor(octet / 254)}.${(octet % 254) + 1}`,
        }),
      };
      assert.equal(
        (await enforceAuditLeadRateLimit(uniqueRequest)).allowed,
        true,
        `client ${octet} of ${FORM_GLOBAL_HOURLY_LIMIT} should be inside the global budget`,
      );
    }
    const globalBlocked = await enforceAuditLeadRateLimit({
      headers: new Headers({ 'x-forwarded-for': '203.0.113.250' }),
    });
    assert.equal(globalBlocked.allowed, false);
    assert.equal(globalBlocked.blockedBy, 'global');
  } finally {
    process.env.NODE_ENV = 'development';
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

test('production trusts only the Vercel-managed forwarding header on Vercel', () => {
  const names = ['NODE_ENV', 'VERCEL', 'AUDIT_RATE_LIMIT_SECRET'];
  const restore = preserveEnvironment(names);

  try {
    process.env.NODE_ENV = 'production';
    process.env.AUDIT_RATE_LIMIT_SECRET = 'test-audit-secret-that-is-long-enough';
    delete process.env.VERCEL;

    const firstSpoof = hashedAuditClientIdentifier({
      headers: new Headers({ 'x-forwarded-for': '198.51.100.40' }),
    });
    const secondSpoof = hashedAuditClientIdentifier({
      headers: new Headers({ 'x-forwarded-for': '198.51.100.41' }),
    });
    assert.equal(firstSpoof, secondSpoof, 'untrusted production headers share the unknown bucket');

    process.env.VERCEL = '1';
    const firstVercelClient = hashedAuditClientIdentifier({
      headers: new Headers({
        'x-vercel-forwarded-for': '198.51.100.50',
        'x-forwarded-for': '203.0.113.50',
      }),
    });
    const secondVercelClient = hashedAuditClientIdentifier({
      headers: new Headers({
        'x-vercel-forwarded-for': '198.51.100.51',
        'x-forwarded-for': '203.0.113.50',
      }),
    });
    assert.notEqual(firstVercelClient, secondVercelClient);
  } finally {
    restore();
  }
});

test('quote limits stay available in production and enforce the development client budget', async () => {
  const names = [
    'NODE_ENV',
    'AUDIT_RATE_LIMIT_MODE',
    'AUDIT_RATE_LIMIT_SECRET',
    ...redisVariables,
  ];
  const restore = preserveEnvironment(names);
  try {
    resetAuditRateLimitMemoryForTests();
    process.env.NODE_ENV = 'production';
    delete process.env.AUDIT_RATE_LIMIT_MODE;
    delete process.env.AUDIT_RATE_LIMIT_SECRET;
    redisVariables.forEach((name) => delete process.env[name]);
    const request = { headers: new Headers({ 'x-forwarded-for': '198.51.100.20' }) };
    const degraded = await enforceQuoteRateLimit(request);
    assert.equal(degraded.allowed, true, 'quote capture stays available without Redis');

    process.env.NODE_ENV = 'development';
    process.env.AUDIT_RATE_LIMIT_MODE = 'memory';
    process.env.AUDIT_RATE_LIMIT_SECRET = 'test-audit-secret-that-is-long-enough';
    resetAuditRateLimitMemoryForTests();
    for (let index = 0; index < 5; index += 1) {
      assert.equal((await enforceQuoteRateLimit(request)).allowed, true);
    }
    assert.equal((await enforceQuoteRateLimit(request)).allowed, false);
  } finally {
    process.env.NODE_ENV = 'development';
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

test('quote idempotency claims suppress duplicates without storing raw identifiers', async () => {
  const names = ['NODE_ENV', 'AUDIT_RATE_LIMIT_MODE', 'AUDIT_RATE_LIMIT_SECRET'];
  const restore = preserveEnvironment(names);
  try {
    process.env.NODE_ENV = 'development';
    process.env.AUDIT_RATE_LIMIT_MODE = 'memory';
    process.env.AUDIT_RATE_LIMIT_SECRET = 'test-audit-secret-that-is-long-enough';
    resetAuditRateLimitMemoryForTests();

    const request = { headers: new Headers({ 'x-forwarded-for': '198.51.100.30' }) };
    const fingerprint = 'a'.repeat(64);
    const first = await claimQuoteSubmission(request, fingerprint);
    const duplicate = await claimQuoteSubmission(request, fingerprint);
    assert.equal(first.acquired, true);
    assert.equal(duplicate.acquired, false);
    assert.equal(first.key.includes('198.51.100.30'), false);
    assert.equal(first.key.includes(fingerprint), false);

    await releaseQuoteSubmission(first);
    assert.equal((await claimQuoteSubmission(request, fingerprint)).acquired, true);
  } finally {
    process.env.NODE_ENV = 'development';
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

// 14 Nov 2026: the live chat's Slack-posting limits moved here from a per-instance Map in
// the route. Each action keeps its own allowance, per visitor, and a Redis problem must
// never switch the chat off.
test('live chat limits count each action and each visitor separately', async () => {
  const names = ['NODE_ENV', 'AUDIT_RATE_LIMIT_MODE', 'AUDIT_RATE_LIMIT_SECRET'];
  const restore = preserveEnvironment(names);
  try {
    process.env.NODE_ENV = 'development';
    process.env.AUDIT_RATE_LIMIT_MODE = 'memory';
    process.env.AUDIT_RATE_LIMIT_SECRET = 'test-audit-secret-that-is-long-enough';
    resetAuditRateLimitMemoryForTests();
    const visitor = { headers: new Headers({ 'x-forwarded-for': '198.51.100.20' }) };
    const other = { headers: new Headers({ 'x-forwarded-for': '198.51.100.21' }) };

    for (let i = 0; i < 3; i += 1) assert.equal((await enforceLiveChatRateLimit(visitor, 'start')).allowed, true);
    const blocked = await enforceLiveChatRateLimit(visitor, 'start');
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.blockedBy, 'client');
    assert.ok(blocked.retryAfterSeconds > 0);

    assert.equal((await enforceLiveChatRateLimit(visitor, 'message')).allowed, true, 'messages have their own allowance');
    assert.equal((await enforceLiveChatRateLimit(other, 'start')).allowed, true, 'another visitor is not affected');
  } finally {
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

test('live chat limits fall back to memory when Redis is misconfigured', async () => {
  const names = ['NODE_ENV', 'AUDIT_RATE_LIMIT_MODE', 'AUDIT_RATE_LIMIT_SECRET', ...redisVariables];
  const restore = preserveEnvironment(names);
  const originalError = console.error;
  console.error = () => {};
  try {
    process.env.NODE_ENV = 'development';
    delete process.env.AUDIT_RATE_LIMIT_MODE;
    for (const name of redisVariables) delete process.env[name];
    process.env.UPSTASH_REDIS_REST_URL = 'https://example.upstash.io';
    resetAuditRateLimitMemoryForTests();
    const visitor = { headers: new Headers({ 'x-forwarded-for': '198.51.100.30' }) };
    const result = await enforceLiveChatRateLimit(visitor, 'watch-start');
    assert.equal(result.allowed, true);
    assert.equal(result.backend, 'memory');
  } finally {
    console.error = originalError;
    resetAuditRateLimitMemoryForTests();
    restore();
  }
});

test('in Redis mode without AUDIT_RATE_LIMIT_SECRET, keys come from the Redis token so every instance agrees', async () => {
  const restore = preserveEnvironment(['NODE_ENV', 'AUDIT_RATE_LIMIT_SECRET', ...redisVariables]);
  try {
    for (const name of redisVariables) delete process.env[name];
    delete process.env.AUDIT_RATE_LIMIT_SECRET;
    process.env.NODE_ENV = 'production';
    process.env.KV_REST_API_URL = 'https://example-db.upstash.io';
    process.env.KV_REST_API_TOKEN = 'redis-token-for-tests';
    const { createHmac } = await import('node:crypto');
    const request = { headers: new Headers() };
    // An ephemeral per-process secret would differ from this; the Redis token does not.
    const expected = createHmac('sha256', 'redis-token-for-tests').update('unknown').digest('hex').slice(0, 32);
    assert.equal(hashedAuditClientIdentifier(request), expected);
  } finally {
    restore();
  }
});
