import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';

dotenv.config();

const getBackendSecretKey = () => process.env.BACKEND_SECRET_KEY ?? 'BACKEND_SECRET_KEY';
const getFrontendSecretKey = () => process.env.FRONTEND_SECRET_KEY ?? 'FRONTEND_SECRET_KEY';

export const encryptData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, getBackendSecretKey()).toString();
};

export const decryptData = (encryptedData: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, getBackendSecretKey());
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);

  if (!decrypted) {
    throw new Error('Unable to decrypt data with backend key.');
  }

  return decrypted;
};

export const decryptFrontendData = <T>(encryptedData: string): T => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, getFrontendSecretKey());
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);

  if (!decrypted) {
    throw new Error('Unable to decrypt data with frontend key.');
  }

  return JSON.parse(decrypted) as T;
};
