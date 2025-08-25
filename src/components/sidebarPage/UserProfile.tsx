import React from 'react';
import { User } from '@supabase/supabase-js';
import { ChevronsUpDown } from 'lucide-react';

interface UserProfileProps {
  user: User;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';
  const userEmail = user.email || 'No email provided';
  
  // Generate avatar URL with fallback
  const avatarUrl = user.user_metadata?.avatar_url || 
    `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=random&color=fff`;

  return (
    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors cursor-pointer">
      <img
        src={avatarUrl}
        alt={userName}
        className="w-9 h-9 rounded-md object-cover"
        onError={(e) => {
          // Fallback if avatar image fails to load
          const target = e.target as HTMLImageElement;
          target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=6366f1&color=fff`;
        }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
          {userName}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {userEmail}
        </p>
      </div>
      <ChevronsUpDown size={16} className="text-slate-500 flex-shrink-0" />
    </div>
  );
};

export default UserProfile;