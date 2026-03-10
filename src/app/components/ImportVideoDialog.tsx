import { useState } from 'react';
import { Youtube, Video, Link2, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ImportVideoDialogProps {
  onImport: (url: string, platform: string) => void;
}

export function ImportVideoDialog({ onImport }: ImportVideoDialogProps) {
  const [url, setUrl] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleImport = (platform: string) => {
    if (!url.trim()) return;
    onImport(url, platform);
    setUrl('');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <Upload className="w-5 h-5" />
          导入视频
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>导入视频</DialogTitle>
          <DialogDescription>
            支持 YouTube 和 Bilibili 视频链接，最长支持 3 小时视频
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="youtube" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="youtube" className="gap-2">
              <Youtube className="w-4 h-4" />
              YouTube
            </TabsTrigger>
            <TabsTrigger value="bilibili" className="gap-2">
              <Video className="w-4 h-4" />
              Bilibili
            </TabsTrigger>
          </TabsList>

          <TabsContent value="youtube" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="youtube-url">YouTube 视频链接</Label>
              <div className="relative">
                <Link2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="youtube-url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="bg-muted rounded-lg p-3 text-sm text-muted-foreground">
              <p>系统将自动生成：</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>视频逐字稿</li>
                <li>双语字幕</li>
                <li>视频结构化片段</li>
                <li>AI 学习助手</li>
              </ul>
            </div>
            <Button onClick={() => handleImport('youtube')} className="w-full">
              开始解析
            </Button>
          </TabsContent>

          <TabsContent value="bilibili" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bilibili-url">Bilibili 视频链接</Label>
              <div className="relative">
                <Link2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="bilibili-url"
                  placeholder="https://www.bilibili.com/video/..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="bg-muted rounded-lg p-3 text-sm text-muted-foreground">
              <p>系统将自动生成：</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>视频逐字稿</li>
                <li>双语字幕</li>
                <li>视频结构化片段</li>
                <li>AI 学习助手</li>
              </ul>
            </div>
            <Button onClick={() => handleImport('bilibili')} className="w-full">
              开始解析
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
