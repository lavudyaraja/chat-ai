import React from "react";
import { Key, Smartphone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TabProps } from "../SettingsModal";

const SecurityTab: React.FC<TabProps> = ({ settings, updateSetting }) => {
  return (
    <div className="space-y-6">
      {/* Password */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Password</CardTitle>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="w-full justify-start">
            <Key size={16} className="mr-2" />
            <div className="text-left">
              <div className="text-sm font-medium">Change Password</div>
              <div className="text-xs text-muted-foreground">Last changed 3 months ago</div>
            </div>
          </Button>
        </CardContent>
      </Card>

      {/* Two-Factor Authentication */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Two-Factor Authentication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone size={16} className="text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">Authenticator App</div>
                <div className="text-xs text-muted-foreground">Not configured</div>
              </div>
            </div>
            <Button size="sm">Enable</Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Active Sessions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { device: 'MacBook Pro', location: 'New York, US', current: true },
            { device: 'iPhone 15', location: 'New York, US', current: false },
            { device: 'Chrome Browser', location: 'London, UK', current: false }
          ].map((session, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <Globe size={16} className="text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium flex items-center gap-2">
                    {session.device}
                    {session.current && (
                      <Badge variant="secondary" className="text-xs">Current</Badge>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">{session.location}</div>
                </div>
              </div>
              {!session.current && (
                <Button variant="ghost" size="sm" className="text-destructive">
                  Revoke
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default SecurityTab;
