import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { appStorage }                  from '../storage';

export const QUERY_CACHE_STORAGE_KEY = 'REACT_QUERY_OFFLINE_CACHE';
export const QUERY_CACHE_MAX_AGE = 1000 * 60 * 60 * 24; // 24 hours

export const queryPersister = createAsyncStoragePersister({
  storage: appStorage,
  key: QUERY_CACHE_STORAGE_KEY,
  throttleTime: 1000,
});
