// components/Sidebar.tsx
import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PanelLeft, 
  Search, 
  Filter,
  MessageSquare,
  Clock,
  Star,
  Archive,
  X,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { UserMenu } from './UserMenu';
import SidebarNav from './SidebarNav';
import {ChatHistoryList} from './ChatHistoryList';
import AILogo from './DualiteLogo';
import FilterButton from './FilterButton';
import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/hooks/useChat';
import { FilterType, SortType } from '@/types/sidebar';
import { getChatCounts, filterChats, searchChats, sortChats } from '@/utils/chatUtils';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  activeChatId?: string | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onToggle, 
  onNewChat, 
  onSelectChat, 
  activeChatId 
}) => {
  const { user, logout } = useAuth();
  const { chats = [], loading, } = useChat();
  
  // Local state
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Memoized computations
  const chatCounts = useMemo(() => getChatCounts(chats), [chats]);

  const processedChats = useMemo(() => {
    return chats
      // Apply filters
      .filter(chat => filterChats([chat], activeFilter).length > 0)
      // Apply search
      .filter(chat => searchChats([chat], searchTerm).length > 0)
      // Apply sorting
      .sort((a, b) => sortChats([a, b], sortBy).indexOf(a) - sortChats([a, b], sortBy).indexOf(b));
  }, [chats, activeFilter, searchTerm, sortBy]);
  // Callbacks
  const handleFilterChange = useCallback((filter: FilterType) => {
    setActiveFilter(filter);
  }, []);

  const handleSortChange = useCallback((value: string) => {
    setSortBy(value as SortType);
  }, []);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  const toggleFilters = useCallback(() => {
    setShowFilters(prev => !prev);
  }, []);

  // Animation variants
  const sidebarVariants = {
    open: { 
      width: 320, 
      x: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
    closed: { 
      width: 0, 
      x: -320,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
  };

  const contentVariants = {
    open: { 
      opacity: 1, 
      transition: { delay: 0.1, duration: 0.2 } 
    },
    closed: { 
      opacity: 0, 
      transition: { duration: 0.1 } 
    },
  };

  const toggleButtonVariants = {
    open: { left: 305 },
    closed: { left: 15 }
  };

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        initial={false}
        animate={isOpen ? 'open' : 'closed'}
        className="bg-background/95 backdrop-blur-xl border-r h-screen flex flex-col flex-shrink-0 relative z-30 overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              variants={contentVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col h-full p-4 overflow-hidden"
            >
              {/* Header */}
              <header className="mb-6 flex-shrink-0">
                <AILogo variant="default" />
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{chatCounts.total} conversations</span>
                  <span>{chatCounts.totalMessages} messages</span>
                </div>
              </header>
              
              {/* Quick Actions */}
              <div className="mb-4 flex-shrink-0">
                <SidebarNav onNewChat={onNewChat} />
              </div>

              {/* Search */}
              <div className="relative mb-4 flex-shrink-0">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="pl-10 pr-10"
                />
                {searchTerm && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearSearch}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </Button>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <Button
                  variant={showFilters ? "secondary" : "ghost"}
                  size="sm"
                  onClick={toggleFilters}
                  className="flex items-center gap-2"
                >
                  <Filter size={14} />
                  <span>Filters</span>
                  <ChevronDown 
                    size={14} 
                    className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} 
                  />
                </Button>
                
                <Select value={sortBy} onValueChange={handleSortChange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="alphabetical">A-Z</SelectItem>
                    <SelectItem value="mostActive">Most Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Filter Options */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mb-4 overflow-hidden flex-shrink-0"
                  >
                    <div className="space-y-2 p-3 bg-muted/50 rounded-lg border">
                      <FilterButton
                        type="all"
                        icon={MessageSquare}
                        label="All Chats"
                        count={chatCounts.total}
                        isActive={activeFilter === 'all'}
                        onClick={handleFilterChange}
                      />
                      <FilterButton
                        type="starred"
                        icon={Star}
                        label="Starred"
                        count={chatCounts.starred}
                        isActive={activeFilter === 'starred'}
                        onClick={handleFilterChange}
                      />
                      <FilterButton
                        type="recent"
                        icon={Clock}
                        label="Recent"
                        count={chatCounts.recent}
                        isActive={activeFilter === 'recent'}
                        onClick={handleFilterChange}
                      />
                      <FilterButton
                        type="archived"
                        icon={Archive}
                        label="Archived"
                        count={chatCounts.archived}
                        isActive={activeFilter === 'archived'}
                        onClick={handleFilterChange}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Results Summary */}
              {(searchTerm || activeFilter !== 'all') && (
                <div className="mb-3 px-2 flex-shrink-0">
                  <div className="text-xs text-muted-foreground flex items-center gap-2 flex-wrap">
                    <span>Found {processedChats.length} conversations</span>
                    {searchTerm && (
                      <Badge variant="secondary" className="text-xs">
                        "{searchTerm}"
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Chat History */}
              <div className="flex-1 overflow-hidden">
  {error ? (
    <div className="flex items-center justify-center h-32 text-destructive text-sm">
      <p>Error loading chats: {error?.message || "Unknown error"}</p>
    </div>
  ) : (
    <ChatHistoryList 
      chats={processedChats}
      isLoading={loading}
      onSelectChat={onSelectChat}
      activeChatId={activeChatId}
      searchTerm={searchTerm}
    />
  )}
</div>


              {/* User Menu */}
              {user && (
                <div className="mt-4 pt-4 flex-shrink-0">
                  <Separator className="mb-4" />
                  <UserMenu user={user} onLogout={logout} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>

      {/* Toggle Button */}
      <motion.div 
        className="fixed top-4 z-40"
        variants={toggleButtonVariants}
        animate={isOpen ? 'open' : 'closed'}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <Button
          onClick={onToggle}
          variant="outline"
          size="icon"
          className="w-10 h-10 bg-background/90 backdrop-blur-sm shadow-lg"
          aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
        >
          <motion.div 
            animate={{ rotate: isOpen ? 0 : 180 }}
            transition={{ duration: 0.2 }}
          >
            <PanelLeft size={18} />
          </motion.div>
        </Button>
      </motion.div>
    </>
  );
};