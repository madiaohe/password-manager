import { motion } from 'framer-motion';
import { calculateStrength } from '../utils/passwordGenerator';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const { score, label } = calculateStrength(password);
  const percentage = Math.min((score / 6) * 100, 100);

  const getColor = () => {
    if (score <= 2) return 'bg-red-500';
    if (score <= 3) return 'bg-amber-500';
    if (score <= 4) return 'bg-yellow-400';
    return 'bg-emerald-500';
  };

  const getTextColor = () => {
    if (score <= 2) return 'text-red-400';
    if (score <= 3) return 'text-amber-400';
    if (score <= 4) return 'text-yellow-400';
    return 'text-emerald-400';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-slate-500">密码强度</span>
        <motion.span
          key={label}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-xs font-medium ${getTextColor()}`}
        >
          {label}
        </motion.span>
      </div>
      <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
          className={`h-full rounded-full ${getColor()}`}
        />
      </div>
    </div>
  );
}
