import React from "react";
import { Download, Upload, Trash2, AlertTriangle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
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

const DataControlsTab: React.FC<TabProps> = ({ settings, updateSetting }) => {
  return (
    <div className="space-y-6">
      {/* Data Management */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Data Management</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="flex flex-col h-auto p-4">
            <Download size={20} className="text-blue-600 mb-2" />
            <span className="text-sm font-medium">Export Data</span>
            <span className="text-xs text-muted-foreground text-center">
              Download all your conversations
            </span>
          </Button>

          <Button variant="outline" className="flex flex-col h-auto p-4">
            <Upload size={20} className="text-green-600 mb-2" />
            <span className="text-sm font-medium">Import Data</span>
            <span className="text-xs text-muted-foreground text-center">
              Restore from backup
            </span>
          </Button>
        </div>
      </div>

      {/* Privacy Controls */}
      <div className="space-y-1 border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-3">Privacy</h3>
        <ToggleSwitch
          checked={settings.privacy.analytics}
          onCheckedChange={(checked) => updateSetting('privacy.analytics', checked)}
          label="Usage Analytics"
          description="Help improve the service by sharing anonymous usage data"
        />
        <ToggleSwitch
          checked={settings.privacy.crashReports}
          onCheckedChange={(checked) => updateSetting('privacy.crashReports', checked)}
          label="Crash Reports"
          description="Automatically send crash reports to help fix bugs"
        />
        <ToggleSwitch
          checked={settings.privacy.improvement}
          onCheckedChange={(checked) => updateSetting('privacy.improvement', checked)}
          label="Model Improvement"
          description="Allow your conversations to help train better AI models"
        />
      </div>

      {/* Danger Zone */}
      <div className="space-y-4 border-t border-destructive/20 pt-6">
        <h3 className="text-sm font-medium text-destructive flex items-center gap-2">
          <AlertTriangle size={16} />
          Danger Zone
        </h3>
        <Button variant="destructive" size="sm">
          <Trash2 size={16} className="mr-2" />
          Delete All Data
        </Button>
      </div>
    </div>
  );
};

export default DataControlsTab;
