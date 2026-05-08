import CryptoJS from 'crypto-js';

const FRONTEND_SECRET_KEY = 'FRONTEND_SECRET_KEY';

export const encryptData = <T>(data: T): string => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), FRONTEND_SECRET_KEY).toString();
};

export const decryptData = <T>(encryptedData: string): T => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, FRONTEND_SECRET_KEY);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);

  if (!decrypted) {
    throw new Error('Unable to decrypt data with frontend key.');
  }

  return JSON.parse(decrypted) as T;
};
