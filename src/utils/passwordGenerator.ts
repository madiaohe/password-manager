import type { PasswordGeneratorOptions } from '../types';

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';
const SIMILAR = 'iIlL1oO0';

export function generatePassword(options: PasswordGeneratorOptions): string {
  let charset = '';
  let password = '';

  if (options.includeUppercase) charset += UPPERCASE;
  if (options.includeLowercase) charset += LOWERCASE;
  if (options.includeNumbers) charset += NUMBERS;
  if (options.includeSymbols) charset += SYMBOLS;

  if (charset === '') return '';

  if (options.excludeSimilar) {
    charset = charset.split('').filter(c => !SIMILAR.includes(c)).join('');
  }

  // 确保每种选中的字符类型都至少包含一个
  const required: string[] = [];
  if (options.includeUppercase) {
    const chars = options.excludeSimilar 
      ? UPPERCASE.split('').filter(c => !SIMILAR.includes(c)).join('')
      : UPPERCASE;
    required.push(chars[Math.floor(Math.random() * chars.length)]);
  }
  if (options.includeLowercase) {
    const chars = options.excludeSimilar
      ? LOWERCASE.split('').filter(c => !SIMILAR.includes(c)).join('')
      : LOWERCASE;
    required.push(chars[Math.floor(Math.random() * chars.length)]);
  }
  if (options.includeNumbers) {
    const chars = options.excludeSimilar
      ? NUMBERS.split('').filter(c => !SIMILAR.includes(c)).join('')
      : NUMBERS;
    required.push(chars[Math.floor(Math.random() * chars.length)]);
  }
  if (options.includeSymbols) {
    required.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
  }

  // 填充剩余长度
  for (let i = required.length; i < options.length; i++) {
    password += charset[Math.floor(Math.random() * charset.length)];
  }

  // 将必需的字符随机插入
  for (const char of required) {
    const pos = Math.floor(Math.random() * (password.length + 1));
    password = password.slice(0, pos) + char + password.slice(pos);
  }

  return password;
}

// 计算密码强度
export function calculateStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  const strengthMap: Record<number, { label: string; color: string }> = {
    0: { label: '极弱', color: 'bg-red-600' },
    1: { label: '很弱', color: 'bg-red-500' },
    2: { label: '弱', color: 'bg-orange-500' },
    3: { label: '一般', color: 'bg-yellow-500' },
    4: { label: '中等', color: 'bg-yellow-400' },
    5: { label: '强', color: 'bg-green-400' },
    6: { label: '很强', color: 'bg-green-500' },
  };

  const result = strengthMap[Math.min(score, 6)];
  return { score, ...result };
}
