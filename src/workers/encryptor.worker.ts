import { DEFAULT_ITERATIONS, packEncryptedPayload, parseEncryptedPayload } from '../utils/encryptionFormat';

self.onmessage = async (e) => {
  const { file, password, mode } = e.data;

  try {
    const getPasswordKey = async (password: string): Promise<CryptoKey> => {
      const encoder = new TextEncoder();
      const passwordBuffer = encoder.encode(password);
      return await crypto.subtle.importKey(
        'raw',
        passwordBuffer,
        'PBKDF2',
        false,
        ['deriveKey']
      );
    };

    const deriveEncryptionKey = async (passwordKey: CryptoKey, salt: Uint8Array, iterations: number): Promise<CryptoKey> => {
      return await crypto.subtle.deriveKey(
        {
          name: 'PBKDF2',
          salt: salt,
          iterations,
          hash: 'SHA-256',
        },
        passwordKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    };

    if (mode === 'encrypt') {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const fileBuffer = await file.arrayBuffer();

      const passwordKey = await getPasswordKey(password);
      const encryptionKey = await deriveEncryptionKey(passwordKey, salt, DEFAULT_ITERATIONS);

      const encryptedData = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        encryptionKey,
        fileBuffer
      );

      const resultBuffer = packEncryptedPayload({
        salt,
        iv,
        iterations: DEFAULT_ITERATIONS,
        ciphertext: new Uint8Array(encryptedData),
      });

      const blob = new Blob([resultBuffer], { type: 'application/octet-stream' });
      self.postMessage({ type: 'result', blob, fileName: `${file.name}.enc` });
    } else {
      const fileBuffer = await file.arrayBuffer();
      const { salt, iv, iterations, ciphertext } = parseEncryptedPayload(new Uint8Array(fileBuffer));

      const passwordKey = await getPasswordKey(password);
      const decryptionKey = await deriveEncryptionKey(passwordKey, salt, iterations);

      const decryptedData = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv },
        decryptionKey,
        ciphertext
      );

      const blob = new Blob([decryptedData], { type: 'application/octet-stream' });
      self.postMessage({ type: 'result', blob, fileName: file.name.replace(/\.enc$/, '') });
    }
  } catch (error) {
    self.postMessage({ type: 'error', error: (error as Error).message });
  }
};
