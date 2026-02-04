import { motion } from 'framer-motion';
import { FolderOpen, Grid3X3, Briefcase, CreditCard, ShoppingBag, Gamepad2, Mail, MoreHorizontal } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  counts: Record<string, number>;
}

const CATEGORIES = [
  { id: null, name: '全部', icon: FolderOpen, gradient: 'from-indigo-500 to-purple-500' },
  { id: 'social', name: '社交', icon: Grid3X3, gradient: 'from-blue-500 to-cyan-500' },
  { id: 'work', name: '工作', icon: Briefcase, gradient: 'from-emerald-500 to-teal-500' },
  { id: 'finance', name: '金融', icon: CreditCard, gradient: 'from-amber-500 to-orange-500' },
  { id: 'shopping', name: '购物', icon: ShoppingBag, gradient: 'from-purple-500 to-pink-500' },
  { id: 'entertainment', name: '娱乐', icon: Gamepad2, gradient: 'from-rose-500 to-red-500' },
  { id: 'email', name: '邮箱', icon: Mail, gradient: 'from-violet-500 to-indigo-500' },
  { id: 'other', name: '其他', icon: MoreHorizontal, gradient: 'from-slate-500 to-gray-500' },
];

export function CategoryFilter({ selectedCategory, onSelectCategory, counts }: CategoryFilterProps) {
  const totalCount = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex flex-wrap gap-2"
    >
      {CATEGORIES.map((cat, index) => {
        const Icon = cat.icon;
        const count = cat.id ? counts[cat.id] || 0 : totalCount;
        const isSelected = selectedCategory === cat.id;

        return (
          <motion.button
            key={cat.id ?? 'all'}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCategory(cat.id)}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 overflow-hidden ${
              isSelected
                ? 'text-white shadow-lg'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5'
            }`}
          >
            {isSelected && (
              <motion.div
                layoutId="activeCategory"
                className={`absolute inset-0 bg-gradient-to-r ${cat.gradient} rounded-lg`}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="w-4 h-4" />
              <span>{cat.name}</span>
              <span className={`ml-1 text-xs ${isSelected ? 'text-white/80' : 'text-slate-500'}`}>
                {count}
              </span>
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}
