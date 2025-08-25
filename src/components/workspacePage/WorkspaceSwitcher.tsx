import React from 'react';
import { motion } from 'framer-motion';
import { ChevronsUpDown, Archive } from 'lucide-react';

const WorkspaceSwitcher: React.FC = () => {
  return (
    <div className="p-2 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800 rounded-md flex items-center justify-center">
          <Archive size={20} />
        </div>
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Acme Inc</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Enterprise</p>
        </div>
        <ChevronsUpDown size={16} className="text-slate-500" />
      </div>
    </div>
  );
};

export default WorkspaceSwitcher;
