import * as SecureStore from 'expo-secure-store';
import { setAuthToken } from './client';

const AUTH_TOKEN_STORAGE_KEY = 'auth_access_token';

let hydrationPromise: Promise<string | null> | null = null;

async function isSecureStoreAvailable(): Promise<boolean> {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

/**
 * Reads the auth token from SecureStore once at app startup and caches it in memory.
 */
export function hydrateAuthToken(): Promise<string | null> {
  if (!hydrationPromise) {
    hydrationPromise = (async () => {
      if (!(await isSecureStoreAvailable())) {
        return null;
      }

      try {
        const storedToken = await SecureStore.getItemAsync(AUTH_TOKEN_STORAGE_KEY);
        setAuthToken(storedToken);
        return storedToken;
      } catch {
        setAuthToken(null);
        return null;
      }
    })();
  }

  return hydrationPromise;
}

/**
 * Updates the in-memory auth token and persists it to SecureStore (call on login).
 */
export async function saveAuthToken(token: string): Promise<void> {
  setAuthToken(token);

  if (await isSecureStoreAvailable()) {
    await SecureStore.setItemAsync(AUTH_TOKEN_STORAGE_KEY, token);
  }
}

/**
 * Clears the in-memory auth token and removes it from SecureStore (call on logout).
 */
export async function clearAuthToken(): Promise<void> {
  setAuthToken(null);

  if (await isSecureStoreAvailable()) {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_STORAGE_KEY);
  }
}
