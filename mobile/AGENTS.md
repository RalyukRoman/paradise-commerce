# Mobile App Instructions (`mobile/`)

> **Rule:** The user's direct prompt overrides these instructions. Update this file whenever new libraries, architectural patterns, or implemented features are added to `mobile/`.

## Tech Stack & Core Libraries

- **Framework:** Expo (React Native) with TypeScript (strict mode).
- **Navigation:** Expo Router (file-based routing in `app/`).
- **Server State & Data Fetching:** TanStack Query (`@tanstack/react-query`) + Axios.
- **UI & Assets:** Handle image loading states, placeholders/fallbacks, and caching for remote media URLs.
- **Notifications:** Expo Push Notifications (when implemented).

## Architecture & Modularity

- **Feature-First Structure:** Keep routing (`app/`) thin. Place domain logic, components, hooks, and types inside isolated feature modules (`src/features/<feature-name>/`) so multiple developers can work concurrently without merge conflicts.
- **API Layer:** Centralize Axios instance configuration (base URL from `EXPO_PUBLIC_API_URL`, auth interceptors, error parsing) in a shared API client module.
- **Type Synchronization:** Mirror backend DTOs in TypeScript using exact `camelCase` field names. Never write manual snake_case/PascalCase mappers.
- **Error Handling:** Parse standard `ProblemDetails` (RFC 7807) responses from the backend to display user-friendly validation and domain error messages.
- **Localization & Currency:** Default to Ukrainian (`uk-UA`) and `UAH` (₴). Keep UI strings organized and avoid hardcoding currency symbols inside logic.

## Implemented Features Log

> *Instruction for AI:* When you finish implementing a new feature or screen, document its folder path, key hooks/screens, and important client-side rules below.

- *(No features documented yet — add entries here as modules are built, e.g., Auth, Catalog, Cart, etc.)*
