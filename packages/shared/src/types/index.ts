export interface AsyncLocalStorageStore {
  requestId: string;
}

export interface Metrics {
  requestId: string;
  duration: number; // in milliseconds
  timestamp: number;
}
