import { useState } from 'react';
import { CreditCard, Smartphone, QrCode, Check } from 'lucide-react';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

interface PaymentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  price: string;
  onSuccess: () => void;
}

export function PaymentDialog({ isOpen, onClose, planName, price, onSuccess }: PaymentDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay'>('wechat');
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePay = () => {
    setIsPaying(true);
    // Simulate payment process
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setPaymentSuccess(false);
      }, 2000);
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        {!paymentSuccess ? (
          <>
            <DialogHeader>
              <DialogTitle>确认支付</DialogTitle>
              <DialogDescription>
                购买 {planName}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-3">
              {/* Price Display */}
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-sm text-muted-foreground mb-1">支付金额</p>
                <p className="text-3xl font-bold">¥{price}</p>
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-2">
                <Label>选择支付方式</Label>
                <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as 'wechat' | 'alipay')}>
                  <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-muted transition-colors">
                    <RadioGroupItem value="wechat" id="wechat" />
                    <Label htmlFor="wechat" className="flex items-center gap-2 cursor-pointer flex-1">
                      <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-white" />
                      </div>
                      <span>微信支付</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-muted transition-colors">
                    <RadioGroupItem value="alipay" id="alipay" />
                    <Label htmlFor="alipay" className="flex items-center gap-2 cursor-pointer flex-1">
                      <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-white" />
                      </div>
                      <span>支付宝</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* QR Code Display */}
              {!isPaying && (
                <div className="flex flex-col items-center justify-center py-2 space-y-2">
                  <div className="w-40 h-40 bg-muted rounded-lg flex items-center justify-center">
                    <QrCode className="w-20 h-20 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    请使用 {paymentMethod === 'wechat' ? '微信' : '支付宝'} 扫码支付
                  </p>
                </div>
              )}

              {/* Payment Processing */}
              {isPaying && (
                <div className="flex flex-col items-center justify-center py-6 space-y-3">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm text-muted-foreground">支付处理中...</p>
                </div>
              )}

              {/* Action Buttons */}
              {!isPaying && (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={onClose} className="flex-1">
                    取消
                  </Button>
                  <Button onClick={handlePay} className="flex-1">
                    确认支付
                  </Button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="py-6">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold">支付成功！</h3>
              <p className="text-sm text-muted-foreground">感谢您的购买</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}