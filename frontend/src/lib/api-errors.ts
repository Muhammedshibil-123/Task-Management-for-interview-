import axios from "axios";

function getStringMessage(value: string): string | null {
  const trimmedValue = value.trim();

  if (trimmedValue.length === 0) {
    return null;
  }

  if (
    /<!doctype html>/i.test(trimmedValue) ||
    /<html[\s>]/i.test(trimmedValue) ||
    /<head[\s>]/i.test(trimmedValue) ||
    /<body[\s>]/i.test(trimmedValue) ||
    /<title>/i.test(trimmedValue)
  ) {
    return null;
  }

  return trimmedValue.replace(/\s+/g, " ");
}

function getNestedMessage(value: unknown): string | null {
  if (typeof value === "string") {
    return getStringMessage(value);
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const message = getNestedMessage(item);

      if (message) {
        return message;
      }
    }
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;

    for (const key of ["detail", "error", "message", "non_field_errors"]) {
      const message = getNestedMessage(record[key]);

      if (message) {
        return message;
      }
    }

    for (const nestedValue of Object.values(record)) {
      const message = getNestedMessage(nestedValue);

      if (message) {
        return message;
      }
    }
  }

  return null;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong.",
) {
  if (axios.isAxiosError(error)) {
    return getNestedMessage(error.response?.data) ?? fallback;
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}
