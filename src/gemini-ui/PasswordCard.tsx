import { useState } from 'react';
import { Globe, Wallet, Mail, Gamepad, Key, User, Eye, EyeOff, Copy, Pencil } from 'lucide-react';
import type { PasswordEntry } from '../types';

interface PasswordCardProps {
  item: PasswordEntry;
  onCopy: (text: string) => void;
  onEdit: (item: PasswordEntry) => void;
}

const getCategoryStyle = (cat: string) => {
  switch(cat) {
    case 'social': return { 
      bg: 'bg-indigo-50', text: 'text-indigo-600', icon: Globe, label: '社交', 
      gradient: 'group-hover:from-indigo-500 group-hover:to-purple-500',
      shadow: 'group-hover:shadow-indigo-500/20',
    };
    case 'finance': return { 
      bg: 'bg-emerald-50', text: 'text-emerald-600', icon: Wallet, label: '金融',
      gradient: 'group-hover:from-emerald-500 group-hover:to-teal-500',
      shadow: 'group-hover:shadow-emerald-500/20',
    };
    case 'work': return { 
      bg: 'bg-blue-50', text: 'text-blue-600', icon: Mail, label: '工作',
      gradient: 'group-hover:from-blue-500 group-hover:to-cyan-500',
      shadow: 'group-hover:shadow-blue-500/20',
    };
    case 'game': 
    case 'entertainment': return { 
      bg: 'bg-orange-50', text: 'text-orange-600', icon: Gamepad, label: '娱乐',
      gradient: 'group-hover:from-orange-500 group-hover:to-amber-500',
      shadow: 'group-hover:shadow-orange-500/20',
    };
    case 'shopping': return { 
      bg: 'bg-pink-50', text: 'text-pink-600', icon: Wallet, label: '购物',
      gradient: 'group-hover:from-pink-500 group-hover:to-rose-500',
      shadow: 'group-hover:shadow-pink-500/20',
    };
    case 'email': return { 
      bg: 'bg-violet-50', text: 'text-violet-600', icon: Mail, label: '邮箱',
      gradient: 'group-hover:from-violet-500 group-hover:to-purple-500',
      shadow: 'group-hover:shadow-violet-500/20',
    };
    default: return { 
      bg: 'bg-slate-50', text: 'text-slate-600', icon: Key, label: '其他',
      gradient: 'group-hover:from-slate-500 group-hover:to-gray-500',
      shadow: 'group-hover:shadow-slate-500/20',
    };
  }
};

export const PasswordCard = ({ item, onCopy, onEdit }: PasswordCardProps) => {
  const [showPassword, setShowPassword] = useState(false);
  
  const style = getCategoryStyle(item.category);
  const Icon = style.icon;

  return (
    <div className={`
      relative p-[1px] rounded-[24px] transition-all duration-500 group
      hover:-translate-y-2 hover:scale-[1.02] hover:z-20
      ${style.shadow} hover:shadow-2xl
    `}>
      <div className={`absolute inset-0 rounded-[24px] bg-gradient-to-br from-transparent via-transparent to-transparent ${style.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      
      <div className="relative h-full bg-white/95 backdrop-blur-xl rounded-[23px] p-5 flex flex-col overflow-hidden">
        <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${style.gradient} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700`}></div>

        <div className="flex items-start justify-between mb-4 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className={`
              w-12 h-12 rounded-2xl ${style.bg} ${style.text} 
              flex items-center justify-center shadow-sm 
              transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-md
            `}>
              {item.favicon ? (
                <img src={item.favicon} alt={item.title} className="w-7 h-7 rounded object-cover" />
              ) : (
                <Icon size={22} />
              )}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 leading-tight group-hover:text-slate-900 transition-colors">{item.title}</h3>
              <span className={`text-[10px] font-bold uppercase tracking-wide mt-1 inline-block opacity-60 group-hover:opacity-100 transition-opacity ${style.text}`}>
                {style.label}
              </span>
            </div>
          </div>
          
          <div className="flex gap-1 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out">
             <button onClick={() => onEdit(item)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-700 transition-colors" title="编辑">
               <Pencil size={16} />
             </button>
             <button onClick={() => onCopy(item.password)} className="p-2 hover:bg-teal-50 rounded-xl text-slate-400 hover:text-teal-600 transition-colors" title="复制">
              <Copy size={16} />
            </button>
          </div>
        </div>
        
        <div className="mb-5 flex-1 relative z-10">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100 group-hover:border-transparent group-hover:bg-white/80 transition-colors w-fit max-w-full shadow-sm group-hover:shadow-inner">
            <User size={12} className="text-slate-400 shrink-0" />
            <p className="text-slate-500 text-xs truncate font-medium select-all">
              {item.username}
            </p>
          </div>
        </div>

        <div className={`
          relative z-10 rounded-xl p-1 pl-3 flex items-center justify-between border 
          transition-all duration-300
          ${showPassword ? 'bg-slate-50 border-slate-200' : 'bg-slate-50/50 border-slate-100 group-hover:border-slate-200 group-hover:bg-white'}
        `}>
          <div className="font-mono text-sm text-slate-600 truncate mr-2 tracking-wider select-none h-8 flex items-center w-full">
            {showPassword ? (
              <span className="text-slate-800 font-semibold animate-fade-in">{item.password}</span>
            ) : (
              <div className="flex gap-0.5 opacity-40 group-hover:opacity-60 transition-opacity">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
                ))}
              </div>
            )}
          </div>
          <button 
            onClick={() => setShowPassword(!showPassword)} 
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors shrink-0
              ${showPassword ? 'text-teal-600 bg-teal-50' : 'text-slate-400 hover:text-teal-600 hover:bg-white hover:shadow-sm'}
            `}
          >
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};
