import React from "react";
import { Sparkles, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TabProps } from "@/components/settings/SettingsModal";

const AccountTab: React.FC<TabProps> = ({ settings, updateSetting }) => {
  return (
    <div className="space-y-6">
      {/* Profile Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="John" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john.doe@example.com" />
          </div>
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Sparkles size={16} className="text-blue-600" />
            Pro Plan
            <Badge>Active</Badge>
          </CardTitle>
          <CardDescription>
            Unlimited conversations, priority support, and early access to new features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Next billing: March 15, 2024</span>
            <Button variant="outline" size="sm">Manage Billing</Button>
          </div>
        </CardContent>
      </Card>

      {/* API Access */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">API Access</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
            <div>
              <div className="text-sm font-medium">API Key</div>
              <div className="text-xs text-muted-foreground font-mono">
                sk-•••••••••••••••••••••••••••••••••
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Copy size={14} />
              </Button>
              <Button variant="ghost" size="sm">
                <RefreshCw size={14} />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountTab;
