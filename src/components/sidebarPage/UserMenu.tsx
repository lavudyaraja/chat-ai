import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User } from '@supabase/supabase-js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, LogOut, LifeBuoy, User as UserIcon, DollarSign, ChevronRight } from 'lucide-react';
import { UserProfile } from './UserProfile';
import SettingsModal from '@/components/settings/SettingsModal';

interface UserMenuProps {
  user: User;
  onLogout: () => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({ user, onLogout }) => {
  const [showSettings, setShowSettings] = useState(false);

  const handleLogout = async () => {
    try {
      await onLogout();
    } catch (error) {
      console.error('Failed to logout:', error);
      // You might want to show a toast or error message here
    }
  };

  const handleSettingsOpen = () => {
    setShowSettings(true);
  };

  const handleSettingsClose = () => {
    setShowSettings(false);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <motion.div
            className="w-full"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.1 }}
          >
            <UserProfile user={user} />
          </motion.div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          sideOffset={5}
          align="end"
          className="w-64"
        >
          <DropdownMenuItem className="flex items-center gap-3 cursor-pointer">
            <UserIcon size={16} />
            <span>Account</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem className="flex items-center gap-3 cursor-pointer">
            <DollarSign size={16} />
            <span>Upgrade</span>
          </DropdownMenuItem>
          
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="flex items-center gap-3 cursor-pointer">
              <LifeBuoy size={16} />
              <span className="flex-1">Help</span>
              <ChevronRight size={16} />
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent sideOffset={5} className="w-48">
              <DropdownMenuItem className="cursor-pointer">
                Documentation
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Contact Support
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator />
          
          <DropdownMenuItem 
            onSelect={handleSettingsOpen}
            className="flex items-center gap-3 cursor-pointer"
          >
            <Settings size={16} />
            <span>Settings</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onSelect={handleLogout}
            className="flex items-center gap-3 text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400 cursor-pointer"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      
      <SettingsModal 
        isOpen={showSettings} 
        onClose={handleSettingsClose} 
      />
    </>
  );
};