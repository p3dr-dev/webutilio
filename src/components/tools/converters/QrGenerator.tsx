import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from "../../../data/tools";
import { useToast } from '../../Toast';
import { buildQrPayload, type QrTemplate } from '../../../lib/qrPayloads';

const fieldClass =
  'w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 transition-shadow dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200';

const QrGenerator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [template, setTemplate] = useState<QrTemplate>('text');
  const [text, setText] = useState('');
  const [wifi, setWifi] = useState<{ ssid: string; password: string; security: 'WPA' | 'WEP' | 'nopass' }>({
    ssid: '',
    password: '',
    security: 'WPA',
  });
  const [vcard, setVcard] = useState({ name: '', phone: '', email: '', org: '' });
  const [pix, setPix] = useState({ key: '', name: '', city: '', amount: '', txid: '' });
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [qrSvg, setQrSvg] = useState<string | null>(null);
  const [size, setSize] = useState(1024);
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');

  const payload = buildQrPayload({
    template,
    text,
    wifi,
    vcard,
    pix: {
      key: pix.key,
      name: pix.name,
      city: pix.city,
      amount: pix.amount ? Number(pix.amount.replace(',', '.')) : undefined,
      txid: pix.txid || undefined,
    },
  });

  useEffect(() => {
    let cancelled = false;
    if (!payload) {
      setQrUrl(null);
      setQrSvg(null);
      return;
    }
    QRCode.toDataURL(payload, {
      width: size,
      errorCorrectionLevel: level,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrSvg(null);
      });
    QRCode.toString(payload, {
      type: 'svg',
      errorCorrectionLevel: level,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' },
    })
      .then((svg) => {
        if (!cancelled) setQrSvg(svg);
      })
      .catch(() => {
        if (!cancelled) {
          setQrUrl(null);
          showToast(t('components.qrGenerator.error'), 'error');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [payload, size, level]);

  const handleDownloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `qrcode-${template}.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownload = () => {
    if (!qrUrl) return;
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `qrcode-${template}.png`;
    link.click();
    showToast(t('components.qrGenerator.download'), 'success');
  };

  const templates: Array<{ id: QrTemplate; label: string }> = [
    { id: 'text', label: t('components.qrGenerator.templateText') },
    { id: 'wifi', label: t('components.qrGenerator.templateWifi') },
    { id: 'vcard', label: t('components.qrGenerator.templateVcard') },
    { id: 'pix', label: t('components.qrGenerator.templatePix') },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 text-center">
      <div className="flex flex-wrap justify-center gap-2 mb-6" role="group" aria-label={t('components.qrGenerator.templateLabel')}>
        {templates.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={template === item.id}
            onClick={() => setTemplate(item.id)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              template === item.id
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-left">
        <div>
          <label htmlFor="qr-size" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.qrGenerator.sizeLabel')}
          </label>
          <select
            id="qr-size"
            className={fieldClass}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          >
            <option value={256}>256 px</option>
            <option value={512}>512 px</option>
            <option value={1024}>1024 px</option>
            <option value={2048}>2048 px</option>
          </select>
        </div>
        <div>
          <label htmlFor="qr-level" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.qrGenerator.levelLabel')}
          </label>
          <select
            id="qr-level"
            className={fieldClass}
            value={level}
            onChange={(e) => setLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')}
          >
            <option value="L">L</option>
            <option value="M">M</option>
            <option value="Q">Q</option>
            <option value="H">H</option>
          </select>
        </div>
      </div>

      {template === 'text' && (
        <>
          <label htmlFor="qr-input" className="sr-only">{t('components.qrGenerator.placeholder')}</label>
          <input
            id="qr-input"
            type="text"
            className={fieldClass}
            placeholder={t('components.qrGenerator.placeholder')}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </>
      )}

      {template === 'wifi' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="sm:col-span-2">
            <label htmlFor="qr-wifi-ssid" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.wifiSsid')}</label>
            <input id="qr-wifi-ssid" type="text" className={fieldClass} value={wifi.ssid} onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-wifi-password" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.wifiPassword')}</label>
            <input id="qr-wifi-password" type="text" className={fieldClass} value={wifi.password} onChange={(e) => setWifi({ ...wifi, password: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-wifi-security" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.wifiSecurity')}</label>
            <select
              id="qr-wifi-security"
              className={fieldClass}
              value={wifi.security}
              onChange={(e) => setWifi({ ...wifi, security: e.target.value as 'WPA' | 'WEP' | 'nopass' })}
            >
              <option value="WPA">{t('components.qrGenerator.securityWpa')}</option>
              <option value="WEP">{t('components.qrGenerator.securityWep')}</option>
              <option value="nopass">{t('components.qrGenerator.securityOpen')}</option>
            </select>
          </div>
        </div>
      )}

      {template === 'vcard' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div>
            <label htmlFor="qr-vcard-name" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.vcardName')}</label>
            <input id="qr-vcard-name" type="text" className={fieldClass} value={vcard.name} onChange={(e) => setVcard({ ...vcard, name: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-vcard-phone" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.vcardPhone')}</label>
            <input id="qr-vcard-phone" type="tel" className={fieldClass} value={vcard.phone} onChange={(e) => setVcard({ ...vcard, phone: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-vcard-email" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.vcardEmail')}</label>
            <input id="qr-vcard-email" type="email" className={fieldClass} value={vcard.email} onChange={(e) => setVcard({ ...vcard, email: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-vcard-org" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.vcardOrg')}</label>
            <input id="qr-vcard-org" type="text" className={fieldClass} value={vcard.org} onChange={(e) => setVcard({ ...vcard, org: e.target.value })} />
          </div>
        </div>
      )}

      {template === 'pix' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="sm:col-span-2">
            <label htmlFor="qr-pix-key" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.pixKey')}</label>
            <input id="qr-pix-key" type="text" className={fieldClass} value={pix.key} onChange={(e) => setPix({ ...pix, key: e.target.value })} placeholder="email, telefone, CPF/CNPJ ou chave aleatória" />
          </div>
          <div>
            <label htmlFor="qr-pix-name" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.pixName')}</label>
            <input id="qr-pix-name" type="text" className={fieldClass} value={pix.name} onChange={(e) => setPix({ ...pix, name: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-pix-city" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.pixCity')}</label>
            <input id="qr-pix-city" type="text" className={fieldClass} value={pix.city} onChange={(e) => setPix({ ...pix, city: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-pix-amount" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.pixAmount')}</label>
            <input id="qr-pix-amount" type="text" inputMode="decimal" className={fieldClass} value={pix.amount} onChange={(e) => setPix({ ...pix, amount: e.target.value })} />
          </div>
          <div>
            <label htmlFor="qr-pix-txid" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.qrGenerator.pixTxid')}</label>
            <input id="qr-pix-txid" type="text" className={fieldClass} value={pix.txid} onChange={(e) => setPix({ ...pix, txid: e.target.value })} />
          </div>
        </div>
      )}

      {template === 'pix' && payload && (
        <div className="mt-6 text-left">
          <label htmlFor="qr-pix-code" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.qrGenerator.pixCodeLabel')}
          </label>
          <div className="flex gap-2">
            <input
              id="qr-pix-code"
              type="text"
              readOnly
              value={payload}
              className="w-full p-2 border border-gray-300 rounded-md font-mono text-xs text-gray-600 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
            />
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(payload);
                  showToast(t('components.qrGenerator.pixCopied'), 'success');
                } catch {
                  showToast(t('components.qrGenerator.error'), 'error');
                }
              }}
              className="shrink-0 bg-green-600 text-white text-sm font-bold px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              {t('components.qrGenerator.copyPix')}
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center">
        <div className="bg-white p-4 rounded-lg shadow-inner dark:bg-gray-200 min-h-[200px] min-w-[200px] flex items-center justify-center">
          {qrUrl ? (
            <img src={qrUrl} alt="QR Code" className="w-64 h-64" />
          ) : (
            <div className="text-gray-600">{t('components.qrGenerator.preview')}</div>
          )}
        </div>

        {qrUrl && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleDownload}
              className="bg-purple-600 text-white font-bold py-2 px-8 rounded-md hover:bg-purple-700 transition-colors"
            >
              {t('components.qrGenerator.download')}
            </button>
            {qrSvg && (
              <button
                onClick={handleDownloadSvg}
                className="bg-gray-700 text-white font-bold py-2 px-8 rounded-md hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 transition-colors"
              >
                {t('components.qrGenerator.downloadSvg')}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QrGenerator;
