import { useState, useEffect } from 'react';
import { X, User, Lock, RefreshCw, Zap } from 'lucide-react';
import type { PasswordEntry } from '../types';

interface PasswordModalProps {
  onClose: () => void;
  onSave: (data: Partial<PasswordEntry>) => void;
  initialData: PasswordEntry | null;
}

export const PasswordModal = ({ onClose, onSave, initialData }: PasswordModalProps) => {
  const [formData, setFormData] = useState({
    title: '', username: '', password: '', category: 'social'
  });
  const [showGen, setShowGen] = useState(false);
  const [genLength, setGenLength] = useState(12);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        username: initialData.username,
        password: initialData.password,
        category: initialData.category
      });
    }
  }, [initialData]);

  const generate = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
    let res = '';
    for(let i=0; i<genLength; i++) res += chars.charAt(Math.floor(Math.random()*chars.length));
    setFormData(prev => ({...prev, password: res}));
  };
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative z-10 bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-scale-in ring-1 ring-white/50">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
           <div>
             <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">{initialData ? '编辑密码' : '新建项目'}</h2>
             <p className="text-xs font-bold text-slate-400 mt-1 uppercase">请完善您的账户信息</p>
           </div>
           <button onClick={onClose} className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
             <X size={18} />
           </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-7 custom-scrollbar">
           <div>
             <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">服务名称</label>
             <input 
               autoFocus={!initialData} 
               value={formData.title} 
               onChange={e=>setFormData({...formData, title: e.target.value})} 
               className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-3.5 text-lg font-bold text-slate-800 placeholder-slate-300 focus:bg-white focus:border-teal-500/30 focus:ring-4 focus:ring-teal-500/10 transition-all outline-none" 
               placeholder="例如：Twitter" 
             />
           </div>
           <div>
             <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">用户名 / 邮箱</label>
             <div className="relative group">
                <User className="absolute left-5 top-4 text-slate-300 group-focus-within:text-teal-500 transition-colors" size={20} />
                <input 
                  value={formData.username} 
                  onChange={e=>setFormData({...formData, username: e.target.value})} 
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-3.5 pl-14 font-medium text-slate-800 placeholder-slate-300 focus:bg-white focus:border-teal-500/30 focus:ring-4 focus:ring-teal-500/10 transition-all outline-none" 
                  placeholder="name@example.com" 
                />
             </div>
           </div>
           <div>
              <div className="flex justify-between items-end mb-2.5">
                 <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">密码</label>
                 <button 
                   onClick={() => { setShowGen(!showGen); if(!formData.password && !showGen) generate(); }} 
                   className={`text-[10px] font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${showGen ? 'bg-teal-50 text-teal-600' : 'text-teal-600 hover:bg-teal-50'}`}
                 >
                   <Zap size={12} className={showGen ? "fill-current" : ""} /> {showGen ? '收起生成器' : '自动生成'}
                 </button>
              </div>
              <div className="relative group">
                 <Lock className="absolute left-5 top-4 text-slate-300 group-focus-within:text-teal-500 transition-colors" size={20} />
                 <input 
                   value={formData.password} 
                   onChange={e=>setFormData({...formData, password: e.target.value})} 
                   className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-3.5 pl-14 font-mono text-slate-800 placeholder-slate-300 focus:bg-white focus:border-teal-500/30 focus:ring-4 focus:ring-teal-500/10 transition-all outline-none" 
                   placeholder="••••••••••••" 
                 />
              </div>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${showGen ? 'max-h-48 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-5">
                   <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-bold text-teal-700 uppercase">密码强度: <span className="text-teal-500">高</span></span>
                      <span className="text-xs font-mono font-bold text-teal-600 bg-white px-2 py-0.5 rounded shadow-sm">{genLength} 位</span>
                   </div>
                   <input 
                     type="range" 
                     min="8" 
                     max="32" 
                     value={genLength} 
                     onChange={e=>setGenLength(parseInt(e.target.value))} 
                     className="w-full h-1.5 bg-teal-200 rounded-lg appearance-none cursor-pointer accent-teal-500 mb-5" 
                   />
                   <button 
                     onClick={generate} 
                     className="w-full bg-white border border-teal-200 text-teal-700 font-bold text-xs py-3 rounded-xl hover:bg-teal-500 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
                   >
                     <RefreshCw size={14} /> 刷新随机密码
                   </button>
                </div>
              </div>
           </div>
           <div>
             <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">分类</label>
             <div className="grid grid-cols-4 gap-3">
                {[
                  { id: 'social', label: '社交' },
                  { id: 'finance', label: '金融' },
                  { id: 'work', label: '工作' },
                  { id: 'entertainment', label: '娱乐' },
                  { id: 'shopping', label: '购物' },
                  { id: 'email', label: '邮箱' },
                  { id: 'other', label: '其他' }
                ].map(cat => (
                  <button 
                    key={cat.id} 
                    onClick={() => setFormData({...formData, category: cat.id})} 
                    className={`py-3 rounded-2xl text-xs font-bold border-2 transition-all ${formData.category === cat.id ? 'border-teal-500 bg-teal-50 text-teal-700 shadow-sm' : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200 hover:bg-slate-50'}`}
                  >
                    {cat.label}
                  </button>
                ))}
             </div>
           </div>
        </div>
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-4">
           <button 
             onClick={onClose} 
             className="flex-1 py-3.5 rounded-2xl font-bold text-slate-500 bg-white border border-slate-200 hover:bg-slate-50 transition-colors text-sm"
           >
             取消
           </button>
           <button 
             onClick={() => onSave(formData)} 
             className="flex-[2] py-3.5 rounded-2xl font-bold text-white bg-slate-900 shadow-xl shadow-slate-900/20 hover:bg-black hover:-translate-y-0.5 transition-all text-sm"
           >
             保存项目
           </button>
        </div>
      </div>
    </div>
  );
};
