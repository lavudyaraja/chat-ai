export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }
  
  export interface Chat {
    id: string;
    title: string;
    created_at: string;
    updated_at: string;
    isStarred?: boolean;
    isPinned?: boolean;
    archived?: boolean;
    messages?: Message[];
    preview?: string;
    tags?: string[];
  }
  
  export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  }
  
  export type FilterType = 'all' | 'starred' | 'recent' | 'archived';
  export type SortType = 'recent' | 'oldest' | 'alphabetical' | 'mostActive';
  
  
  export interface SidebarProps {
    isOpen: boolean;
    onToggle: () => void;
    onNewChat: () => void;
    onSelectChat: (chatId: string) => void;
    activeChatId?: string | null;
  }