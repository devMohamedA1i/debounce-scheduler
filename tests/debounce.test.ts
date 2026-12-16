import { describe, expect, it } from 'vitest';
import { DebounceScheduler } from '../src/debounce';

describe('debounce scheduler', () => {
  it('debounces repeated calls to the trailing edge', () => {
    let now = 0;
    const scheduler = new DebounceScheduler(() => now);
    const calls: string[] = [];
    scheduler.debounce('search', () => calls.push('q1'), 100);
    now = 50;
    scheduler.debounce('search', () => calls.push('q2'), 100);
    expect(scheduler.runDue(120)).toEqual([]);
    expect(scheduler.runDue(160)).toEqual(['search']);
    expect(calls).toEqual(['q2']);
  });

  it('supports leading throttle, flush and cancel', () => {
    let now = 0;
    const scheduler = new DebounceScheduler(() => now);
    let count = 0;
    scheduler.throttle('k', () => { count += 1; }, 100);
    expect(count).toBe(1);
    scheduler.throttle('k', () => { count += 10; }, 100);
    expect(count).toBe(1);
    expect(scheduler.flush('k')).toBe(true);
    expect(count).toBe(11);
    scheduler.debounce('x', () => { count += 100; }, 50);
    expect(scheduler.cancel('x')).toBe(true);
    now = 1000;
    expect(scheduler.runDue(now)).toEqual([]);
    expect(count).toBe(11);
  });
});
