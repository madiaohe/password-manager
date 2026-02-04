import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, Wand2 } from 'lucide-react';
import type { PasswordEntry } from '../types';
import { generateId } from '../utils/crypto';
import { PasswordStrength } from './PasswordStrength';
import { PasswordGenerator } from './PasswordGenerator';

interface PasswordFormProps {
  entry?: PasswordEntry | null;
  onSave: (entry: PasswordEntry) => void;
  onCancel: () => void;
}

const CATEGORIES = [
  { id: 'social', name: '社交媒体', color: '#3b82f6' },
  { id: 'work', name: '工作', color: '#10b981' },
  { id: 'finance', name: '金融', color: '#f59e0b' },
  { id: 'shopping', name: '购物', color: '#8b5cf6' },
  { id: 'entertainment', name: '娱乐', color: '#ec4899' },
  { id: 'email', name: '邮箱', color: '#6366f1' },
  { id: 'other', name: '其他', color: '#6b7280' },
];

export function PasswordForm({ entry, onSave, onCancel }: PasswordFormProps) {
  const [formData, setFormData] = useState<Partial<PasswordEntry>>({
    title: '',
    username: '',
    password: '',
    website: '',
    category: 'other',
    notes: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (entry) {
      setFormData(entry);
    }
  }, [entry]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title?.trim()) newErrors.title = '请输入标题';
    if (!formData.username?.trim()) newErrors.username = '请输入用户名';
    if (!formData.password?.trim()) newErrors.password = '请输入密码';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = Date.now();
    const newEntry: PasswordEntry = {
      id: entry?.id || generateId(),
      title: formData.title!,
      username: formData.username!,
      password: formData.password!,
      website: formData.website || '',
      category: formData.category || 'other',
      notes: formData.notes || '',
      favicon: formData.website ? getFaviconUrl(formData.website) : undefined,
      createdAt: entry?.createdAt || now,
      updatedAt: now,
    };
    onSave(newEntry);
  };

  const getFaviconUrl = (website: string): string => {
    try {
      let url = website;
      if (!url.startsWith('http')) url = 'https://' + url;
      const parsed = new URL(url);
      return `https://www.google.com/s2/favicons?domain=${parsed.hostname}&sz=64`;
    } catch {
      return '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="glass-card rounded-3xl max-w-md w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            {entry ? '编辑密码' : '添加密码'}
          </h2>
          <button onClick={onCancel} className="p-2 hover:bg-white/5 rounded-lg">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-2">标题</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 input-glass rounded-xl"
                placeholder="例如：GitHub"
              />
              {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">网站地址</label>
              <input
                type="text"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-4 py-3 input-glass rounded-xl"
                placeholder="github.com"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">用户名</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-3 input-glass rounded-xl"
                placeholder="user@example.com"
              />
              {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username}</p>}
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">密码</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 pr-20 input-glass rounded-xl"
                  placeholder="••••••••"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGenerator(!showGenerator)}
                    className={`p-2 rounded-lg ml-1 ${showGenerator ? 'text-indigo-400 bg-indigo-500/20' : 'text-indigo-400'}`}
                  >
                    <Wand2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {formData.password && (
                <div className="mt-2">
                  <PasswordStrength password={formData.password} />
                </div>
              )}
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <AnimatePresence>
              {showGenerator && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-900/50 rounded-xl p-4"
                >
                  <PasswordGenerator
                    onSelect={(pwd) => {
                      setFormData({ ...formData, password: pwd });
                      setShowGenerator(false);
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm text-slate-300 mb-2">分类</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.id })}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      formData.category === cat.id
                        ? 'text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                    style={{
                      backgroundColor: formData.category === cat.id ? cat.color : undefined
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">备注</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 input-glass rounded-xl resize-none"
                rows={3}
                placeholder="添加备注..."
              />
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/5 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 btn-secondary rounded-xl"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-3 btn-primary rounded-xl"
          >
            {entry ? '保存' : '添加'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
