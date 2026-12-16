# rt-debounce-scheduler

Keyed debounce, throttle, and leading/trailing batch-flush scheduler for noisy UI events with an injectable clock. Written in TypeScript for realtime sync, state machines, and presence, it is framework-agnostic and can be exercised entirely offline in tests.

## Problem

Search inputs, scroll handlers, and resize storms need keyed timing control. This scheduler debounces and throttles per key with deterministic manual time.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { DebounceScheduler } from 'rt-debounce-scheduler';

const scheduler = new DebounceScheduler();
scheduler.debounce('search', runSearch, 200);
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Entries are keyed with due times from the injected clock. `runDue(now)` fires matured trailing calls; `flush` runs immediately; `cancel` drops. Leading mode fires instantly and suppresses repeats inside the window.

## Usage

```ts
import { DebounceScheduler } from 'rt-debounce-scheduler';

scheduler.throttle('scroll', onScroll, 100);
```

## License

Apache-2.0. See [LICENSE](LICENSE).
