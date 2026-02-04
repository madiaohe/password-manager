import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Download, AlertTriangle, Check, FileJson } from 'lucide-react';
import type { PasswordEntry } from '../types';
import { exportToFile, importFromFile } from '../utils/storage';

interface ImportExportProps {
  entries: PasswordEntry[];
  onImport: (entries: PasswordEntry[]) => void;
}

export function ImportExport({ entries, onImport }: ImportExportProps) {
  const [showImportConfirm, setShowImportConfirm] = useState(false);
  const [importData, setImportData] = useState<PasswordEntry[] | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    exportToFile(entries);
    setMessage({ type: 'success', text: '导出成功！' });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const processFile = async (file: File) => {
    try {
      const data = await importFromFile(file);
      setImportData(data);
      setShowImportConfirm(true);
    } catch {
      setMessage({ type: 'error', text: '导入失败：文件格式错误' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const confirmImport = () => {
    if (importData) {
      onImport(importData);
      setShowImportConfirm(false);
      setImportData(null);
      setMessage({ type: 'success', text: `成功导入 ${importData.length} 条密码` });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`flex items-center gap-2 p-3 rounded-lg ${
              message.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
            }`}
          >
            {message.type === 'success' ? <Check className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExport}
          className="flex flex-col items-center gap-2 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl hover:border-indigo-500/40 transition-colors"
        >
          <Download className="w-6 h-6 text-indigo-400" />
          <span className="text-sm font-medium">导出备份</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-slate-700 rounded-xl hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-colors"
        >
          <Upload className="w-6 h-6 text-slate-400" />
          <span className="text-sm font-medium">导入备份</span>
        </motion.button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
      />

      <p className="text-xs text-slate-500">
        导出的文件包含所有密码数据，请妥善保管。导入时会合并数据，如遇 ID 冲突将覆盖现有数据。
      </p>

      {/* Import Confirm */}
      <AnimatePresence>
        {showImportConfirm && importData && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card rounded-2xl p-6 max-w-sm w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <FileJson className="w-8 h-8 text-amber-500" />
                <h3 className="text-lg font-semibold">确认导入</h3>
              </div>
              <p className="text-slate-300 mb-6">
                即将导入 <strong>{importData.length}</strong> 条密码记录。
                如遇 ID 冲突，现有数据将被覆盖。
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowImportConfirm(false);
                    setImportData(null);
                  }}
                  className="flex-1 py-2.5 btn-secondary rounded-xl"
                >
                  取消
                </button>
                <button
                  onClick={confirmImport}
                  className="flex-1 py-2.5 btn-primary rounded-xl"
                >
                  确认
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
