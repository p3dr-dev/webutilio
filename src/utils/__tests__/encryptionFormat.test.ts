import { describe, expect, it } from 'vitest';
import {
  DEFAULT_ITERATIONS,
  LEGACY_ITERATIONS,
  packEncryptedPayload,
  parseEncryptedPayload,
} from '../encryptionFormat';

const salt = new Uint8Array(16).fill(7);
const iv = new Uint8Array(12).fill(9);
const ciphertext = new Uint8Array([1, 2, 3, 4, 5]);

describe('encryption format', () => {
  it('round-trips the versioned payload', () => {
    const packed = packEncryptedPayload({ salt, iv, iterations: DEFAULT_ITERATIONS, ciphertext });
    const parsed = parseEncryptedPayload(packed);
    expect(parsed.legacy).toBe(false);
    expect(parsed.iterations).toBe(DEFAULT_ITERATIONS);
    expect([...parsed.salt]).toEqual([...salt]);
    expect([...parsed.iv]).toEqual([...iv]);
    expect([...parsed.ciphertext]).toEqual([...ciphertext]);
  });

  it('reads legacy files (salt | iv | ciphertext) with the old work factor', () => {
    const legacy = new Uint8Array([...salt, ...iv, ...ciphertext]);
    const parsed = parseEncryptedPayload(legacy);
    expect(parsed.legacy).toBe(true);
    expect(parsed.iterations).toBe(LEGACY_ITERATIONS);
    expect([...parsed.salt]).toEqual([...salt]);
    expect([...parsed.iv]).toEqual([...iv]);
    expect([...parsed.ciphertext]).toEqual([...ciphertext]);
  });

  it('rejects truncated payloads', () => {
    expect(() => parseEncryptedPayload(new Uint8Array([1, 2, 3]))).toThrow();
  });

  it('rejects implausible iteration counts', () => {
    const packed = packEncryptedPayload({ salt, iv, iterations: 1, ciphertext });
    expect(() => parseEncryptedPayload(packed)).toThrow();
  });
});
