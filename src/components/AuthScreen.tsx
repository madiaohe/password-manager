import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, AlertCircle, Eye, EyeOff, Shield, Sparkles } from 'lucide-react';
import { hashPassword } from '../utils/crypto';
import { isFirstTime, saveMasterHash, getMasterHash } from '../utils/storage';

interface AuthScreenProps {
  onUnlock: (masterPassword: string) => void;
}

export function AuthScreen({ onUnlock }: AuthScreenProps) {
  const [isFirstUse] = useState(isFirstTime());
  const [masterPassword, setMasterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (masterPassword.length < 6) {
      setError('主密码至少需要 6 个字符');
      return;
    }

    if (masterPassword !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const hash = hashPassword(masterPassword);
    saveMasterHash(hash);
    onUnlock(masterPassword);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const hash = hashPassword(masterPassword);
    const storedHash = getMasterHash();

    if (hash === storedHash) {
      onUnlock(masterPassword);
    } else {
      setError('主密码错误');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-grid flex items-center justify-center p-4 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="glass-card rounded-3xl w-full max-w-md p-8 relative z-10"
      >
        {/* Logo */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 mb-6 relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 animate-pulse-glow opacity-50" />
            <Shield className="w-10 h-10 text-white relative z-10" />
            <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-yellow-300" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            {isFirstUse ? '创建密码库' : '欢迎回来'}
          </h1>
          <p className="text-slate-400 text-sm">
            {isFirstUse
              ? '设置主密码，开启安全之旅'
              : '输入主密码解锁您的密码库'}
          </p>
        </motion.div>

        {/* 错误提示 */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-2 p-3 mb-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 表单 */}
        <form onSubmit={isFirstUse ? handleSetup : handleLogin} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              主密码
            </label>
            <div className="relative group">
              <input
                type={showPassword ? 'text' : 'password'}
                value={masterPassword}
                onChange={(e) => setMasterPassword(e.target.value)}
                className="w-full px-4 py-4 pr-12 input-glass rounded-xl text-base"
                placeholder={isFirstUse ? '设置主密码（至少6位）' : '输入主密码'}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>

          <AnimatePresence>
            {isFirstUse && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  确认密码
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-4 input-glass rounded-xl text-base"
                  placeholder="再次输入主密码"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-4 btn-primary rounded-xl font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
            ) : (
              <>
                {isFirstUse ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
                {isFirstUse ? '创建密码库' : '解锁'}
              </>
            )}
          </motion.button>
        </form>

        {/* 安全提示 */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl"
        >
          <p className="text-sm text-amber-200/80 leading-relaxed">
            <strong>安全提示：</strong>
            所有数据均使用 AES-256 加密存储在本地。主密码是唯一的解密密钥，
            <strong className="text-amber-300">请务必牢记，遗失无法恢复</strong>。
          </p>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-slate-500 mt-6"
        >
          数据仅存储于本地，不会上传到任何服务器
        </motion.p>
      </motion.div>
    </div>
  );
}
