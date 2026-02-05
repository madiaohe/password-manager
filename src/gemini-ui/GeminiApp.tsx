import { useState, useMemo, useEffect } from 'react';
import { 
  Shield, Key, AlertTriangle, LayoutGrid, Globe, Wallet, 
  Mail, Gamepad, LogOut, Search, Bell, Plus, Check, Sparkles, Activity
} from 'lucide-react';
import type { PasswordEntry } from '../types';
import { encryptData, decryptData } from '../utils/crypto';
import { saveEncryptedData, getEncryptedData, clearAllData } from '../utils/storage';
import { STYLES, GLOBAL_STYLES, NavItem, StatCard, PasswordCard, AddNewCard, PasswordModal } from './index';
import { AuthScreen } from '../components/AuthScreen';

export const GeminiApp = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [masterPassword, setMasterPassword] = useState('');
  const [entries, setEntries] = useState<PasswordEntry[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PasswordEntry | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Load data
  useEffect(() => {
    if (isLoggedIn && masterPassword) {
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
  }, [isLoggedIn, masterPassword]);

  // Save data
  useEffect(() => {
    if (isLoggedIn && masterPassword && entries.length >= 0) {
      const data = JSON.stringify(entries);
      const encrypted = encryptData(data, masterPassword);
      saveEncryptedData(encrypted);
    }
  }, [entries, isLoggedIn, masterPassword]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('已复制到剪贴板');
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: PasswordEntry) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSaveItem = (itemData: Partial<PasswordEntry>) => {
    const now = Date.now();
    if (editingItem) {
      setEntries(entries.map(p => p.id === editingItem.id ? { 
        ...p, 
        ...itemData,
        updatedAt: now 
      } : p));
      showToast('项目修改成功');
    } else {
      setEntries([...entries, { 
        ...itemData, 
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now
      } as PasswordEntry]);
      showToast('项目已安全保存');
    }
    setIsModalOpen(false);
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('确定要删除这条密码吗？')) {
      setEntries(entries.filter(p => p.id !== id));
      showToast('项目已删除');
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  void handleDeleteItem;

  const filteredPasswords = useMemo(() => {
    return entries.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.username.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [entries, activeCategory, searchQuery]);

  const handleUnlock = (password: string) => {
    setMasterPassword(password);
    setIsLoggedIn(true);
  };

  const handleLock = () => {
    setIsLoggedIn(false);
    setMasterPassword('');
    setEntries([]);
  };

  const handleClearAll = () => {
    if (confirm('⚠️ 警告：这将删除所有密码数据！\n\n确定要继续吗？')) {
      clearAllData();
      setEntries([]);
      handleLock();
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  void handleClearAll;

  if (!isLoggedIn) {
    return <AuthScreen onUnlock={handleUnlock} />;
  }

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex font-sans text-slate-800 p-3 md:p-5 overflow-hidden relative">
      <style>{GLOBAL_STYLES}</style>
      
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vh] bg-teal-200/20 rounded-full blur-[150px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vh] bg-indigo-200/20 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

      <div className="flex-1 flex gap-6 relative z-10 max-w-[1600px] mx-auto w-full">
        
        {/* Sidebar */}
        <aside className="w-64 hidden md:flex flex-col py-2 pl-2">
          <div className="px-5 mb-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-xl shadow-slate-900/30">
              <Shield size={20} fill="currentColor" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">PassPro</span>
          </div>

          <div className="space-y-1 flex-1 pr-4">
            <NavItem 
              icon={LayoutGrid} 
              label="安全概览" 
              count={entries.length} 
              active={activeCategory === 'all'} 
              onClick={() => setActiveCategory('all')} 
            />
            <div className="my-6 border-t border-slate-200/60 mx-4"></div>
            <p className="px-5 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">分类</p>
            <NavItem icon={Globe} label="社交媒体" count={entries.filter(p => p.category === 'social').length} active={activeCategory === 'social'} onClick={() => setActiveCategory('social')} />
            <NavItem icon={Wallet} label="金融财务" count={entries.filter(p => p.category === 'finance').length} active={activeCategory === 'finance'} onClick={() => setActiveCategory('finance')} />
            <NavItem icon={Mail} label="工作办公" count={entries.filter(p => p.category === 'work').length} active={activeCategory === 'work'} onClick={() => setActiveCategory('work')} />
            <NavItem icon={Gamepad} label="游戏娱乐" count={entries.filter(p => p.category === 'entertainment' || p.category === 'game').length} active={activeCategory === 'game'} onClick={() => setActiveCategory('game')} />
          </div>

          <div className="pr-4 pb-2">
            <button onClick={handleLock} className="w-full flex items-center gap-3 px-6 py-3 rounded-2xl text-slate-500 hover:bg-white hover:text-red-500 hover:shadow-sm transition-all text-xs font-bold group border border-transparent hover:border-slate-100">
              <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span>锁定</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 h-[calc(100vh-2.5rem)]">
          <header className="flex items-center justify-between py-2 mb-6 shrink-0">
            <div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">安全概览</h1>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">今日安全指数良好</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden lg:block group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="搜索保险箱..." 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  className="bg-white/70 border border-transparent rounded-2xl pl-11 pr-5 py-3 w-72 text-sm font-bold text-slate-700 shadow-sm focus:ring-4 focus:ring-teal-500/10 focus:bg-white outline-none transition-all placeholder-slate-400 group-hover:bg-white/90 group-hover:shadow-md" 
                />
              </div>
              <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-teal-600 hover:shadow-lg hover:-translate-y-0.5 transition-all relative group">
                <Bell size={20} className="group-hover:animate-bounce" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <button 
                onClick={openCreateModal} 
                className="hidden md:flex items-center gap-2 pl-5 pr-6 py-3 rounded-2xl font-bold text-sm transition-all relative overflow-hidden group shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:-translate-y-0.5"
              >
                 <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-emerald-500"></div>
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <Plus size={20} strokeWidth={3} className="relative z-10 text-white" />
                <span className="relative z-10 text-white">新建项目</span>
              </button>
            </div>
          </header>

          <div className="flex-1 flex flex-col min-h-0 overflow-y-auto px-2 pt-2 pb-5 custom-scrollbar">
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 shrink-0 relative z-10">
              
              {/* Security Score */}
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-teal-600 to-emerald-600 animate-aurora text-white p-6 shadow-xl shadow-teal-600/20 group hover:-translate-y-1 hover:z-20 transition-transform cursor-default flex items-center justify-between h-28">
                  <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl group-hover:scale-110 transition-transform duration-1000"></div>
                  <div className="absolute left-10 bottom-0 w-20 h-20 rounded-full bg-emerald-400/20 blur-xl animate-pulse"></div>
                  
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm border border-white/10">
                            <Shield size={16} fill="currentColor" className="text-white" />
                        </div>
                        <span className="text-[10px] font-bold text-teal-50 uppercase tracking-widest opacity-90">安全评分</span>
                    </div>
                    <div className="mt-1 flex items-baseline">
                        <span className="text-4xl font-black tracking-tighter leading-none drop-shadow-sm">98</span>
                        <span className="text-sm text-teal-100/80 font-bold ml-1">/100</span>
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col items-end justify-between h-full">
                     <div className="px-3 py-1 bg-emerald-500/30 backdrop-blur-md rounded-full text-[10px] font-bold text-white border border-white/20 shadow-sm flex items-center gap-1">
                        <Sparkles size={10} fill="currentColor"/> 状态极佳
                     </div>
                     <div className="flex items-center gap-1.5 text-teal-100 text-[10px] font-bold bg-white/10 px-2 py-1 rounded-lg">
                        <Activity size={12} />
                        <span>实时监控中</span>
                     </div>
                  </div>
              </div>

              {/* Total Items */}
              <StatCard 
                icon={Key} 
                label="已存储账户" 
                value={entries.length} 
                unit="个"
                theme="blue"
                delay={100}
              />

              {/* Risks */}
              <StatCard 
                icon={AlertTriangle} 
                label="潜在风险" 
                value="0" 
                unit="需处理"
                theme="orange"
                delay={200}
              />
            </div>

            {/* List Header */}
            <div className="flex items-center justify-between mb-4 shrink-0 px-1">
              <h2 className={STYLES.heading}>所有密码</h2>
              <button onClick={openCreateModal} className="md:hidden text-teal-600 font-bold text-sm bg-teal-50 px-3 py-1 rounded-lg">
                + 新建
              </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
              <AddNewCard onClick={openCreateModal} />
              {filteredPasswords.map(p => (
                <PasswordCard 
                  key={p.id} 
                  item={p} 
                  onCopy={handleCopy} 
                  onEdit={openEditModal}
                />
              ))}
            </div>

          </div>
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-50 animate-fade-in-up border border-white/10">
          <div className="bg-teal-500 rounded-full p-1">
             <Check size={12} strokeWidth={4} />
          </div>
          <span className="font-bold text-sm">{toast}</span>
        </div>
      )}

      {isModalOpen && (
        <PasswordModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSaveItem}
          initialData={editingItem} 
        />
      )}
    </div>
  );
};
