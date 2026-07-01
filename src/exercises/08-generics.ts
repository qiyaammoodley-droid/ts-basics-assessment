/* ============================================================
 * EXERCISE 8 — Generics
 * ============================================================ */

export function firstOrNull<T>(items: T[]): T | null {
  return items.length > 0 ? items[0] : null;
}

export function pluck<T, K extends keyof T>(
  obj: T,
  key: K
): T[K] {
  return obj[key];
}

export type ApiResult<T> =
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      error: string;
    };

export function unwrap<T>(result: ApiResult<T>): T {
  if (result.ok) {
    return result.data;
  }

  throw new Error(result.error);
}

export const good: ApiResult<number> = {
  ok: true,
  data: 42,
};

export const bad: ApiResult<number> = {
  ok: false,
  error: "not found",
};

export const malformed: ApiResult<number> = {
  ok: true,
  // @ts-expect-error success must carry data
  error: "x",
};