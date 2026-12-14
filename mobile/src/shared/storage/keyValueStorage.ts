/**
 * Backend-agnostic key-value storage contract.
 * Supports both async and sync implementations.
 */
export interface KeyValueStorage {
  getItem:    (key: string)                => Promise<string | null> | string | null;
  setItem:    (key: string, value: string) => Promise<void> | void;
  removeItem: (key: string)                => Promise<void> | void;
}
