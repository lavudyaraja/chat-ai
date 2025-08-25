import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase/client';
import { Chat, Message } from '../types';
import { aiService } from '../services/aiService';

const initialMessages: Message[] = [
  {
    id: 'initial-1',
    role: 'assistant',
    content: `🚀 **Welcome to Dualite Alpha v3.0!** 

I'm now equipped with a persistent memory, advanced AI features, and full authentication.

**✨ New Capabilities:**
- **🧠 Secure Memory:** I can remember your preferences and project details.
- **🗣️ Multi-language Support:** Converse with me in your preferred language.
- **🖼️ Vision & OCR:** Upload images or handwritten notes for analysis.
- **🔐 Full Authentication:** Sign in with Google or GitHub to save your history.

**🚀 Get Started:**
1.  **Sign In** to unlock unlimited messages and persistent chat history.
2.  **Start a new chat** and your progress will be saved automatically.
3.  **Explore the new features** in the input bar and settings menu.`,
    created_at: new Date().toISOString(),
    chat_id: 'initial',
    user_id: 'ai',
  },
];

export const useChat = () => {
  const { user, requestCount, incrementRequestCount, setShowAuthModal } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchChats = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('chats')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });
    
    if (error) {
      console.error("Error fetching chats:", error);
    } else {
      setChats(data || []);
      if (data && data.length > 0) {
        handleSelectChat(data[0].id);
      } else {
        setCurrentChat(null);
        setMessages([]);
      }
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchChats();
    } else {
      // Reset state when user logs out
      setChats([]);
      setCurrentChat(null);
      setMessages(initialMessages);
      setLoading(false);
    }
  }, [user, fetchChats]);

  const handleSelectChat = async (chatId: string) => {
    const { data: chatData } = await supabase.from('chats').select('*').eq('id', chatId).single();
    setCurrentChat(chatData);

    const { data: messageData, error } = await supabase
      .from('messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error("Error fetching messages:", error);
      setMessages([]);
    } else {
      setMessages(messageData || []);
    }
  };

  const handleNewChat = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    const { data, error } = await supabase
      .from('chats')
      .insert({ user_id: user.id, title: 'New Conversation' })
      .select()
      .single();

    if (error) {
      console.error("Error creating new chat:", error);
    } else if (data) {
      setChats(prev => [data, ...prev]);
      setCurrentChat(data);
      setMessages([]);
    }
  };

  const handleStreamResponse = (chunk: string) => {
    setCurrentResponse(chunk);
  };

  const handleSendMessage = async (input: string, model: string, image?: string) => {
    if (!input.trim()) return;

    if (!user) {
      if (requestCount >= 5) {
        setShowAuthModal(true);
        setMessages(prev => [...prev, {
          id: 'limit-reached',
          role: 'assistant',
          content: 'You have reached the message limit for guest users. Please sign in to continue.',
          created_at: new Date().toISOString(),
          chat_id: currentChat?.id || 'initial',
          user_id: 'ai'
        }]);
        return;
      }
      incrementRequestCount();
    }
    
    let activeChat = currentChat;
    if ((!activeChat || messages === initialMessages) && user) {
        const { data, error } = await supabase
            .from('chats')
            .insert({ user_id: user.id, title: input.substring(0, 30) })
            .select()
            .single();
        if (error) {
            console.error("Error creating new chat:", error);
            return;
        }
        activeChat = data;
        setCurrentChat(activeChat);
        setChats(prev => [activeChat!, ...prev]);
        setMessages([]);
    }
    
    const userMessageContent = image ? `${input}\n\n[Image Attached]` : input;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessageContent,
      created_at: new Date().toISOString(),
      chat_id: activeChat?.id || 'initial',
      user_id: user?.id || 'guest',
    };

    const newMessages = (activeChat && messages !== initialMessages) ? [...messages, userMessage] : [userMessage];
    setMessages(newMessages);
    setIsTyping(true);
    setCurrentResponse('');

    if (user && activeChat) {
        await supabase.from('messages').insert({
            chat_id: activeChat.id,
            user_id: user.id,
            role: 'user',
            content: userMessageContent
        });
    }

    try {
      const chatHistoryForAPI = newMessages.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      }));

      const response = await aiService.generateResponse(chatHistoryForAPI, model as any, handleStreamResponse);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        created_at: new Date().toISOString(),
        chat_id: activeChat?.id || 'initial',
        user_id: 'ai'
      };
      
      setMessages(prev => [...prev, aiMessage]);

      if (user && activeChat) {
        await supabase.from('messages').insert({
            chat_id: activeChat.id,
            user_id: 'ai', // Save AI messages with a generic ID
            role: 'assistant',
            content: response.content
        });
      }

    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please check the console for details.',
        created_at: new Date().toISOString(),
        chat_id: activeChat?.id || 'initial',
        user_id: 'ai'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
      setCurrentResponse('');
    }
  };

  return {
    chats,
    currentChat,
    messages,
    isTyping,
    currentResponse,
    loading,
    handleNewChat,
    handleSelectChat,
    handleSendMessage,
  };
};
