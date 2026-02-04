import CryptoJS from 'crypto-js';
import type { EncryptedData } from '../types';

// 生成随机盐值
export function generateSalt(): string {
  return CryptoJS.lib.WordArray.random(128 / 8).toString();
}

// 使用主密码和盐值派生密钥
function deriveKey(masterPassword: string, salt: string): CryptoJS.lib.WordArray {
  return CryptoJS.PBKDF2(masterPassword, salt, {
    keySize: 256 / 32,
    iterations: 100000,
  });
}

// 加密数据
export function encryptData(data: string, masterPassword: string): EncryptedData {
  const salt = generateSalt();
  const key = deriveKey(masterPassword, salt);
  const encrypted = CryptoJS.AES.encrypt(data, key.toString()).toString();
  return { encrypted, salt };
}

// 解密数据
export function decryptData(encryptedData: EncryptedData, masterPassword: string): string | null {
  try {
    const key = deriveKey(masterPassword, encryptedData.salt);
    const decrypted = CryptoJS.AES.decrypt(encryptedData.encrypted, key.toString());
    const result = decrypted.toString(CryptoJS.enc.Utf8);
    return result || null;
  } catch {
    return null;
  }
}

// 哈希主密码（用于验证）
export function hashPassword(password: string): string {
  return CryptoJS.SHA256(password).toString();
}

// 生成唯一 ID
export function generateId(): string {
  return CryptoJS.lib.WordArray.random(128 / 8).toString();
}
