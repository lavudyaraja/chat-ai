import { Database } from './supabase';

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Chat = Database['public']['Tables']['chats']['Row'];
export type Message = Database['public']['Tables']['messages']['Row'];
export type UserMemory = Database['public']['Tables']['user_memory']['Row'];

export interface CodeBlock {
  language: string;
  code: string;
}

export type AIModel = 'gemini' | 'gpt' | 'claude';
