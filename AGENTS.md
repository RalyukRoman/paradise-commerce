# Project Overview

This is a monorepo for a monobrand clothing & fashion e-commerce mobile application (Sinsay-like) built for Android and iOS:
- `mobile/` — Cross-platform mobile client built with Expo (React Native, TypeScript, TanStack Query, `openapi-fetch`).
- `api/` — Backend REST API built with C#, ASP.NET Core Web API, Entity Framework Core, and PostgreSQL.

## Living Documentation & Priority Rules

- **Source of Truth Hierarchy:** The user's direct prompt is always the highest source of truth, followed by these `AGENTS.md` instructions.
- **Self-Updating Documentation:** AI agents are encouraged and expected to update `AGENTS.md` files (both root and scoped) whenever architectural decisions change, new technologies/integrations are introduced, or important conventions are established.
- **Tracking Implemented Features:** Do not list planned or hypothetical features in the root `AGENTS.md`. Whenever a feature or module is implemented, document its actual behavior, domain rules, and structure inside the corresponding scoped `mobile/AGENTS.md` or `api/AGENTS.md`.

## Repository Structure & Context Rules

- **Scoped Instructions:** Always read and follow `mobile/AGENTS.md` when working inside `mobile/`, and `api/AGENTS.md` (if present) when working inside `api/`. Keep detailed tech stack specifics, library setups, and implemented feature documentation inside those scoped files.
- **Strict Feature Modularity:** Keep features strictly modularized inside `mobile/` (e.g., separate directories per domain feature) alongside a `shared/` layer to prevent merge conflicts and maintain clean boundaries.
- **Separation of Concerns:** Keep business logic, validation, calculations, and state transitions strictly on the backend (`api/`). The mobile app (`mobile/`) should focus on UI/UX, client state, caching, and API consumption.

## API Contract & Data Synchronization

- **Backend as Contract Owner:** Backend DTOs and Swagger/OpenAPI specifications in `api/` define all data structures. Regenerate OpenAPI TypeScript types in `mobile/` whenever backend DTOs or endpoints change.
- **Naming Conventions:** ASP.NET endpoints serialize JSON in `camelCase` by default — match this in TypeScript types without manual case conversion.
- **Error Handling:** Backend returns standard `ProblemDetails` (RFC 7807) for validation and domain errors. Handle HTTP error codes and validation messages consistently on the mobile client.

## General Standards

- **Localization & Currency:** Default UI language is Ukrainian (`uk-UA`), and default currency is `UAH` (₴). Never hardcode UI strings or currency symbols inside business logic.
- **Commit Messages:** Follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`). If a commit includes multiple or large changes, leave a blank line after the subject header and list the key changes as bullet points (`- ...`).

## Development Workflow

- **Running Backend:** Navigate to `api/` and run `dotnet watch run` (Swagger UI is enabled in Development).
- **Running Mobile:** Navigate to `mobile/` and run `pnpm start` (or `pnpm expo start`).
- **Local Networking:** Never use `localhost` to reach the ASP.NET API from a physical device or Android emulator. Use the machine's LAN IP (`http://192.168.x.x:<port>`) or `10.0.2.2` (Android Emulator) configured via `EXPO_PUBLIC_API_URL` in `mobile/.env`.
