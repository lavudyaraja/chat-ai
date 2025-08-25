import React from "react";
import { Info } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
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

const NotificationsTab: React.FC<TabProps> = ({ settings, updateSetting }) => {
  return (
    <div className="space-y-6">
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Some notifications may require browser permissions to work properly.
        </AlertDescription>
      </Alert>

      <div className="space-y-1">
        <ToggleSwitch
          checked={settings.notifications.desktop}
          onCheckedChange={(checked) => updateSetting('notifications.desktop', checked)}
          label="Desktop Notifications"
          description="Show notifications when the app is minimized"
        />
        <ToggleSwitch
          checked={settings.notifications.email}
          onCheckedChange={(checked) => updateSetting('notifications.email', checked)}
          label="Email Notifications"
          description="Receive important updates via email"
        />
        <ToggleSwitch
          checked={settings.notifications.updates}
          onCheckedChange={(checked) => updateSetting('notifications.updates', checked)}
          label="Product Updates"
          description="Notifications about new features and improvements"
        />
        <ToggleSwitch
          checked={settings.notifications.marketing}
          onCheckedChange={(checked) => updateSetting('notifications.marketing', checked)}
          label="Marketing Communications"
          description="Tips, tutorials, and promotional content"
        />
      </div>
    </div>
  );
};

export default NotificationsTab;
