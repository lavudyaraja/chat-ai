export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface Chat {
  id: string;
  title: string;
  preview?: string;
  created_at: string;
  updated_at?: string;
  isPinned?: boolean;
  isStarred?: boolean;
  archived?: boolean;
  type?: 'user' | 'assistant' | 'general';
  messageCount?: number;
  tags?: string[];
  messages?: Message[];
}

export interface ChatItemProps {
  chat: Chat;
  isActive: boolean;
  searchTerm?: string;
  onSelect: () => void;
  onDelete?: () => void;
  onArchive?: () => void;
  onRename?: (newTitle: string) => void;
  onPin?: () => void;
  onStar?: () => void;
}

export interface ChatHistoryListProps {
  chats: Chat[];
  isLoading?: boolean;
  onSelectChat: (chatId: string) => void;
  activeChatId?: string;
  searchTerm?: string;
  onDeleteChat?: (chatId: string) => void;
  onArchiveChat?: (chatId: string) => void;
  onRenameChat?: (chatId: string, newTitle: string) => void;
  onPinChat?: (chatId: string) => void;
  onStarChat?: (chatId: string) => void;
}