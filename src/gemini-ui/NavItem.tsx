import type { LucideIcon } from 'lucide-react';

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}

export const NavItem = ({ icon: Icon, label, count, active, onClick }: NavItemProps) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 mb-1 group font-medium relative overflow-hidden
      ${active 
        ? 'text-white shadow-lg shadow-teal-500/25' 
        : 'text-slate-500 hover:bg-white/60 hover:text-teal-700'
      }`}
  >
    {active && (
      <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-emerald-500 animate-border-flow"></div>
    )}
    
    <div className="relative z-10 flex items-center gap-3 w-full">
      <Icon size={18} className={active ? 'text-white' : 'text-slate-400 group-hover:text-teal-600 transition-colors'} strokeWidth={active ? 2.5 : 2} />
      <span className={`text-sm tracking-wide ${active ? 'text-white font-bold' : ''}`}>{label}</span>
      {count > 0 && !active && (
        <span className="ml-auto text-xs font-bold text-slate-400 bg-slate-100/80 px-2 py-0.5 rounded-lg group-hover:bg-white group-hover:text-teal-600">
          {count}
        </span>
      )}
    </div>
  </button>
);
