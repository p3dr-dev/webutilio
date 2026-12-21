import { describe, expect, it } from 'vitest';
import { buildQrPayload, crc16, pixPayload } from '../qrPayloads';

describe('crc16', () => {
  it('matches the CRC-16/CCITT-FALSE check value', () => {
    expect(crc16('123456789')).toBe('29B1');
  });
});

describe('pixPayload', () => {
  const payload = pixPayload({ key: 'pedro@example.com', name: 'Pedro Simões', city: 'São Paulo', amount: 27.9 });

  it('starts with the EMV payload format indicator', () => {
    expect(payload.startsWith('000201')).toBe(true);
  });

  it('includes the Pix GUI, key, currency and country', () => {
    expect(payload).toContain('br.gov.bc.pix');
    expect(payload).toContain('pedro@example.com');
    expect(payload).toContain('5303986');
    expect(payload).toContain('5802BR');
  });

  it('formats the amount and uses single-use mode when there is an amount', () => {
    expect(payload).toContain('540527.90');
    expect(payload).toContain('010212');
  });

  it('ends with a valid CRC over the payload', () => {
    const body = payload.slice(0, -4);
    expect(payload.slice(-4)).toBe(crc16(body));
  });

  it('sanitizes accents and returns empty without a key', () => {
    expect(payload).toContain('Pedro Simoes');
    expect(pixPayload({ key: '', name: 'X', city: 'Y' })).toBe('');
  });

  it('is used by buildQrPayload for the pix template', () => {
    expect(buildQrPayload({ template: 'pix', pix: { key: 'abc', name: 'A', city: 'B' } })).toContain('br.gov.bc.pix');
  });
});
