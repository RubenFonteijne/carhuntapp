/** Username: 3–30 chars, lowercase letters, numbers, underscore only. Stored lowercase. */
const USERNAME_REGEX = /^[a-z0-9_]{3,30}$/;

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateUsername(raw: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = normalizeUsername(raw);
  if (value.length < 3) {
    return { ok: false, error: "Username must be at least 3 characters" };
  }
  if (value.length > 30) {
    return { ok: false, error: "Username must be at most 30 characters" };
  }
  if (!USERNAME_REGEX.test(value)) {
    return { ok: false, error: "Username can only contain lowercase letters, numbers and underscore" };
  }
  return { ok: true, value };
}
