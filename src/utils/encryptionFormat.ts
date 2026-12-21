export const SALT_LENGTH = 16;
export const IV_LENGTH = 12;

/** Iterations used by files produced before the versioned header existed. */
export const LEGACY_ITERATIONS = 100_000;
/** Current PBKDF2-SHA-256 work factor (OWASP recommends 600k for this PRF). */
export const DEFAULT_ITERATIONS = 600_000;

const MAGIC = [0x53, 0x4c, 0x49, 0x54, 0x31]; // "SLIT1"
const ITERATIONS_LENGTH = 4;
const HEADER_LENGTH = MAGIC.length + ITERATIONS_LENGTH + SALT_LENGTH + IV_LENGTH;

export interface EncryptedPayload {
  salt: Uint8Array;
  iv: Uint8Array;
  iterations: number;
  ciphertext: Uint8Array;
  /** True for files created before the versioned header. */
  legacy: boolean;
}

/**
 * Layout: "SLIT1" (5) | iterations uint32 BE (4) | salt (16) | iv (12) | ciphertext.
 * The header is stored in clear text so decryption knows which work factor was
 * used; none of it is secret.
 */
export function packEncryptedPayload({
  salt,
  iv,
  iterations = DEFAULT_ITERATIONS,
  ciphertext,
}: Omit<EncryptedPayload, 'legacy'>): Uint8Array {
  if (salt.length !== SALT_LENGTH) throw new Error('Invalid salt length');
  if (iv.length !== IV_LENGTH) throw new Error('Invalid IV length');

  const header = new Uint8Array(HEADER_LENGTH);
  header.set(MAGIC, 0);
  new DataView(header.buffer).setUint32(MAGIC.length, iterations, false);
  header.set(salt, MAGIC.length + ITERATIONS_LENGTH);
  header.set(iv, MAGIC.length + ITERATIONS_LENGTH + SALT_LENGTH);

  const result = new Uint8Array(header.length + ciphertext.length);
  result.set(header, 0);
  result.set(ciphertext, header.length);
  return result;
}

export function parseEncryptedPayload(bytes: Uint8Array): EncryptedPayload {
  const hasMagic = bytes.length >= MAGIC.length && MAGIC.every((byte, i) => bytes[i] === byte);

  if (!hasMagic) {
    // Legacy layout: salt (16) | iv (12) | ciphertext
    if (bytes.length <= SALT_LENGTH + IV_LENGTH) throw new Error('Invalid encrypted file');
    return {
      salt: bytes.slice(0, SALT_LENGTH),
      iv: bytes.slice(SALT_LENGTH, SALT_LENGTH + IV_LENGTH),
      iterations: LEGACY_ITERATIONS,
      ciphertext: bytes.slice(SALT_LENGTH + IV_LENGTH),
      legacy: true,
    };
  }

  if (bytes.length <= HEADER_LENGTH) throw new Error('Invalid encrypted file');
  const iterations = new DataView(bytes.buffer, bytes.byteOffset + MAGIC.length, ITERATIONS_LENGTH).getUint32(0, false);
  if (iterations < 1_000 || iterations > 10_000_000) throw new Error('Invalid iteration count');

  return {
    salt: bytes.slice(MAGIC.length + ITERATIONS_LENGTH, MAGIC.length + ITERATIONS_LENGTH + SALT_LENGTH),
    iv: bytes.slice(MAGIC.length + ITERATIONS_LENGTH + SALT_LENGTH, HEADER_LENGTH),
    iterations,
    ciphertext: bytes.slice(HEADER_LENGTH),
    legacy: false,
  };
}
