import { useState, useCallback } from 'react';
import { RefreshCw, Copy, Check, Shield } from 'lucide-react';
import { generatePassword, calculateStrength } from '../utils/passwordGenerator';
import type { PasswordGeneratorOptions } from '../types';

interface PasswordGeneratorProps {
  onSelect?: (password: string) => void;
}

export function PasswordGenerator({ onSelect }: PasswordGeneratorProps) {
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [options, setOptions] = useState<PasswordGeneratorOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: false,
  });

  const generate = useCallback(() => {
    const newPassword = generatePassword(options);
    setPassword(newPassword);
  }, [options]);

  const copyToClipboard = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = password ? calculateStrength(password) : null;

  return (
    <div className="space-y-4">
      {/* Password Display */}
      <div className="relative">
        <div className="bg-slate-900 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-slate-400">
              <Shield className="w-4 h-4" />
              <span className="text-xs">生成的密码</span>
            </div>
            {strength && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                strength.score >= 5 ? 'bg-emerald-500/20 text-emerald-400' :
                strength.score >= 3 ? 'bg-amber-500/20 text-amber-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {strength.label}
              </span>
            )}
          </div>
          
          <div className="relative">
            <div className="bg-slate-800 rounded-lg px-4 py-3 font-mono text-lg break-all pr-20 text-white">
              {password || <span className="text-slate-500">点击生成创建密码</span>}
            </div>
            {password && (
              <button
                onClick={copyToClipboard}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 mt-3">
            <button
              onClick={generate}
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              生成
            </button>
            {onSelect && password && (
              <button
                onClick={() => onSelect(password)}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                使用此密码
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-slate-300">密码长度</span>
            <span className="text-indigo-400 font-semibold">{options.length}</span>
          </div>
          <input
            type="range"
            min="4"
            max="64"
            value={options.length}
            onChange={(e) => setOptions({ ...options, length: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { key: 'includeUppercase', label: '大写字母 (A-Z)' },
            { key: 'includeLowercase', label: '小写字母 (a-z)' },
            { key: 'includeNumbers', label: '数字 (0-9)' },
            { key: 'includeSymbols', label: '特殊符号 (!@#...)' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-white/5 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={options[item.key as keyof PasswordGeneratorOptions] as boolean}
                onChange={(e) => setOptions({ ...options, [item.key]: e.target.checked })}
                className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-300">{item.label}</span>
            </label>
          ))}
        </div>

        <label className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-white/5 cursor-pointer">
          <input
            type="checkbox"
            checked={options.excludeSimilar}
            onChange={(e) => setOptions({ ...options, excludeSimilar: e.target.checked })}
            className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500"
          />
          <span className="text-sm text-slate-300">排除易混淆字符 (i, l, 1, o, O, 0)</span>
        </label>
      </div>
    </div>
  );
}
