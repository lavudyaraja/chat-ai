"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Settings,
  Bell,
  Palette,
  Link2,
  DatabaseZap,
  ShieldCheck,
  User,
  Save,
  RotateCcw,
  Check,
  RefreshCw
} from "lucide-react";

// shadcn/ui imports
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Tab components
import GeneralTab from "./tabs/General";
import NotificationsTab from "./tabs/Notifications";
import PersonalizationTab from "./tabs/Personalization";
import ConnectedAppsTab from "./tabs/ConnectedApps";
import DataControlsTab from "./tabs/DataControls";
import SecurityTab from "./tabs/Security";
import AccountTab from "./tabs/Account";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export type SettingsTab =
  | "General"
  | "Notifications"
  | "Personalization"
  | "Connected apps"
  | "Data controls"
  | "Security"
  | "Account";

export interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  language: string;
  fontSize: number;
  animations: boolean;
  soundEnabled: boolean;
  notifications: {
    desktop: boolean;
    email: boolean;
    marketing: boolean;
    updates: boolean;
  };
  privacy: {
    analytics: boolean;
    crashReports: boolean;
    improvement: boolean;
  };
  ai: {
    model: string;
    temperature: number;
    maxTokens: number;
    streaming: boolean;
  };
}

export interface TabProps {
  settings: SettingsState;
  updateSetting: (path: string, value: any) => void;
}

interface TabConfig {
  name: SettingsTab;
  icon: React.ReactNode;
  description: string;
  component: React.ComponentType<TabProps>;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>("General");
  const [hasChanges, setHasChanges] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const [settings, setSettings] = useState<SettingsState>({
    theme: 'system',
    language: 'en',
    fontSize: 14,
    animations: true,
    soundEnabled: true,
    notifications: {
      desktop: true,
      email: false,
      marketing: false,
      updates: true,
    },
    privacy: {
      analytics: true,
      crashReports: true,
      improvement: false,
    },
    ai: {
      model: 'claude-3-sonnet',
      temperature: 0.7,
      maxTokens: 4096,
      streaming: true,
    }
  });

  const settingsTabs: TabConfig[] = [
    { 
      name: "General", 
      icon: <Settings size={18} />, 
      description: "App preferences and display settings",
      component: GeneralTab
    },
    { 
      name: "Notifications", 
      icon: <Bell size={18} />, 
      description: "Manage notification preferences",
      component: NotificationsTab
    },
    { 
      name: "Personalization", 
      icon: <Palette size={18} />, 
      description: "Customize your experience",
      component: PersonalizationTab
    },
    { 
      name: "Connected apps", 
      icon: <Link2 size={18} />, 
      description: "Third-party integrations",
      component: ConnectedAppsTab
    },
    { 
      name: "Data controls", 
      icon: <DatabaseZap size={18} />, 
      description: "Manage your data and privacy",
      component: DataControlsTab
    },
    { 
      name: "Security", 
      icon: <ShieldCheck size={18} />, 
      description: "Account security and authentication",
      component: SecurityTab
    },
    { 
      name: "Account", 
      icon: <User size={18} />, 
      description: "Profile and subscription settings",
      component: AccountTab
    },
  ];

  const updateSetting = (path: string, value: any) => {
    const keys = path.split('.');
    const newSettings = { ...settings };
    let current = newSettings as any;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setSettings(newSettings);
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setHasChanges(false);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleReset = () => {
    setSettings({
      theme: 'system',
      language: 'en',
      fontSize: 14,
      animations: true,
      soundEnabled: true,
      notifications: {
        desktop: true,
        email: false,
        marketing: false,
        updates: true,
      },
      privacy: {
        analytics: true,
        crashReports: true,
        improvement: false,
      },
      ai: {
        model: 'claude-3-sonnet',
        temperature: 0.7,
        maxTokens: 4096,
        streaming: true,
      }
    });
    setHasChanges(true);
  };

  const ActiveTabComponent = settingsTabs.find(tab => tab.name === activeTab)?.component;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl h-[85vh] max-h-[900px] p-0 gap-0">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between p-6 border-b bg-gradient-to-r from-muted/50 to-muted">
          <div className="flex items-center gap-3">
            <motion.div
              className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white"
              whileHover={{ rotate: 5, scale: 1.05 }}
            >
              <Settings size={20} />
            </motion.div>
            <div>
              <DialogTitle className="text-lg font-semibold">Settings</DialogTitle>
              <p className="text-xs text-muted-foreground">
                Customize your Dianops experience
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Save Status */}
            <AnimatePresence>
              {showSaveSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex items-center gap-2 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-sm"
                >
                  <Check size={14} />
                  <span>Saved</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DialogHeader>

        {/* Body */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar Tabs */}
          <aside className="w-80 border-r bg-muted/20">
            <div className="p-4 space-y-1 overflow-y-auto h-full">
              {settingsTabs.map((tab) => (
                <motion.button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm rounded-xl transition-all ${
                    activeTab === tab.name
                      ? "bg-background text-foreground font-medium shadow-sm border"
                      : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
                  }`}
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className={`${activeTab === tab.name ? 'text-primary' : 'text-muted-foreground'}`}>
                    {tab.icon}
                  </div>
                  <div className="flex-1">
                    <div>{tab.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {tab.description}
                    </div>
                  </div>
                  {activeTab === tab.name && (
                    <motion.div
                      layoutId="activeTab"
                      className="w-1 h-8 bg-primary rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6">
            {/* Tab Header */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-6"
            >
              <h2 className="text-xl font-semibold mb-2">{activeTab}</h2>
              <p className="text-sm text-muted-foreground">
                {settingsTabs.find(tab => tab.name === activeTab)?.description}
              </p>
            </motion.div>

            {/* Tab Content */}
            <motion.div
              key={activeTab + "-content"}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {ActiveTabComponent && (
                <ActiveTabComponent 
                  settings={settings} 
                  updateSetting={updateSetting} 
                />
              )}
            </motion.div>
          </main>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-muted/20">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {hasChanges && (
              <>
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                <span>You have unsaved changes</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={handleReset}
              disabled={isLoading}
              size="sm"
            >
              <RotateCcw size={14} className="mr-2" />
              Reset to Defaults
            </Button>

            <Button
              onClick={handleSave}
              disabled={!hasChanges || isLoading}
              size="sm"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <RefreshCw size={14} />
                </motion.div>
              ) : (
                <Save size={14} className="mr-2" />
              )}
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SettingsModal;
