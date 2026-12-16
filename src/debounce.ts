type ScheduledFn = () => void;

interface DebounceEntry {
  fn: ScheduledFn;
  dueAt: number;
  waitMs: number;
  leading: boolean;
  trailing: boolean;
  lastRun: number | null;
}

export class DebounceScheduler {
  private entries = new Map<string, DebounceEntry>();

  constructor(private clock: () => number = () => Date.now()) {}

  debounce(key: string, fn: ScheduledFn, waitMs: number, opts: { leading?: boolean; trailing?: boolean } = {}): void {
    const now = this.clock();
    const existing = this.entries.get(key);
    if (opts.leading && (!existing || now - (existing.lastRun ?? -Infinity) >= waitMs)) {
      fn();
      this.entries.set(key, {
        fn, dueAt: now + waitMs, waitMs, leading: true,
        trailing: opts.trailing ?? false, lastRun: now,
      });
      return;
    }
    this.entries.set(key, {
      fn,
      dueAt: now + waitMs,
      waitMs,
      leading: opts.leading ?? false,
      trailing: opts.trailing ?? true,
      lastRun: existing?.lastRun ?? null,
    });
  }

  throttle(key: string, fn: ScheduledFn, waitMs: number): void {
    this.debounce(key, fn, waitMs, { leading: true, trailing: true });
  }

  runDue(now = this.clock()): string[] {
    const fired: string[] = [];
    for (const [key, entry] of [...this.entries.entries()]) {
      if (now >= entry.dueAt) {
        this.entries.delete(key);
        if (entry.trailing || !entry.leading) {
          entry.fn();
          fired.push(key);
        }
      }
    }
    return fired;
  }

  flush(key: string): boolean {
    const entry = this.entries.get(key);
    if (!entry) return false;
    this.entries.delete(key);
    entry.fn();
    return true;
  }

  cancel(key: string): boolean {
    return this.entries.delete(key);
  }

  pending(): string[] {
    return [...this.entries.keys()];
  }
}
