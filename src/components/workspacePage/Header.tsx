import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  User, 
  Menu, 
  X, 
  Bell, 
  Plus, 
  Settings, 
  History 
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import ExportMenu from './ExportMenu';
// import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/hooks/useChat';

interface HeaderProps {
  onNewChat?: () => void;
  onToggleSidebar?: () => void;
  showNotifications?: boolean;
  showNewChatButton?: boolean;
  showMobileMenu?: boolean;
  customTitle?: string;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  onNewChat,
  showNotifications = true,
  showNewChatButton = true,
  showMobileMenu = true,
  customTitle,
  className = '',
}) => {
  // const { setShowAuthModal, logout } = useAuth();
  const { messages } = useChat();

  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [notifications, setNotifications] = useState(3);

  const headerRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setShowMobileNav(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.header
  ref={headerRef}
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}

>

      <div className="max-w-full mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Section */}
          <div className="flex items-center gap-3">
            {showMobileMenu && (
              <motion.button
                onClick={() => setShowMobileNav(!showMobileNav)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {showMobileNav ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X size={20} />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            )}
{/* 
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              {customTitle || 'AI Assistant'}
            </h1> */}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {showNotifications && (
              <motion.button
                className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Notifications"
              >
                <Bell size={18} />
                {notifications > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium"
                  >
                    {notifications > 9 ? '9+' : notifications}
                  </motion.span>
                )}
              </motion.button>
            )}

            <div className="relative">
              <motion.button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Export Conversation"
              >
                <Download size={18} />
              </motion.button>
              <ExportMenu
                messages={messages}
                isOpen={showExportMenu}
                onClose={() => setShowExportMenu(false)}
              />
            </div>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {showMobileNav && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-200 dark:border-gray-700 py-4"
            >
              <div className="flex flex-col gap-2">
                <motion.button
                  onClick={onNewChat}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
                  whileHover={{ x: 4 }}
                >
                  <Plus size={18} />
                  <span>New Conversation</span>
                </motion.button>

                <motion.button
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
                  whileHover={{ x: 4 }}
                >
                  <History size={18} />
                  <span>Chat History</span>
                </motion.button>

                <motion.button
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
                  whileHover={{ x: 4 }}
                >
                  <Settings size={18} />
                  <span>Settings</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
