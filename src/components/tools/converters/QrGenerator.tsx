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
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  const payload = buildQrPayload({ template, text, wifi, vcard });

  useEffect(() => {
    let cancelled = false;
    if (!payload) {
      setQrUrl(null);
      return;
    }
    QRCode.toDataURL(payload, {
      width: 1024,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrUrl(url);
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
  }, [payload]);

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

      <div className="mt-8 flex flex-col items-center">
        <div className="bg-white p-4 rounded-lg shadow-inner dark:bg-gray-200 min-h-[200px] min-w-[200px] flex items-center justify-center">
          {qrUrl ? (
            <img src={qrUrl} alt="QR Code" className="w-64 h-64" />
          ) : (
            <div className="text-gray-400">{t('components.qrGenerator.preview')}</div>
          )}
        </div>

        {qrUrl && (
          <button
            onClick={handleDownload}
            className="mt-6 bg-purple-600 text-white font-bold py-2 px-8 rounded-md hover:bg-purple-700 transition-colors"
          >
            {t('components.qrGenerator.download')}
          </button>
        )}
      </div>
    </div>
  );
};

export default QrGenerator;
