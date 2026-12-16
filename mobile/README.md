# PARADISE — Mobile Client (`mobile/`)

Кросплатформний мобільний застосунок (Android та iOS) для бренду вуличного одягу **PARADISE**, побудований на **Expo (React Native)** та **TypeScript**.

---

## Технології

- **Пакетний менеджер:** `pnpm` *(використовуйте саме `pnpm`, не `npm` чи `yarn`)*
- **Фреймворк:** Expo (`~58.1.3`), React Native (`0.88.2`), React (`19.3.0`), TypeScript (`~6.0.3`, strict mode)
- **Навігація:** Expo Router (`~58.1.0`, file-based routing, `typedRoutes: true`)
- **Серверний стан та API:** TanStack Query (`@tanstack/react-query` `^5.108.7`) із персистенцією кешу (`@tanstack/react-query-persist-client`, `@tanstack/query-async-storage-persister`), `openapi-fetch` (`^0.17.0`), `openapi-react-query` (`^0.5.4`)
- **Генерація типів:** `openapi-typescript` (`^7.13.0`) на основі OpenAPI-схеми бекенду
- **Локальне сховище:** `expo-secure-store` (токени авторизації), `@react-native-async-storage/async-storage` (персистентний кеш запитів через абстракцію `KeyValueStorage`)

---

## Архітектура та структура

```text
mobile/
├── app/                              # Тонкі маршрути Expo Router
│   ├── _layout.tsx                   # Кореневий Stack, гідратація токена, PersistQueryClientProvider
│   ├── +not-found.tsx                # Екран 404
│   └── (tabs)/                       # Нижня навігація
│       ├── _layout.tsx
│       ├── index.tsx                 # Головна
│       ├── catalog.tsx               # Каталог
│       ├── favorites.tsx             # Обране
│       ├── cart.tsx                  # Кошик
│       └── profile.tsx               # Профіль
├── src/
│   ├── features/                     # Ізольовані продуктові модулі
│   └── shared/                       # Спільний шар
│       ├── api/                      # fetchClient, $api, queryClient, queryPersister, ProblemDetails, schema.d.ts
│       ├── storage/                  # Інтерфейс KeyValueStorage та реалізація appStorage (AsyncStorage)
│       ├── components/               # Базові UI-компоненти
│       ├── hooks/                    # Загальні хуки
│       └── utils/                    # Утиліти та форматери (uk-UA, UAH)
├── assets/                           # Зображення, іконки, шрифти
├── app.json                          # Конфігурація Expo (scheme: "mobile")
├── .env.example                      # Приклад змінних оточення
└── package.json                      # Скрипти та залежності
```

---

## Налаштування та запуск

### Передумови
- [Node.js](https://nodejs.org/) (LTS)
- [`pnpm`](https://pnpm.io/)
- Запущений бекенд із папки `api/` (для запитів до API)
- Android Emulator (Android Studio), iOS Simulator (Xcode) або **Expo Go** на смартфоні

### 1. Встановлення залежностей

```bash
cd mobile
pnpm install
```

### 2. Налаштування змінних оточення

Створіть файл `.env` у директорії `mobile/` (можна скопіювати `.env.example`):

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:5095
```

Яку адресу вказати залежно від середовища запуску:
- **Android Emulator:** `http://10.0.2.2:5095` *(у `.env.example` порт `5000` вказаний як приклад; за замовчуванням `api/` запускається на `5095`)*
- **Фізичний пристрій або iOS Simulator у локальній мережі:** `http://<ВАШ_LAN_IP>:5095`

> **Важливо:** Не використовуйте `localhost` для підключення до API з фізичного пристрою чи Android-емулятора.

### 3. Запуск застосунку

```bash
pnpm start       # Запуск Expo Dev Server
pnpm android     # Запуск на Android
pnpm ios         # Запуск на iOS
pnpm web         # Запуск у браузері
```

---

## Синхронізація API-контракту

TypeScript-типи API не пишуться вручну — вони генеруються з OpenAPI-специфікації бекенду (`src/shared/api/schema.d.ts`).

Після змін у DTO або ендпоінтах бекенду:
1. Запустіть `api/` (щоб був доступний `http://localhost:5095/openapi/v1.json`).
2. Виконайте в `mobile/`:

```bash
pnpm generate:api
```

---

## Особливості клієнтської реалізації

- **Авторизація:** токен зберігається в `expo-secure-store`, гідратується в пам'ять при старті застосунку та автоматично додається в заголовок `Authorization: Bearer ...` через middleware `openapi-fetch`.
- **Локалізація:** усі запити автоматично надсилають заголовок `Accept-Language: uk-UA`.
- **Кешування:** TanStack Query налаштований із 24-годинним персистентним кешем (`gcTime` / `maxAge`) та автоматичним оновленням при поверненні застосунку у фокус (`AppState`).
- **Помилки API:** у `src/shared/api/` реалізовані хелпери для розбору стандартних відповідей RFC 7807 `ProblemDetails`.
