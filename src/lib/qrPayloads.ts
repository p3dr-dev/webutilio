export type QrTemplate = 'text' | 'wifi' | 'vcard' | 'pix';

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
  pix?: PixPayloadInput;
}

/** Builds the string that will be encoded in the QR code. */
export function buildQrPayload({ template, text = '', wifi, vcard, pix }: TemplateInput): string {
  if (template === 'wifi' && wifi?.ssid) return wifiPayload(wifi);
  if (template === 'vcard' && vcard?.name) return vcardPayload(vcard);
  if (template === 'pix' && pix?.key) return pixPayload(pix);
  return text;
}

/** CRC-16/CCITT-FALSE, required by the Pix BR Code (EMV) payload. */
export function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

const emv = (id: string, value: string): string => id + String(value.length).padStart(2, '0') + value;

const asciiField = (value: string, max: number): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w .-]/g, '')
    .trim()
    .slice(0, max);

export interface PixPayloadInput {
  key: string;
  name: string;
  city: string;
  amount?: number;
  txid?: string;
}

/**
 * Static Pix "copia e cola" (BR Code / EMV) payload. Scan it with any bank app
 * to pay. The key can be CPF/CNPJ, email, phone or a random key.
 */
export function pixPayload({ key, name, city, amount, txid = '***' }: PixPayloadInput): string {
  const cleanKey = key.trim();
  if (!cleanKey) return '';
  const merchantName = asciiField(name, 25) || 'RECEBEDOR';
  const merchantCity = asciiField(city, 15) || 'BRASIL';
  const cleanTxid = txid.replace(/[^\w]/g, '').slice(0, 25) || '***';
  const hasAmount = typeof amount === 'number' && Number.isFinite(amount) && amount > 0;

  let payload = emv('00', '01');
  payload += emv('01', hasAmount ? '12' : '11');
  payload += emv('26', emv('00', 'br.gov.bc.pix') + emv('01', cleanKey));
  payload += emv('52', '0000');
  payload += emv('53', '986');
  if (hasAmount) payload += emv('54', amount.toFixed(2));
  payload += emv('58', 'BR');
  payload += emv('59', merchantName);
  payload += emv('60', merchantCity);
  payload += emv('62', emv('05', cleanTxid));
  payload += '6304';
  return payload + crc16(payload);
}
