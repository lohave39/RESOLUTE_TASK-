import CryptoJS from 'crypto-js';

const FRONTEND_SECRET_KEY = "your_frontend_secret"; // must match backend .env FRONTEND_SECRET_KEY

export const encryptFrontend = (text: string): string => {
  return CryptoJS.AES.encrypt(text, FRONTEND_SECRET_KEY).toString();
};

export const decryptFrontend = (ciphertext: string): string => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, FRONTEND_SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
