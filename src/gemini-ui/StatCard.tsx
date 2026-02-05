import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit?: string;
  theme: 'blue' | 'orange' | 'teal';
  delay?: number;
}

const themes = {
  blue: {
    iconBg: 'bg-blue-50 text-blue-600',
    gradient: 'group-hover:from-blue-500 group-hover:to-cyan-500',
    shadow: 'group-hover:shadow-blue-500/20',
    valueColor: 'group-hover:text-blue-600'
  },
  orange: {
    iconBg: 'bg-orange-50 text-orange-500',
    gradient: 'group-hover:from-orange-500 group-hover:to-red-500',
    shadow: 'group-hover:shadow-orange-500/20',
    valueColor: 'group-hover:text-orange-600'
  },
  teal: {
    iconBg: 'bg-teal-50 text-teal-600',
    gradient: 'group-hover:from-teal-500 group-hover:to-emerald-500',
    shadow: 'group-hover:shadow-teal-500/20',
    valueColor: 'group-hover:text-teal-600'
  }
};

export const StatCard = ({ icon: Icon, label, value, unit, theme, delay = 0 }: StatCardProps) => {
  const t = themes[theme] || themes.blue;

  return (
    <div 
      className={`
        relative p-[1px] rounded-[24px] transition-all duration-500 group
        hover:-translate-y-1 hover:z-20 h-28
        ${t.shadow} hover:shadow-xl
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`absolute inset-0 rounded-[24px] bg-gradient-to-br from-transparent via-transparent to-transparent ${t.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      
      <div className="relative h-full bg-white/90 backdrop-blur-xl rounded-[23px] p-5 flex items-center gap-5 overflow-hidden">
        <div className={`absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br ${t.gradient} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-700`}></div>

        <div className={`w-14 h-14 rounded-2xl ${t.iconBg} flex items-center justify-center shrink-0 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-md`}>
          <Icon size={26} strokeWidth={2.5} />
        </div>
        
        <div className="relative z-10">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{label}</p>
          <div className="flex items-baseline gap-1.5">
            <h3 className={`text-3xl font-black text-slate-800 tracking-tight leading-none transition-colors duration-300 ${t.valueColor}`}>
              {value}
            </h3>
            {unit && <span className="text-xs font-bold text-slate-400/80">{unit}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};
