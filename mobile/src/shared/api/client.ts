import createFetchClient, { type Middleware } from 'openapi-fetch';
import createClient                           from 'openapi-react-query';
import type { paths }                         from './schema';

const DEFAULT_API_URL = 'http://10.0.2.2:5000';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '') || DEFAULT_API_URL;

let inMemoryAuthToken: string | null = null;

/**
 * Returns the current in-memory bearer token.
 */
export function getAuthToken(): string | null {
  return inMemoryAuthToken;
}

/**
 * Sets an in-memory bearer token for authenticated API requests.
 */
export function setAuthToken(token: string | null): void {
  inMemoryAuthToken = token;
}

const localizationMiddleware: Middleware = {
  async onRequest({ request }) {
    if (!request.headers.has('Accept-Language')) {
      request.headers.set('Accept-Language', 'uk-UA');
    }

    return request;
  },
};

const authMiddleware: Middleware = {
  async onRequest({ request }) {
    if (inMemoryAuthToken && !request.headers.has('Authorization')) {
      request.headers.set('Authorization', `Bearer ${inMemoryAuthToken}`);
    }

    return request;
  },
};

export const fetchClient = createFetchClient<paths>({
  baseUrl: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
});

fetchClient.use(localizationMiddleware);
fetchClient.use(authMiddleware);

export const $api = createClient(fetchClient);
