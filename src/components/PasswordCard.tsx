import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Copy, Edit2, Trash2, ExternalLink, Check, Key } from 'lucide-react';
import type { PasswordEntry } from '../types';

interface PasswordCardProps {
  entry: PasswordEntry;
  onEdit: (entry: PasswordEntry) => void;
  onDelete: (id: string) => void;
}

const CATEGORIES: Record<string, { name: string; gradient: string; icon: string }> = {
  social: { name: '社交媒体', gradient: 'from-blue-500 to-cyan-500', icon: '💬' },
  work: { name: '工作', gradient: 'from-emerald-500 to-teal-500', icon: '💼' },
  finance: { name: '金融', gradient: 'from-amber-500 to-orange-500', icon: '💰' },
  shopping: { name: '购物', gradient: 'from-purple-500 to-pink-500', icon: '🛍️' },
  entertainment: { name: '娱乐', gradient: 'from-rose-500 to-red-500', icon: '🎮' },
  email: { name: '邮箱', gradient: 'from-indigo-500 to-violet-500', icon: '📧' },
  other: { name: '其他', gradient: 'from-slate-500 to-gray-500', icon: '📌' },
};

export function PasswordCard({ entry, onEdit, onDelete }: PasswordCardProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const category = CATEGORIES[entry.category] || CATEGORIES.other;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-2xl p-5 hover-lift group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center text-2xl shadow-lg`}>
            {entry.favicon ? (
              <img
                src={entry.favicon}
                alt={entry.title}
                className="w-8 h-8 rounded object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <span>{category.icon}</span>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-white truncate pr-2">{entry.title}</h3>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-gradient-to-r ${category.gradient} bg-opacity-20 text-white/90`}>
              {category.name}
            </span>
          </div>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(entry)}
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(entry.id)}
            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Credentials */}
      <div className="space-y-3">
        {/* Username */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-white/5 group/item hover:border-indigo-500/30 transition-colors">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-indigo-400 text-sm font-medium">@</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-500 mb-0.5">用户名</p>
            <p className="text-sm text-slate-200 truncate font-mono">{entry.username}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => copyToClipboard(entry.username, 'username')}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            {copiedField === 'username' ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </motion.button>
        </div>

        {/* Password */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-white/5 group/item hover:border-pink-500/30 transition-colors">
          <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center flex-shrink-0">
            <Key className="w-4 h-4 text-pink-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-500 mb-0.5">密码</p>
            <p className="text-sm text-slate-200 font-mono tracking-wider">
              {showPassword ? entry.password : '••••••••••••'}
            </p>
          </div>
          <div className="flex gap-1">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowPassword(!showPassword)}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => copyToClipboard(entry.password, 'password')}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              {copiedField === 'password' ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Footer */}
      {(entry.website || entry.notes) && (
        <div className="mt-4 pt-4 border-t border-white/5">
          {entry.website && (
            <a
              href={entry.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors mb-2"
            >
              <ExternalLink className="w-3 h-3" />
              {new URL(entry.website).hostname}
            </a>
          )}
          {entry.notes && (
            <p className="text-xs text-slate-500 line-clamp-2">{entry.notes}</p>
          )}
        </div>
      )}
    </motion.div>
  );
}
