import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { TabProps } from "../SettingsModal";

const ToggleSwitch: React.FC<{
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  description?: string;
}> = ({ checked, onCheckedChange, label, description }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex-1">
      <Label className="text-sm font-medium">{label}</Label>
      {description && (
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      )}
    </div>
    <Switch checked={checked} onCheckedChange={onCheckedChange} />
  </div>
);

const GeneralTab: React.FC<TabProps> = ({ settings, updateSetting }) => {
  return (
    <div className="space-y-6">
      {/* Theme Selection */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium">Theme</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'light', label: 'Light', icon: <Sun size={16} /> },
            { value: 'dark', label: 'Dark', icon: <Moon size={16} /> },
            { value: 'system', label: 'System', icon: <Monitor size={16} /> }
          ].map((theme) => (
            <motion.button
              key={theme.value}
              onClick={() => updateSetting('theme', theme.value)}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                settings.theme === theme.value
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-border/80'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`${settings.theme === theme.value ? 'text-primary' : 'text-muted-foreground'}`}>
                {theme.icon}
              </div>
              <span className={`text-xs font-medium ${
                settings.theme === theme.value 
                  ? 'text-primary' 
                  : 'text-foreground'
              }`}>
                {theme.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Language</Label>
        <Select value={settings.language} onValueChange={(value) => updateSetting('language', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">🇺🇸 English</SelectItem>
            <SelectItem value="es">🇪🇸 Español</SelectItem>
            <SelectItem value="fr">🇫🇷 Français</SelectItem>
            <SelectItem value="de">🇩🇪 Deutsch</SelectItem>
            <SelectItem value="ja">🇯🇵 日本語</SelectItem>
            <SelectItem value="zh">🇨🇳 中文</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Font Size</Label>
        <div className="space-y-2">
          <Slider
            value={[settings.fontSize]}
            onValueChange={([value]) => updateSetting('fontSize', value)}
            min={12}
            max={18}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Small</span>
            <span>{settings.fontSize}px</span>
            <span>Large</span>
          </div>
        </div>
      </div>

      {/* Toggle Settings */}
      <div className="space-y-1 border-t border-border pt-6">
        <ToggleSwitch
          checked={settings.animations}
          onCheckedChange={(checked) => updateSetting('animations', checked)}
          label="Enable Animations"
          description="Smooth transitions and effects throughout the app"
        />
        <ToggleSwitch
          checked={settings.soundEnabled}
          onCheckedChange={(checked) => updateSetting('soundEnabled', checked)}
          label="Sound Effects"
          description="Audio feedback for notifications and actions"
        />
      </div>
    </div>
  );
};

export default GeneralTab;
