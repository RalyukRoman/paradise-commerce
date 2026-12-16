> **IMPORTANT:** Before doing any task, you MUST read and follow the global project guidelines located at `../AGENTS.md`.

# Mobile App Instructions (`mobile/`)

> **Rule:** The user's direct prompt overrides these instructions. Update this file whenever new libraries, architectural patterns, or implemented features are added to `mobile/`.

## Tech Stack & Core Libraries

- **Package Manager:** `pnpm` (do not use `npm` or `yarn`).
- **Framework:** Expo (React Native) with TypeScript (strict mode).
- **Navigation:** Expo Router (file-based routing in `app/`).
- **Server State & API Client:** TanStack Query (`@tanstack/react-query`) + `openapi-fetch` + `openapi-react-query` with types auto-generated via `openapi-typescript`.
- **UI & Assets:** Handle image loading states, placeholders/fallbacks, and caching for remote media URLs.
- **Notifications:** Expo Push Notifications (when implemented).

## Architecture & Directory Structure

- **Thin Routing (`app/`):** Keep Expo Router screens thin — they should primarily compose components from `src/features/` and handle route parameters.
- **Shared Layer (`src/shared/`):** Place cross-cutting and reusable building blocks here:
  - `src/shared/api/` — Base `openapi-fetch` client, auth/localization middleware, `$api` query client, query persister, and auto-generated `schema.d.ts`.
  - `src/shared/storage/` — Backend-agnostic `KeyValueStorage` interface and active `appStorage` adapter (currently `@react-native-async-storage/async-storage`, swappable for `react-native-mmkv`).
  - `src/shared/components/` — Reusable UI primitives (buttons, inputs, modals, loaders).
  - `src/shared/hooks/` — Global utility hooks (e.g., `useDebounce`, `useNetworkStatus`).
  - `src/shared/utils/` — Formatters (e.g., `UAH` currency formatting, dates) and helpers.
- **Feature Modules (`src/features/<feature-name>/`):** Keep domain-specific logic, feature components, feature hooks, and local state isolated per feature module to avoid merge conflicts. Features may import from `src/shared/`, but should avoid tight cross-imports between different features.

## API Contract & Data Rules

- **Auto-Generated Types:** Do not manually write TypeScript interfaces for backend DTOs. Regenerate `src/shared/api/schema.d.ts` from the backend Swagger/OpenAPI spec whenever API contracts change.
- **Naming Conventions:** Backend JSON uses `camelCase` by default — use generated types directly without manual case mappers.
- **Error Handling:** Parse standard `ProblemDetails` (RFC 7807) error responses from `$api` queries/mutations to display user-friendly validation and domain error messages.
- **Localization & Currency:** Default to Ukrainian (`uk-UA`) and `UAH` (₴). Keep UI strings organized and avoid hardcoding currency symbols inside logic.

## Code Style & Formatting

- **Imports:**
  - Separate multiline imports from other imports with blank lines.
  - Group single-line imports together and align their `from` keywords vertically in a column when adjacent. Separating single-line imports into distinct logical groups with blank lines is allowed when it improves readability.
- **Styles:** When a file grows large, extract its styles into a separate styles file (e.g., `*.styles.ts`) alongside the component/screen.

## Implemented Features Log

> *Instruction for AI:* When you finish implementing a new feature or screen, document its folder path, key hooks/screens, and important client-side rules below.

- **Shared API & Server State (`src/shared/api/`):** Configured `openapi-fetch` (`fetchClient`), `openapi-react-query` (`$api`), TanStack `QueryClient` (`queryClient` with `refetchOnWindowFocus: true`, `subscribeFocusManager` binding `focusManager` to `AppState` in `app/_layout.tsx`, and `PersistQueryClientProvider` with `queryPersister`, `gcTime` / `maxAge` of 24h, `buster: '1.0.0'`), `Accept-Language: uk-UA` and Bearer auth middleware reading `inMemoryAuthToken` synchronously. Token is hydrated once at app startup from `expo-secure-store` (`hydrateAuthToken` in `app/_layout.tsx`) and updated on login/logout via `saveAuthToken` / `clearAuthToken`. Includes RFC 7807 `ProblemDetails` helpers (`getApiErrorMessage`, `isProblemDetails`), placeholder `schema.d.ts`, and `pnpm generate:api` script. Base URL is read from `EXPO_PUBLIC_API_URL` (defaults to `http://10.0.2.2:5000`).
- **Key-Value Storage Abstraction (`src/shared/storage/`):** Defined `KeyValueStorage` interface (`keyValueStorage.ts`), `asyncKeyValueStorage` adapter (`asyncStorage.ts` using `@react-native-async-storage/async-storage`), and `appStorage` export (`index.ts`) consumed by `queryPersister` (`src/shared/api/queryPersister.ts`), allowing future migration to `react-native-mmkv` without touching consumers.
- **Navigation (`app/`):** Configured Expo Router (`expo-router/entry` in `package.json`, `scheme: "mobile"` and `typedRoutes: true` in `app.json`). Root `app/_layout.tsx` hydrates auth token and wraps `<Stack>` with `SafeAreaProvider` and `PersistQueryClientProvider`. Bottom tab group `app/(tabs)/_layout.tsx` defines `index` (Головна), `catalog` (Каталог), `favorites` (Обране), `cart` (Кошик), and `profile` (Профіль), plus `app/+not-found.tsx`.
