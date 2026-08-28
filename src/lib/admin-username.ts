export const ADMIN_EMAIL_DOMAIN = "basmalafarm.local";

/** Normalizes a nickname so it can be used as an internal auth identifier. */
export function normalizeUsername(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "");
}

export function usernameToEmail(input: string): string {
  return `${normalizeUsername(input)}@${ADMIN_EMAIL_DOMAIN}`;
}

export function emailToUsername(email: string | null | undefined): string {
  if (!email) return "";
  return email.split("@")[0] ?? "";
}
