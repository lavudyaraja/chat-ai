import { Chat, FilterType, SortType } from '@/types/sidebar';

export const getChatCounts = (chats: Chat[]) => {
  const now = new Date();
  const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);

  return {
    total: chats.filter(chat => !chat.archived).length,
    starred: chats.filter(chat => chat.isStarred && !chat.archived).length,
    recent: chats.filter(chat => {
      const updatedDate = new Date(chat.updated_at);
      return updatedDate > threeDaysAgo && !chat.archived;
    }).length,
    archived: chats.filter(chat => chat.archived).length,
    totalMessages: chats.reduce((acc, chat) => acc + (chat.messages?.length || 0), 0)
  };
};

export const filterChats = (chats: Chat[], filter: FilterType): Chat[] => {
  switch (filter) {
    case 'starred':
      return chats.filter(chat => chat.isStarred && !chat.archived);
    case 'recent': {
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
      return chats.filter(chat => {
        const updatedDate = new Date(chat.updated_at);
        return updatedDate > threeDaysAgo && !chat.archived;
      });
    }
    case 'archived':
      return chats.filter(chat => chat.archived);
    default:
      return chats.filter(chat => !chat.archived);
  }
};

export const searchChats = (chats: Chat[], searchTerm: string): Chat[] => {
  if (!searchTerm.trim()) return chats;
  
  const term = searchTerm.toLowerCase();
  return chats.filter(chat => {
    const titleMatch = chat.title.toLowerCase().includes(term);
    const messageMatch = chat.messages?.some(msg => 
      msg.content.toLowerCase().includes(term)
    );
    return titleMatch || messageMatch;
  });
};

export const sortChats = (chats: Chat[], sortBy: SortType): Chat[] => {
  const sorted = [...chats];
  
  switch (sortBy) {
    case 'oldest':
      return sorted.sort((a, b) => 
        new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
      );
    case 'alphabetical':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'mostActive':
      return sorted.sort((a, b) => 
        (b.messages?.length || 0) - (a.messages?.length || 0)
      );
    default: // recent
      return sorted.sort((a, b) => 
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
  }
};
