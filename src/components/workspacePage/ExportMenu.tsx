import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileText, Code, File } from 'lucide-react';
import { Message } from '@/types';
import { exportToPDF, exportToMarkdown, exportToText } from '@/utils/exportUtils';

interface ExportMenuProps {
  messages: Message[];
  isOpen: boolean;
  onClose: () => void;
}

const ExportMenu: React.FC<ExportMenuProps> = ({ messages, isOpen, onClose }) => {
  const exportOptions = [
    {
      icon: <FileText size={16} />,
      label: 'PDF Document',
      description: 'Professional formatted conversation',
      action: () => exportToPDF(messages),
    },
    {
      icon: <Code size={16} />,
      label: 'Markdown File',
      description: 'Perfect for documentation',
      action: () => exportToMarkdown(messages),
    },
    {
      icon: <File size={16} />,
      label: 'Text File',
      description: 'Simple plain text format',
      action: () => exportToText(messages),
    },
  ];

  const handleExport = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50"
        >
          <div className="p-2">
            <div className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">
              Export Conversation
            </div>
            <div className="mt-2 space-y-1">
              {exportOptions.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleExport(option.action)}
                  className="w-full flex items-start gap-3 px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <div className="flex-shrink-0 mt-0.5 text-gray-500 dark:text-gray-400">
                    {option.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {option.label}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {option.description}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExportMenu;
