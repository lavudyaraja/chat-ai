import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Image, Upload, X } from 'lucide-react';

interface InputActionsProps {
  onFileUpload: () => void;
  onImageUpload: () => void;
}

const InputActions: React.FC<InputActionsProps> = ({
  onFileUpload,
  onImageUpload,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const actions = [
    {
      icon: <Image size={16} />,
      label: 'Upload Image',
      description: 'Analyze UI designs and images',
      action: onImageUpload,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      icon: <Upload size={16} />,
      label: 'Upload File',
      description: 'Process documents and code',
      action: onFileUpload,
      color: 'text-blue-600 dark:text-blue-400'
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleActionClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 ${
          isOpen
            ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
            : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X size={16} /> : <Plus size={16} />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-0 mb-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50"
          >
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-700 mb-2">
                Quick Actions
              </div>
              <div className="space-y-1">
                {actions.map((actionItem, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleActionClick(actionItem.action)}
                    className="w-full flex items-start gap-3 px-3 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`flex-shrink-0 mt-0.5 transition-colors ${actionItem.color}`}>
                      {actionItem.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-gray-700 dark:group-hover:text-gray-200">
                        {actionItem.label}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {actionItem.description}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InputActions;
