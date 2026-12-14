import { asyncKeyValueStorage } from './asyncStorage';
import type { KeyValueStorage } from './keyValueStorage';

export type { KeyValueStorage } from './keyValueStorage';

/**
 * Active key-value storage implementation for the app.
 */
export const appStorage: KeyValueStorage = asyncKeyValueStorage;
