import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from 'lucide-react';
import ChatMessage from './components/inputPage/ChatMessage';
import Header from './components/workspacePage/Header';
import AuthModal from './components/workspacePage/AuthModal';
import {Sidebar} from '@/components/sidebarPage/Sidebar';
import ChatInput from './components/inputPage/ChatInput';
import DualiteLogo from '@/components/sidebarPage/DualiteLogo';
import { useAuth } from './context/AuthContext';
import { useChat } from './hooks/useChat';
import { Message } from './types';

export const App: React.FC = () => {
  const { session, showAuthModal, setShowAuthModal, loading: authLoading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const {
    messages,
    currentChat,
    isTyping,
    currentResponse,
    handleNewChat,
    handleSendMessage,
    handleSelectChat,
  } = useChat();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, currentResponse]);
  
  if (authLoading) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-900">
        <DualiteLogo />
      </div>
    );
  }

  return (
    <>
      {session ? (
        <div className="flex h-screen bg-white dark:bg-slate-900 transition-colors duration-300 text-slate-800 dark:text-slate-200">
          <AnimatePresence mode="wait">
            {isSidebarOpen && (
              <Sidebar
                isOpen={isSidebarOpen}
                onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
                onNewChat={handleNewChat}
                onSelectChat={handleSelectChat}
                activeChatId={currentChat?.id}
              />
            )}
          </AnimatePresence>

          <div className="flex flex-col flex-1 h-screen">
            <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

            <div className="flex-1 overflow-y-auto px-4 pb-4">
              <div className="max-w-4xl mx-auto space-y-6">
                <AnimatePresence mode="popLayout">
                  {messages.map((message: Message) => (
                    <ChatMessage key={message.id} message={message} />
                  ))}
                </AnimatePresence>

                {(isTyping || currentResponse) && (
                  <ChatMessage
                    message={{
                      id: 'streaming',
                      role: 'assistant',
                      content: currentResponse || '...',
                      created_at: new Date().toISOString(),
                      chat_id: currentChat?.id || '',
                      user_id: session.user?.id || '',
                    }}
                  />
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <ChatInput
              onSendMessage={handleSendMessage}
              isTyping={isTyping}
            />
          </div>
        </div>
      ) : (
        <div className="w-full h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-900 text-center p-4">
          <DualiteLogo />
          <h1 className="text-3xl font-bold mt-6 text-slate-800 dark:text-slate-100">Welcome to Dualite Alpha</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 mb-8 max-w-md">
            Your personal AI Frontend Engineer. Sign in to access your chat history, secure memory, and unlimited requests.
          </p>
          <motion.button
              onClick={() => setShowAuthModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-base font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <User size={18} />
              <span>Sign In / Sign Up</span>
          </motion.button>
        </div>
      )}

      <AnimatePresence>
        {showAuthModal && (
          <AuthModal
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};