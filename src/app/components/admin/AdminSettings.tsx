import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Save, Database, Bell, Shield, Palette } from 'lucide-react';
import { toast } from 'sonner';

export function AdminSettings() {
  const [settings, setSettings] = useState({
    // System settings
    siteName: 'AI视频学习工具',
    siteUrl: 'https://example.com',
    supportEmail: 'support@example.com',
    
    // Features
    enableRegistration: true,
    enableVideoImport: true,
    enableAIChat: true,
    
    // Pricing
    freeQuota: 10,
    packPrice: 20,
    packQuota: 10,
    monthlyPrice: 100,
    
    // Notifications
    emailNotifications: true,
    feedbackNotifications: true,
    orderNotifications: true,
    
    // AI Settings
    aiModel: 'gpt-4',
    aiTemperature: 0.7,
    aiMaxTokens: 2000,
  });

  const handleSave = () => {
    console.log('Saving settings:', settings);
    toast.success('设置已保存');
  };

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold">系统设置</h2>
        <p className="text-muted-foreground mt-1">配置系统的各项参数和功能</p>
      </div>

      {/* Basic Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-primary" />
            <CardTitle>基础设置</CardTitle>
          </div>
          <CardDescription>配置网站的基本信息</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="site-name">网站名称</Label>
              <Input
                id="site-name"
                value={settings.siteName}
                onChange={(e) => updateSetting('siteName', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="site-url">网站地址</Label>
              <Input
                id="site-url"
                value={settings.siteUrl}
                onChange={(e) => updateSetting('siteUrl', e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="support-email">客服邮箱</Label>
              <Input
                id="support-email"
                type="email"
                value={settings.supportEmail}
                onChange={(e) => updateSetting('supportEmail', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Switches */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary" />
            <CardTitle>功能开关</CardTitle>
          </div>
          <CardDescription>控制各项功能的启用状态</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>用户注册</Label>
              <p className="text-sm text-muted-foreground">允许新用户注册账号</p>
            </div>
            <Switch
              checked={settings.enableRegistration}
              onCheckedChange={(checked) => updateSetting('enableRegistration', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>视频导入</Label>
              <p className="text-sm text-muted-foreground">允许用户导入新视频</p>
            </div>
            <Switch
              checked={settings.enableVideoImport}
              onCheckedChange={(checked) => updateSetting('enableVideoImport', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>AI对话</Label>
              <p className="text-sm text-muted-foreground">启用AI助手功能</p>
            </div>
            <Switch
              checked={settings.enableAIChat}
              onCheckedChange={(checked) => updateSetting('enableAIChat', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Pricing Settings */}
      <Card>
        <CardHeader>
          <CardTitle>定价配置</CardTitle>
          <CardDescription>设置各个套餐的价格和额度</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="free-quota">免费试用额度（次数）</Label>
            <Input
              id="free-quota"
              type="number"
              value={settings.freeQuota}
              onChange={(e) => updateSetting('freeQuota', parseInt(e.target.value))}
            />
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pack-price">按次购买价格（元）</Label>
              <Input
                id="pack-price"
                type="number"
                value={settings.packPrice}
                onChange={(e) => updateSetting('packPrice', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pack-quota">按次购买额度（次数）</Label>
              <Input
                id="pack-quota"
                type="number"
                value={settings.packQuota}
                onChange={(e) => updateSetting('packQuota', parseInt(e.target.value))}
              />
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="monthly-price">月卡价格（元）</Label>
            <Input
              id="monthly-price"
              type="number"
              value={settings.monthlyPrice}
              onChange={(e) => updateSetting('monthlyPrice', parseInt(e.target.value))}
            />
            <p className="text-sm text-muted-foreground">月卡用户享有无限次使用</p>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            <CardTitle>通知设置</CardTitle>
          </div>
          <CardDescription>配置系统通知的发送规则</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>邮件通知</Label>
              <p className="text-sm text-muted-foreground">发送邮件通知给用户</p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>反馈通知</Label>
              <p className="text-sm text-muted-foreground">用户提交反馈时通知管理员</p>
            </div>
            <Switch
              checked={settings.feedbackNotifications}
              onCheckedChange={(checked) => updateSetting('feedbackNotifications', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>订单通知</Label>
              <p className="text-sm text-muted-foreground">新订单支付时通知管理员</p>
            </div>
            <Switch
              checked={settings.orderNotifications}
              onCheckedChange={(checked) => updateSetting('orderNotifications', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* AI Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <CardTitle>AI配置</CardTitle>
          </div>
          <CardDescription>配置AI助手的参数</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ai-model">AI模型</Label>
            <Input
              id="ai-model"
              value={settings.aiModel}
              onChange={(e) => updateSetting('aiModel', e.target.value)}
              placeholder="gpt-4"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ai-temperature">Temperature</Label>
              <Input
                id="ai-temperature"
                type="number"
                step="0.1"
                min="0"
                max="2"
                value={settings.aiTemperature}
                onChange={(e) => updateSetting('aiTemperature', parseFloat(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ai-max-tokens">Max Tokens</Label>
              <Input
                id="ai-max-tokens"
                type="number"
                value={settings.aiMaxTokens}
                onChange={(e) => updateSetting('aiMaxTokens', parseInt(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg" className="gap-2">
          <Save className="w-4 h-4" />
          保存设置
        </Button>
      </div>
    </div>
  );
}
