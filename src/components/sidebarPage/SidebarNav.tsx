import React from 'react';
import { motion } from 'framer-motion';
import { History, Search, Archive, Plus } from 'lucide-react';

interface SidebarNavProps {
  onNewChat: () => void;
}

const SidebarNav: React.FC<SidebarNavProps> = ({ onNewChat }) => {
  const navItems = [
    { icon: <History size={16} />, label: 'History' },
    { icon: <Search size={16} />, label: 'Search' },
    { icon: <Archive size={16} />, label: 'Archive' },
  ];

  return (
    <div>
      <motion.button
        onClick={onNewChat}
        className="w-full flex items-center gap-3 px-2 py-2 mb-4 rounded-md transition-colors text-left bg-blue-600 text-white hover:bg-blue-700"
        whileTap={{ scale: 0.98 }}
      >
        <Plus size={16} />
        <span className="flex-1 text-sm font-medium">New Chat</span>
      </motion.button>
      
      <nav className="space-y-1">
        {navItems.map((item) => (
          <motion.a
            key={item.label}
            href="#"
            className="flex items-center gap-3 px-2 py-1.5 rounded-md transition-colors text-left hover:bg-slate-200/70 dark:hover:bg-slate-800/70"
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-slate-500 dark:text-slate-400">{item.icon}</div>
            <span className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-200">
              {item.label}
            </span>
          </motion.a>
        ))}
      </nav>
    </div>
  );
};

export default SidebarNav;
