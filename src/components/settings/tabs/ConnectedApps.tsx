import React from "react";
import { Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TabProps } from "../SettingsModal";

const ConnectedAppsTab: React.FC<TabProps> = ({ settings, updateSetting }) => {
  return (
    <div className="space-y-6">
      {/* Connected Services */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Connected Services</h3>
        <div className="space-y-3">
          {[
            { 
              name: 'Google Drive', 
              icon: '📁', 
              connected: true, 
              description: 'Access and save files to Google Drive' 
            },
            { 
              name: 'Slack', 
              icon: '💬', 
              connected: false, 
              description: 'Send messages and updates to Slack channels' 
            },
            { 
              name: 'GitHub', 
              icon: '🐙', 
              connected: true, 
              description: 'Create issues and manage repositories' 
            },
            { 
              name: 'Notion', 
              icon: '📝', 
              connected: false, 
              description: 'Create and update Notion pages' 
            }
          ].map((app, index) => (
            <Card key={index}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{app.icon}</div>
                  <div>
                    <div className="text-sm font-medium">{app.name}</div>
                    <div className="text-xs text-muted-foreground">{app.description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {app.connected && (
                    <Badge variant="secondary">Connected</Badge>
                  )}
                  <Button 
                    variant={app.connected ? "destructive" : "default"} 
                    size="sm"
                  >
                    {app.connected ? 'Disconnect' : 'Connect'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Webhooks */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-sm">Webhooks</CardTitle>
          <Button size="sm">Add Webhook</Button>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Link2 size={32} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No webhooks configured</p>
            <p className="text-xs text-muted-foreground mt-1">
              Set up webhooks to receive real-time notifications
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConnectedAppsTab;
