import { AsyncLocalStorage } from 'async_hooks';

// We store a Map of trace keys
export const traceStorage = new AsyncLocalStorage<Map<string, string>>();
