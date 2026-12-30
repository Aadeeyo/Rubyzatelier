const DEV_SECRET = "dev-only-insecure-secret";

/**
 * This repository is public, so the development secret is public too. Falling
 * back to it in production would let anyone forge an admin session.
 */
export function getSessionSecret(): Uint8Array {
  const value = process.env.SESSION_SECRET;
  if (process.env.NODE_ENV === "production" && (!value || value === DEV_SECRET)) {
    throw new Error("SESSION_SECRET is not configured.");
  }
  return new TextEncoder().encode(value || DEV_SECRET);
}
