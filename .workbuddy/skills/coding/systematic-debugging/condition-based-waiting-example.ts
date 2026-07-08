// Complete implementation of condition-based waiting utilities
// From: Lace test infrastructure improvements (2025-10-03)
// Context: Fixed 15 flaky tests by replacing arbitrary timeouts

import type { ThreadManager } from '~/threads/thread-manager';
import type { LaceEvent, LaceEventType } from '~/threads/types';

/**
 * Wait for a specific event type to appear in thread
 */
export function waitForEvent(
  threadManager: ThreadManager,
  threadId: string,
  eventType: LaceEventType,
  timeoutMs = 5000
): Promise<LaceEvent> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const check = () => {
      const events = threadManager.getEvents(threadId);
      const event = events.find((e) => e.type === eventType);
      if (event) resolve(event);
      else if (Date.now() - startTime > timeoutMs)
        reject(new Error(`Timeout waiting for ${eventType} after ${timeoutMs}ms`));
      else setTimeout(check, 10);
    };
    check();
  });
}

export function waitForEventCount(
  threadManager: ThreadManager,
  threadId: string,
  eventType: LaceEventType,
  count: number,
  timeoutMs = 5000
): Promise<LaceEvent[]> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const check = () => {
      const events = threadManager.getEvents(threadId);
      const matchingEvents = events.filter((e) => e.type === eventType);
      if (matchingEvents.length >= count) resolve(matchingEvents);
      else if (Date.now() - startTime > timeoutMs)
        reject(new Error(`Timeout waiting for ${count} ${eventType} events (got ${matchingEvents.length})`));
      else setTimeout(check, 10);
    };
    check();
  });
}

export function waitForEventMatch(
  threadManager: ThreadManager,
  threadId: string,
  predicate: (event: LaceEvent) => boolean,
  description: string,
  timeoutMs = 5000
): Promise<LaceEvent> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const check = () => {
      const events = threadManager.getEvents(threadId);
      const event = events.find(predicate);
      if (event) resolve(event);
      else if (Date.now() - startTime > timeoutMs)
        reject(new Error(`Timeout waiting for ${description} after ${timeoutMs}ms`));
      else setTimeout(check, 10);
    };
    check();
  });
}
