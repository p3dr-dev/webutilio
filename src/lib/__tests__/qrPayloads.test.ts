import { describe, expect, it } from 'vitest';
import { buildQrPayload, vcardPayload, wifiPayload } from '../qrPayloads';

describe('wifiPayload', () => {
  it('builds a WPA payload', () => {
    expect(wifiPayload({ ssid: 'MinhaRede', password: 'segredo123' })).toBe('WIFI:T:WPA;S:MinhaRede;P:segredo123;;');
  });

  it('omits the password for open networks', () => {
    expect(wifiPayload({ ssid: 'Cafe', security: 'nopass', password: 'ignored' })).toBe('WIFI:T:nopass;S:Cafe;;');
  });

  it('escapes special characters', () => {
    expect(wifiPayload({ ssid: 'A;B', password: 'p:a,s"s' })).toBe('WIFI:T:WPA;S:A\\;B;P:p\\:a\\,s\\"s;;');
  });

  it('marks hidden networks', () => {
    expect(wifiPayload({ ssid: 'X', password: 'y', hidden: true })).toBe('WIFI:T:WPA;S:X;P:y;H:true;;');
  });
});

describe('vcardPayload', () => {
  it('builds a vCard 3.0 with the provided fields', () => {
    const card = vcardPayload({ name: 'Ana Silva', phone: '+5511999999999', email: 'ana@example.com', org: 'ACME' });
    expect(card).toContain('BEGIN:VCARD');
    expect(card).toContain('VERSION:3.0');
    expect(card).toContain('FN:Ana Silva');
    expect(card).toContain('ORG:ACME');
    expect(card).toContain('TEL;TYPE=CELL:+5511999999999');
    expect(card).toContain('EMAIL:ana@example.com');
    expect(card.endsWith('END:VCARD')).toBe(true);
  });

  it('escapes separators and newlines', () => {
    const card = vcardPayload({ name: 'Silva; Ana, Jr', org: 'A\nB' });
    expect(card).toContain('FN:Silva\\; Ana\\, Jr');
    expect(card).toContain('ORG:A\\nB');
  });
});

describe('buildQrPayload', () => {
  it('returns plain text for the text template', () => {
    expect(buildQrPayload({ template: 'text', text: 'https://slit.io' })).toBe('https://slit.io');
  });

  it('falls back to text when required template fields are empty', () => {
    expect(buildQrPayload({ template: 'wifi', wifi: { ssid: '' }, text: 'fallback' })).toBe('fallback');
    expect(buildQrPayload({ template: 'vcard', vcard: { name: '' }, text: 'fallback' })).toBe('fallback');
  });

  it('builds the template payload when fields exist', () => {
    expect(buildQrPayload({ template: 'wifi', wifi: { ssid: 'Rede', password: '123' } })).toContain('WIFI:');
    expect(buildQrPayload({ template: 'vcard', vcard: { name: 'Ana' } })).toContain('BEGIN:VCARD');
  });
});
