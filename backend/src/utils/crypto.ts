import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

const algorithm = 'aes-256-cbc';
const backendKey = crypto.scryptSync(process.env.BACKEND_SECRET_KEY as string, 'salt', 32);
const iv = crypto.randomBytes(16);

// Encrypt function
export const encryptBackend = (text: string) => {
  const cipher = crypto.createCipheriv(algorithm, backendKey, iv);
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
};

// Decrypt function
export const decryptBackend = (hash: string) => {
  const [ivHex, encryptedText] = hash.split(':');
  const decipher = crypto.createDecipheriv(
    algorithm,
    backendKey,
    Buffer.from(ivHex, 'hex')
  );
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedText, 'hex')),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
};
