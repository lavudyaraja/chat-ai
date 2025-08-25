import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic } from 'lucide-react';
import InputActions from './InputActions';
import ModelSelector from './ModelSelector';
import FileUpload from './FileUpload';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { AIModel } from '@/types';

interface ChatInputProps {
  onSendMessage: (input: string, model: AIModel, image?: string) => void;
  isTyping: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isTyping }) => {
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState<AIModel>('gemini');
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { isListening, transcript, startListening, stopListening, resetTranscript, isSupported } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setInput(prev => (prev ? prev + ' ' : '') + transcript);
      resetTranscript();
    }
  }, [transcript, resetTranscript]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [input]);

  const handleSend = () => {
    if (input.trim() && !isTyping) {
      onSendMessage(input, selectedModel);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileProcessed = (content: string, fileName: string, fileType: string) => {
    if (fileType === 'image') {
      onSendMessage(`Analyze this image: ${fileName}`, selectedModel, content);
    } else {
      onSendMessage(`Analyze this file: ${fileName}\n\n---\n\n${content}`, selectedModel);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <>
      <div className="px-4 pb-4 bg-white dark:bg-slate-900 sticky bottom-0">
        <div className="max-w-4xl mx-auto">
          <div className="relative flex items-end gap-2 p-2 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-transparent focus-within:border-blue-500 transition-all">
            <InputActions
              onFileUpload={() => setShowFileUpload(true)}
              onImageUpload={() => setShowImageUpload(true)}
            />
            {isSupported && (
              <motion.button
                type="button"
                onClick={toggleListening}
                className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mic size={16} />
              </motion.button>
            )}
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Dualite Alpha anything..."
              rows={1}
              className="flex-1 bg-transparent resize-none outline-none text-sm max-h-48 px-2"
              disabled={isTyping}
            />
            <div className="flex items-center gap-2">
              <ModelSelector selectedModel={selectedModel} onModelChange={setSelectedModel} />
              <motion.button
                onClick={handleSend}
                disabled={isTyping || !input.trim()}
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-600 text-white disabled:bg-blue-400 disabled:cursor-not-allowed"
                whileHover={!isTyping && input.trim() ? { scale: 1.05 } : {}}
                whileTap={!isTyping && input.trim() ? { scale: 0.95 } : {}}
              >
                <Send size={16} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      <FileUpload
        isVisible={showFileUpload || showImageUpload}
        onClose={() => {
          setShowFileUpload(false);
          setShowImageUpload(false);
        }}
        onFileProcessed={handleFileProcessed}
      />
    </>
  );
};

export default ChatInput;
