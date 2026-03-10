import { useState } from 'react';
import { Copy, Check, Share2, Link2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  videoTitle: string;
}

export function ShareDialog({ isOpen, onClose, videoTitle }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `https://ai-video-study.com/share/${Math.random().toString(36).substr(2, 9)}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            分享视频学习页面
          </DialogTitle>
          <DialogDescription>
            分享你的学习成果给他人（只读模式）
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Video Title */}
          <div className="bg-muted rounded-lg p-4">
            <p className="text-sm font-medium">{videoTitle}</p>
          </div>

          {/* Share URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium">分享链接</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Link2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={shareUrl}
                  readOnly
                  className="pl-9"
                />
              </div>
              <Button
                variant={copied ? 'default' : 'outline'}
                size="icon"
                onClick={copyToClipboard}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Share Info */}
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 space-y-2">
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
              分享页面包含：
            </p>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                视频播放器
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                结构化片段
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                逐字稿
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                你的笔记和 AI 对话
              </li>
            </ul>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <span className="font-medium">注意：</span>
              分享页面为只读模式，访问者无法编辑或评论
            </p>
          </div>

          {/* Actions */}
          <Button onClick={onClose} className="w-full">
            完成
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
