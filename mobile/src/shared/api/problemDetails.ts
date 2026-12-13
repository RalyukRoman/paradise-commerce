/**
 * Standard RFC 7807 / ASP.NET Core ProblemDetails error payload.
 */
export interface ProblemDetails {
  type?: string | null;
  title?: string | null;
  status?: number | null;
  detail?: string | null;
  instance?: string | null;
  errors?: Record<string, string[]> | null;
  [key: string]: unknown;
}

export function isProblemDetails(value: unknown): value is ProblemDetails {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.title === 'string' ||
    typeof record.detail === 'string' ||
    typeof record.status === 'number' ||
    (typeof record.errors === 'object' && record.errors !== null)
  );
}

/**
 * Resolves a human-readable error message from a ProblemDetails payload or generic error.
 */
export function getApiErrorMessage(
  error: unknown,
  fallbackMessage = 'Сталася помилка під час виконання запиту.'
): string {
  if (isProblemDetails(error)) {
    if (error.detail) {
      return error.detail;
    }

    if (error.errors) {
      const firstFieldErrors = Object.values(error.errors)[0];
      if (Array.isArray(firstFieldErrors) && firstFieldErrors[0]) {
        return firstFieldErrors[0];
      }
    }

    if (error.title) {
      return error.title;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallbackMessage;
}
