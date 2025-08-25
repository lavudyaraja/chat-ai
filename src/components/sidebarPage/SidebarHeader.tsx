import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const SidebarHeader: React.FC = () => {
  return (
    <div className="p-2 rounded-lg">
      <div className="flex items-center gap-3">
        <motion.div
          className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white shadow-lg"
          whileHover={{ scale: 1.05, rotate: 5 }}
        >
          <Sparkles size={20} />
        </motion.div>
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Dualite Alpha</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Workspace</p>
        </div>
      </div>
    </div>
  );
};

export default SidebarHeader;
