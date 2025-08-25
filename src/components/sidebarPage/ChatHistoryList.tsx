"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import { 
  MessageSquare, 
  MoreHorizontal, 
  Archive, 
  Trash2, 
  Edit3, 
  Pin, 
  Star,
  Clock,
  User,
  Bot,
  Search,
  Hash,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChatHistoryListProps,
  ChatItemProps,
  Chat,
  Message
} from "@/types/chat"
// Types


const ChatItem: React.FC<ChatItemProps> = ({
  chat,
  isActive,
  searchTerm,
  onSelect,
  onDelete,
  onArchive,
  onRename,
  onPin,
  onStar
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(chat.title);
  const [showPreview, setShowPreview] = useState(false);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const handleRename = () => {
    if (editTitle.trim() && editTitle !== chat.title) {
      onRename?.(editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRename();
    } else if (e.key === 'Escape') {
      setEditTitle(chat.title);
      setIsEditing(false);
    }
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight) return text;
    
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === highlight.toLowerCase() ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800/50 text-inherit rounded px-0.5">
          {part}
        </mark>
      ) : part
    );
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const getChatIcon = () => {
    if (chat.type === 'assistant') return <Bot className="h-3.5 w-3.5 text-blue-500" />;
    if (chat.type === 'user') return <User className="h-3.5 w-3.5 text-green-500" />;
    return <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />;
  };

  return (
    <div
      className={`group relative rounded-lg transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] ${
        isActive
          ? "bg-primary/10 border border-primary/20 shadow-sm"
          : "hover:bg-accent border border-transparent"
      }`}
    >
      {/* Chat Item Content */}
      <div className="flex items-start gap-3 p-3">
        {/* Chat Icon & Status */}
        <div className="relative flex-shrink-0 mt-0.5">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:rotate-6 ${
              isActive 
                ? 'bg-primary/20' 
                : 'bg-muted group-hover:bg-muted/80'
            }`}
          >
            {getChatIcon()}
          </div>
          
          {/* Status Indicators */}
          <div className="absolute -top-1 -right-1 flex gap-1">
            {chat.isPinned && (
              <div className="w-3 h-3 bg-orange-500 rounded-full flex items-center justify-center animate-pulse">
                <Pin className="h-2 w-2 text-white" />
              </div>
            )}
            {chat.isStarred && (
              <div className="w-3 h-3 bg-yellow-500 rounded-full flex items-center justify-center animate-pulse">
                <Star className="h-2 w-2 text-white" />
              </div>
            )}
          </div>
        </div>

        {/* Chat Content */}
        <div className="flex-1 min-w-0 cursor-pointer" onClick={onSelect}>
          {/* Title */}
          {isEditing ? (
            <Input
              ref={editInputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleRename}
              onKeyDown={handleKeyDown}
              className="h-8 text-sm font-medium"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <h3 className="text-sm font-medium text-foreground truncate group-hover:text-foreground/90 transition-colors">
              {highlightText(chat.title, searchTerm || '')}
            </h3>
          )}

          {/* Preview Text */}
          {chat.preview && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 group-hover:text-muted-foreground/80 transition-colors">
              {highlightText(chat.preview, searchTerm || '')}
            </p>
          )}

          {/* Metadata */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{formatDate(chat.updated_at || chat.created_at)}</span>
              </div>
              
              {chat.messageCount && (
                <div className="flex items-center gap-1">
                  <Hash className="h-3 w-3" />
                  <span>{chat.messageCount}</span>
                </div>
              )}

              {chat.tags && chat.tags.length > 0 && (
                <div className="flex gap-1">
                  {chat.tags.slice(0, 2).map((tag, index) => (
                    <span
                      key={index}
                      className="px-1.5 py-0.5 bg-secondary rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowPreview(!showPreview);
                }}
                className="h-6 w-6 p-0 hover:scale-110 transition-transform"
              >
                {showPreview ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => e.stopPropagation()}
                    className="h-6 w-6 p-0 hover:scale-110 transition-transform"
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className="w-48"
                  onClick={(e) => e.stopPropagation()}
                  align="end"
                >
                  <DropdownMenuItem onClick={() => setIsEditing(true)}>
                    <Edit3 className="mr-2 h-4 w-4" />
                    <span>Rename</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={onPin}>
                    <Pin className="mr-2 h-4 w-4" />
                    <span>{chat.isPinned ? 'Unpin' : 'Pin'}</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={onStar}>
                    <Star className="mr-2 h-4 w-4" />
                    <span>{chat.isStarred ? 'Unstar' : 'Star'}</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy Link</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    <span>Open in New Tab</span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem onClick={onArchive}>
                    <Archive className="mr-2 h-4 w-4" />
                    <span>{chat.archived ? 'Unarchive' : 'Archive'}</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Extended Preview */}
      {showPreview && chat.messages && (
        <div className="border-t border-border px-3 py-2 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {chat.messages.slice(-3).map((message, index) => (
              <div key={index} className="text-xs">
                <div className="flex items-center gap-2 mb-1">
                  {message.role === 'assistant' ? (
                    <Bot className="h-3 w-3 text-blue-500" />
                  ) : (
                    <User className="h-3 w-3 text-green-500" />
                  )}
                  <span className="font-medium capitalize text-muted-foreground">
                    {message.role}
                  </span>
                </div>
                <p className="text-muted-foreground ml-5 line-clamp-2">
                  {message.content.substring(0, 120)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Indicator */}
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full transition-all duration-300" />
      )}
    </div>
  );
};

const LoadingSkeleton = () => (
  <div className="space-y-3 p-2">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className="flex items-start gap-3 p-3 rounded-lg animate-pulse"
        style={{ animationDelay: `${i * 100}ms` }}
      >
        <div className="w-8 h-8 bg-muted rounded-lg" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted rounded" />
          <div className="h-3 bg-muted rounded w-3/4" />
          <div className="flex gap-2">
            <div className="h-2 bg-muted rounded w-16" />
            <div className="h-2 bg-muted rounded w-12" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const EmptyState = ({ searchTerm }: { searchTerm?: string }) => (
  <div className="flex flex-col items-center justify-center h-full py-12 px-6 text-center animate-in fade-in duration-500">
    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4 hover:rotate-12 transition-transform duration-500">
      {searchTerm ? (
        <Search className="h-6 w-6 text-muted-foreground" />
      ) : (
        <MessageSquare className="h-6 w-6 text-muted-foreground" />
      )}
    </div>
    
    <h3 className="text-sm font-medium text-muted-foreground mb-2">
      {searchTerm ? 'No matching conversations' : 'No conversations yet'}
    </h3>
    
    <p className="text-xs text-muted-foreground max-w-48">
      {searchTerm 
        ? `No chats found matching "${searchTerm}". Try adjusting your search.`
        : 'Start a new conversation to see your chat history here.'
      }
    </p>

    {!searchTerm && (
      <div className="mt-4 px-4 py-2 bg-primary/10 text-primary rounded-lg text-xs font-medium animate-in slide-in-from-bottom-2 duration-300 delay-300">
        💡 Tip: Click "New Chat" to get started
      </div>
    )}
  </div>
);

export const ChatHistoryList: React.FC<ChatHistoryListProps> = ({
  chats,
  isLoading,
  onSelectChat,
  activeChatId,
  searchTerm,
  onDeleteChat,
  onArchiveChat,
  onRenameChat,
  onPinChat,
  onStarChat
}) => {
  const parentRef = useRef<HTMLDivElement>(null);

  // Separate pinned and regular chats
  const { pinnedChats, regularChats } = useMemo(() => {
    const pinned = chats.filter(chat => chat.isPinned);
    const regular = chats.filter(chat => !chat.isPinned);
    
    return {
      pinnedChats: pinned,
      regularChats: regular
    };
  }, [chats]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (chats.length === 0) {
    return <EmptyState searchTerm={searchTerm} />;
  }

  return (
    <div 
      ref={parentRef} 
      className="flex-1 overflow-y-auto px-2 -mx-2 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent"
    >
      <div className="space-y-2 pb-4 animate-in fade-in duration-300">
        {/* Pinned Chats Section */}
        {pinnedChats.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 px-2 py-1 mb-2 animate-in slide-in-from-left-2 duration-300">
              <Pin className="h-3 w-3 text-orange-500" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Pinned ({pinnedChats.length})
              </span>
            </div>
            
            <div>
              {pinnedChats.map((chat, index) => (
                <div
                  key={chat.id}
                  className="mb-2 animate-in slide-in-from-left-1 duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ChatItem
                    chat={chat}
                    isActive={activeChatId === chat.id}
                    searchTerm={searchTerm}
                    onSelect={() => onSelectChat(chat.id)}
                    onDelete={() => onDeleteChat?.(chat.id)}
                    onArchive={() => onArchiveChat?.(chat.id)}
                    onRename={(newTitle) => onRenameChat?.(chat.id, newTitle)}
                    onPin={() => onPinChat?.(chat.id)}
                    onStar={() => onStarChat?.(chat.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Chats Section */}
        {regularChats.length > 0 && (
          <div>
            {pinnedChats.length > 0 && (
              <div className="flex items-center gap-2 px-2 py-1 mb-2 animate-in slide-in-from-left-2 duration-300">
                <MessageSquare className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Recent ({regularChats.length})
                </span>
              </div>
            )}
            
            <div>
              {regularChats.map((chat, index) => (
                <div
                  key={chat.id}
                  className="mb-2 animate-in slide-in-from-left-1 duration-300"
                  style={{ animationDelay: `${(pinnedChats.length + index) * 50}ms` }}
                >
                  <ChatItem
                    chat={chat}
                    isActive={activeChatId === chat.id}
                    searchTerm={searchTerm}
                    onSelect={() => onSelectChat(chat.id)}
                    onDelete={() => onDeleteChat?.(chat.id)}
                    onArchive={() => onArchiveChat?.(chat.id)}
                    onRename={(newTitle) => onRenameChat?.(chat.id, newTitle)}
                    onPin={() => onPinChat?.(chat.id)}
                    onStar={() => onStarChat?.(chat.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};