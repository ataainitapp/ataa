import { computeSha256Hex, timingSafeEqual } from "./passwordHash";

const ADMIN_USERNAME = "ataa_admin";
const ADMIN_SALT = "ATAA_INITIATIVE_2026_SALT::";

// Built-in salted SHA-256 digest (no environment variables required)
const ADMIN_PASSWORD_HASH =
  "1e632d5ac923cc4b6479ed651b88d3922b353492928a1cd5a01c1a1a7fba557f";

const ADMIN_SESSION_KEY = "ataa_admin_session_v1";

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const cleanUser = username.trim();
  if (cleanUser !== ADMIN_USERNAME) {
    return false;
  }

  const computedHash = await computeSha256Hex(`${ADMIN_SALT}${password}`);
  return timingSafeEqual(computedHash, ADMIN_PASSWORD_HASH);
}

export function isAdminSessionActive(): boolean {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "authenticated";
  } catch {
    return false;
  }
}

export function setAdminSessionActive(active: boolean): void {
  try {
    if (active) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, "authenticated");
    } else {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // Ignore storage restriction errors safely
  }
}
