export type QrTemplate = 'text' | 'wifi' | 'vcard';

/** Escapes characters that are special inside WIFI: payloads. */
const escapeWifi = (value: string): string => value.replace(/([\\;,:"])/g, '\\$1');

export interface WifiPayloadInput {
  ssid: string;
  password?: string;
  security?: 'WPA' | 'WEP' | 'nopass';
  hidden?: boolean;
}

/** Standard WIFI: payload understood by Android, iOS and most scanners. */
export function wifiPayload({ ssid, password = '', security = 'WPA', hidden = false }: WifiPayloadInput): string {
  const type = security === 'nopass' ? 'nopass' : security;
  const parts = [`WIFI:T:${type};`, `S:${escapeWifi(ssid)};`];
  if (type !== 'nopass' && password) parts.push(`P:${escapeWifi(password)};`);
  if (hidden) parts.push('H:true;');
  return parts.join('') + ';';
}

/** Escapes vCard text values (RFC 2426). */
const escapeVcard = (value: string): string => value.replace(/\\/g, '\\\\').replace(/([;,])/g, '\\$1').replace(/\r?\n/g, '\\n');

export interface VcardPayloadInput {
  name: string;
  phone?: string;
  email?: string;
  org?: string;
  url?: string;
}

/** Minimal vCard 3.0 payload with the fields the UI collects. */
export function vcardPayload({ name, phone, email, org, url }: VcardPayloadInput): string {
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVcard(name)}`, `N:${escapeVcard(name)};;;;`];
  if (org) lines.push(`ORG:${escapeVcard(org)}`);
  if (phone) lines.push(`TEL;TYPE=CELL:${escapeVcard(phone)}`);
  if (email) lines.push(`EMAIL:${escapeVcard(email)}`);
  if (url) lines.push(`URL:${escapeVcard(url)}`);
  lines.push('END:VCARD');
  return lines.join('\n');
}

export interface TemplateInput {
  template: QrTemplate;
  text?: string;
  wifi?: WifiPayloadInput;
  vcard?: VcardPayloadInput;
}

/** Builds the string that will be encoded in the QR code. */
export function buildQrPayload({ template, text = '', wifi, vcard }: TemplateInput): string {
  if (template === 'wifi' && wifi?.ssid) return wifiPayload(wifi);
  if (template === 'vcard' && vcard?.name) return vcardPayload(vcard);
  return text;
}
