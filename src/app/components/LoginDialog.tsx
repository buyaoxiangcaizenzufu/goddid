import { useState } from 'react';
import { Smartphone, QrCode } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface LoginDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export function LoginDialog({ isOpen, onClose, onLogin }: LoginDialogProps) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const sendCode = () => {
    setCodeSent(true);
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handlePhoneLogin = () => {
    if (phone && code) {
      onLogin();
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>登录</DialogTitle>
          <DialogDescription>
            选择你喜欢的方式登录或注册
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="phone" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="phone" className="gap-2">
              <Smartphone className="w-4 h-4" />
              手机登录
            </TabsTrigger>
            <TabsTrigger value="wechat" className="gap-2">
              <QrCode className="w-4 h-4" />
              微信登录
            </TabsTrigger>
          </TabsList>

          <TabsContent value="phone" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">手机号</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">验证码</Label>
              <div className="flex gap-2">
                <Input
                  id="code"
                  type="text"
                  placeholder="请输入验证码"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={sendCode}
                  disabled={!phone || countdown > 0}
                  className="shrink-0"
                >
                  {countdown > 0 ? `${countdown}秒` : codeSent ? '重新发送' : '发送验证码'}
                </Button>
              </div>
            </div>
            <Button onClick={handlePhoneLogin} className="w-full" disabled={!phone || !code}>
              登录
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              登录即表示同意服务条款和隐私政策
            </p>
          </TabsContent>

          <TabsContent value="wechat" className="space-y-4">
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <QrCode className="w-24 h-24 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">请使用微信扫码登录</p>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              登录即表示同意服务条款和隐私政策
            </p>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
