import type { EncryptedData, PasswordEntry } from '../types';

const STORAGE_KEY = 'password_manager_data';
const MASTER_HASH_KEY = 'password_manager_master_hash';

// 保存加密数据
export function saveEncryptedData(data: EncryptedData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// 获取加密数据
export function getEncryptedData(): EncryptedData | null {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data) as EncryptedData;
  } catch {
    return null;
  }
}

// 保存主密码哈希
export function saveMasterHash(hash: string): void {
  localStorage.setItem(MASTER_HASH_KEY, hash);
}

// 获取主密码哈希
export function getMasterHash(): string | null {
  return localStorage.getItem(MASTER_HASH_KEY);
}

// 检查是否是首次使用
export function isFirstTime(): boolean {
  return !getMasterHash();
}

// 清除所有数据
export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(MASTER_HASH_KEY);
}

// 导出数据为 JSON 文件
export function exportToFile(entries: PasswordEntry[]): void {
  const data = JSON.stringify(entries, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `password_backup_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 从文件导入数据
export function importFromFile(file: File): Promise<PasswordEntry[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (Array.isArray(data)) {
          resolve(data as PasswordEntry[]);
        } else {
          reject(new Error('Invalid data format'));
        }
      } catch {
        reject(new Error('Failed to parse file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
