import { describe, expect, it } from 'vitest';
import { buildServiceWorkerSource, CACHE_PREFIX } from '../scripts/sw_template.mjs';

type Handler = (event: Record<string, unknown>) => void;

function run(caches: object, fetcher: unknown = null) {
  const handlers: Record<string, Handler> = {};
  const self = {
    addEventListener: (type: string, fn: Handler) => (handlers[type] = fn),
    clients: { claim: async () => {} },
    location: { origin: 'https://example.test' },
  };
  new Function('self', 'caches', 'fetch', buildServiceWorkerSource({ version: 'new', files: ['a.js'] }))(self, caches, fetcher);
  return handlers;
}

describe('offline worker', () => {
  it('clears its own old files but never a sister app’s', async () => {
    const names = new Set([`${CACHE_PREFIX}old`, `${CACHE_PREFIX}new`, 'the-games-briefly-abc', 'the-kids-quietly-abc']);
    const { activate } = run({ keys: async () => [...names], delete: async (k: string) => names.delete(k) });
    let done: unknown;
    activate({ waitUntil: (p: unknown) => (done = p) });
    await done;
    expect([...names]).toEqual([`${CACHE_PREFIX}new`, 'the-games-briefly-abc', 'the-kids-quietly-abc']);
  });
  it('opens the saved page for any address, and leaves other sites alone', async () => {
    const asked: unknown[] = [];
    const { fetch } = run({ match: async (x: unknown, o: { cacheName: string }) => (asked.push([x, o.cacheName]), 'page') });
    let reply: unknown;
    const respondWith = (p: unknown) => (reply = p);
    fetch({ request: { method: 'GET', mode: 'navigate', url: 'https://example.test/app/?x=1' }, respondWith });
    expect(await reply).toBe('page');
    expect(asked).toEqual([['./', `${CACHE_PREFIX}new`]]);
    reply = undefined;
    fetch({ request: { method: 'GET', mode: 'cors', url: 'https://elsewhere.test/x' }, respondWith });
    expect(reply).toBeUndefined();
  });
});
