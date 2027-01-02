const STORAGE_KEY = "allify-checkout-request-v1";

type SessionStorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type StoredRequest = { fingerprintHash: string; id: string };

function createRequestId(): string {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") return cryptoApi.randomUUID();
  // Request IDs are idempotency identifiers, not authentication secrets.
  return `checkout-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

async function hashFingerprint(value: string): Promise<string | null> {
  try {
    if (!globalThis.crypto?.subtle) return null;
    const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  } catch {
    // Some embedded or restricted browser contexts do not expose Web Crypto.
    return null;
  }
}

/**
 * Reuse the same idempotency key for an identical checkout after a reload.
 * Only a SHA-256 fingerprint is stored; checkout address/phone are not written
 * to sessionStorage. If Web Crypto or storage is unavailable, the caller keeps
 * the generated ID in memory rather than persisting sensitive checkout data.
 */
export async function getCheckoutRequestId(
  storage: SessionStorageLike,
  fingerprint: string,
  createId: () => string = createRequestId,
  fingerprintHash: (value: string) => Promise<string | null> = hashFingerprint,
): Promise<string> {
  const hash = await fingerprintHash(fingerprint);
  if (hash) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredRequest>;
        if (parsed.fingerprintHash === hash && typeof parsed.id === "string" && parsed.id) {
          return parsed.id;
        }
      }
    } catch {
      // Treat inaccessible or malformed session storage as an empty cache.
    }
  }

  const id = createId();
  if (hash) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify({ fingerprintHash: hash, id }));
    } catch {
      // Checkout can still proceed; the component ref retains this ID in memory.
    }
  }
  return id;
}

export function clearCheckoutRequestId(storage: SessionStorageLike, id: string): void {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<StoredRequest>;
    if (parsed.id === id) storage.removeItem(STORAGE_KEY);
  } catch {
    // Cleanup is best-effort; a malformed entry is replaced on the next checkout.
  }
}
