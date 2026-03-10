import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface QuotaConfirmDialogProps {
  isOpen: boolean;
  onClose: (open: boolean) => void;
  onConfirm: () => void;
  videoTitle?: string;
  remainingQuota: number;
}

export function QuotaConfirmDialog({ 
  isOpen, 
  onClose, 
  onConfirm,
  videoTitle = '推荐视频',
  remainingQuota
}: QuotaConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>开始解析新视频？</AlertDialogTitle>
          <AlertDialogDescription className="space-y-3">
            <div className="font-medium text-foreground">
              {videoTitle}
            </div>
            <div className="text-sm">
              继续观看将消耗 <span className="font-semibold text-primary">1 个</span> 视频解析额度
            </div>
            <div className="text-sm text-muted-foreground">
              剩余额度：<span className="font-semibold">{remainingQuota}</span> 个
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirm}>
            确认解析
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}