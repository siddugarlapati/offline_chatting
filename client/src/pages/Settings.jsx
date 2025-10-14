import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Moon, Sun, Lock, Bell, Shield } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

export default function Settings() {
  const { isDark, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">Settings</h1>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
        >
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <span className="font-medium text-gray-800 dark:text-white">Theme</span>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {isDark ? 'Dark' : 'Light'}
            </span>
          </button>

          <div className="border-t border-gray-200 dark:border-gray-700"></div>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5" />
              <span className="font-medium text-gray-800 dark:text-white">Notifications</span>
            </div>
          </button>

          <div className="border-t border-gray-200 dark:border-gray-700"></div>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5" />
              <span className="font-medium text-gray-800 dark:text-white">Privacy</span>
            </div>
          </button>

          <div className="border-t border-gray-200 dark:border-gray-700"></div>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5" />
              <span className="font-medium text-gray-800 dark:text-white">Security</span>
            </div>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
        >
          <h2 className="font-semibold text-gray-800 dark:text-white mb-2">About</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            SecureChat v1.0.0
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            End-to-end encrypted messaging
          </p>
        </motion.div>
      </div>
    </div>
  );
}
