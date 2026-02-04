import { useState, useMemo, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Shield, LogOut, Settings, Wand2, Key, Lock } from 'lucide-react';
import type { PasswordEntry } from './types';
import { encryptData, decryptData } from './utils/crypto';
import { saveEncryptedData, getEncryptedData, clearAllData } from './utils/storage';
import { AuthScreen } from './components/AuthScreen';
import { PasswordCard } from './components/PasswordCard';
import { PasswordForm } from './components/PasswordForm';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { ImportExport } from './components/ImportExport';
import { PasswordGenerator } from './components/PasswordGenerator';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [masterPassword, setMasterPassword] = useState('');
  const [entries, setEntries] = useState<PasswordEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<PasswordEntry | null>(null);
  const [showGenerator, setShowGenerator] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (isUnlocked && masterPassword) {
      const encrypted = getEncryptedData();
      if (encrypted) {
        const decrypted = decryptData(encrypted, masterPassword);
        if (decrypted) {
          try {
            const data = JSON.parse(decrypted);
            setEntries(data);
          } catch {
            setEntries([]);
          }
        }
      }
    }
  }, [isUnlocked, masterPassword]);

  useEffect(() => {
    if (isUnlocked && masterPassword && entries.length >= 0) {
      const data = JSON.stringify(entries);
      const encrypted = encryptData(data, masterPassword);
      saveEncryptedData(encrypted);
    }
  }, [entries, isUnlocked, masterPassword]);

  const handleUnlock = useCallback((password: string) => {
    setMasterPassword(password);
    setIsUnlocked(true);
  }, []);

  const handleLock = useCallback(() => {
    setIsUnlocked(false);
    setMasterPassword('');
    setEntries([]);
    setShowForm(false);
    setEditingEntry(null);
  }, []);

  const handleSaveEntry = useCallback((entry: PasswordEntry) => {
    setEntries((prev) => {
      const index = prev.findIndex((e) => e.id === entry.id);
      if (index >= 0) {
        const newEntries = [...prev];
        newEntries[index] = entry;
        return newEntries;
      }
      return [...prev, entry];
    });
    setShowForm(false);
    setEditingEntry(null);
  }, []);

  const handleDeleteEntry = useCallback((id: string) => {
    if (window.confirm('确定要删除这条密码吗？此操作不可恢复。')) {
      setEntries((prev) => prev.filter((e) => e.id !== id));
    }
  }, []);

  const handleEditEntry = useCallback((entry: PasswordEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  }, []);

  const handleImport = useCallback((newEntries: PasswordEntry[]) => {
    setEntries((prev) => {
      const entryMap = new Map(prev.map((e) => [e.id, e]));
      newEntries.forEach((e) => {
        entryMap.set(e.id, { ...e, updatedAt: Date.now() });
      });
      return Array.from(entryMap.values());
    });
  }, []);

  const handleClearAll = useCallback(() => {
    if (window.confirm('⚠️ 警告：这将删除所有密码数据！\n\n确定要继续吗？')) {
      clearAllData();
      setEntries([]);
      setShowSettings(false);
      handleLock();
    }
  }, [handleLock]);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesSearch =
        !searchQuery ||
        entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.notes.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        !selectedCategory || entry.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [entries, searchQuery, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    entries.forEach((entry) => {
      counts[entry.category] = (counts[entry.category] || 0) + 1;
    });
    return counts;
  }, [entries]);

  if (!isUnlocked) {
    return <AuthScreen onUnlock={handleUnlock} />;
  }

  return (
    <div className="min-h-screen bg-grid">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-40 glass border-b border-white/5"
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">密码管家</h1>
                <p className="text-xs text-slate-400">
                  <span className="text-indigo-400 font-medium">{entries.length}</span> 条密码已安全存储
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowGenerator(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 hover:bg-slate-800 text-slate-300 rounded-xl transition-colors border border-white/5"
              >
                <Wand2 className="w-4 h-4" />
                <span>生成器</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSettings(true)}
                className="p-2.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                <Settings className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLock}
                className="flex items-center gap-2 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl transition-colors border border-rose-500/20"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">锁定</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-8"
        >
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            counts={categoryCounts}
          />
        </motion.div>

        {filteredEntries.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-32 h-32 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-2xl" />
              <div className="relative w-full h-full rounded-full bg-slate-800/50 border border-white/5 flex items-center justify-center">
                <Key className="w-12 h-12 text-slate-600" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {entries.length === 0 ? '还没有密码' : '没有找到匹配的密码'}
            </h3>
            <p className="text-slate-400 mb-6">
              {entries.length === 0
                ? '点击右下角按钮添加您的第一个密码'
                : '尝试调整搜索条件'}
            </p>
            {entries.length === 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setEditingEntry(null);
                  setShowForm(true);
                }}
                className="px-6 py-3 btn-primary rounded-xl font-medium"
              >
                添加第一条密码
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredEntries
                .sort((a, b) => b.updatedAt - a.updatedAt)
                .map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <PasswordCard
                      entry={entry}
                      onEdit={handleEditEntry}
                      onDelete={handleDeleteEntry}
                    />
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Floating Add Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          setEditingEntry(null);
          setShowForm(true);
        }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl shadow-lg shadow-indigo-500/30 flex items-center justify-center z-30"
      >
        <Plus className="w-8 h-8" />
      </motion.button>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <PasswordForm
            entry={editingEntry}
            onSave={handleSaveEntry}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Generator Modal */}
      <AnimatePresence>
        {showGenerator && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card rounded-3xl max-w-md w-full max-h-[90vh] overflow-hidden"
            >
              <div className="p-6 border-b border-white/5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                      <Wand2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">密码生成器</h2>
                      <p className="text-xs text-slate-400">生成安全的随机密码</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowGenerator(false)}
                    className="p-2 hover:bg-white/5 rounded-xl transition-colors"
                  >
                    <span className="sr-only">关闭</span>
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
                <PasswordGenerator />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card rounded-3xl max-w-md w-full max-h-[90vh] overflow-hidden"
            >
              <div className="p-6 border-b border-white/5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-white">设置</h2>
                  </div>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="p-2 hover:bg-white/5 rounded-xl transition-colors"
                  >
                    <span className="sr-only">关闭</span>
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-100px)]">
                <ImportExport entries={entries} onImport={handleImport} />
                
                <div className="glass-card rounded-2xl p-5 border-rose-500/20">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-rose-400" />
                    危险区域
                  </h3>
                  <button
                    onClick={handleClearAll}
                    className="w-full py-3 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 rounded-xl font-medium transition-colors"
                  >
                    清除所有数据
                  </button>
                  <p className="text-xs text-slate-500 mt-3">
                    此操作将永久删除所有密码数据，无法恢复。
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
