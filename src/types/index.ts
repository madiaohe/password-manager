// 密码条目类型
export interface PasswordEntry {
  id: string;
  title: string;
  username: string;
  password: string;
  website: string;
  category: string;
  notes: string;
  favicon?: string;
  createdAt: number;
  updatedAt: number;
}

// 加密数据存储类型
export interface EncryptedData {
  encrypted: string;
  salt: string;
}

// 分类类型
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// 密码生成器选项
export interface PasswordGeneratorOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeSimilar: boolean;
}

// 应用状态
export interface AppState {
  isUnlocked: boolean;
  masterPassword: string;
  entries: PasswordEntry[];
  searchQuery: string;
  selectedCategory: string | null;
}
