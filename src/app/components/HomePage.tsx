import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Languages, Sparkles, MessageCircle, Plus, Send } from 'lucide-react';

interface HomePageProps {
  onImport: (url: string, platform: string) => void;
  onNavigate: (page: 'home' | 'video' | 'library' | 'pricing' | 'admin') => void;
}

export function HomePage({ onImport, onNavigate }: HomePageProps) {
  const [inputValue, setInputValue] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim()) {
      // Detect platform based on URL
      let platform = 'youtube';
      if (inputValue.includes('bilibili.com')) {
        platform = 'bilibili';
      }
      onImport(inputValue, platform);
      setInputValue('');
      // Reset height after submit
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.style.height = 'auto';
        }
      }, 0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    adjustTextareaHeight();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local URL for the uploaded video
      const videoUrl = URL.createObjectURL(file);
      onImport(videoUrl, 'local');
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <main className="container mx-auto px-4 py-24">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            视频学习助手GodDid
          </h1>
          <p className="text-xl md:text-2xl text-primary">
            10倍提升学习效率，让你学习犹如神助，随时AI对话，笔记云同步
          </p>
        </div>

        {/* Input Section */}
        <div className="mb-16">
          <div className="relative bg-muted/50 rounded-2xl p-4 mb-8">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="在此粘贴视频链接，支持批量输入（shift+enter换行，enter提交）..."
              className="w-full bg-transparent border-0 outline-none resize-none min-h-[50px] text-base placeholder:text-muted-foreground/60"
              rows={2}
            />
            <div className="flex items-center justify-end gap-2 mt-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={handleAddClick}
                className="rounded-full h-10 w-10"
              >
                <Plus className="w-5 h-5" />
              </Button>
              <Button
                size="icon"
                onClick={handleSubmit}
                disabled={!inputValue.trim()}
                className="rounded-full h-10 w-10"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card border rounded-2xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Languages className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">语音转译、文字翻译</h3>
                  <p className="text-sm text-muted-foreground">
                    多语言转译，双语对照
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border rounded-2xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">自动结构化片段</h3>
                  <p className="text-sm text-muted-foreground">
                    快速定位关键内容
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border rounded-2xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">AI 助手随时对话</h3>
                  <p className="text-sm text-muted-foreground">
                    随时提问深入理解
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground border-t pt-8">
          © 2026 GodDid. 让视频学习犹如神助，轻松搞定视频
          {/* Hidden admin entrance - click "GodDid" 5 times to access */}
          <div className="mt-2">
            <span 
              onClick={(e) => {
                const count = parseInt(e.currentTarget.dataset.count || '0') + 1;
                e.currentTarget.dataset.count = count.toString();
                if (count >= 5) {
                  e.currentTarget.dataset.count = '0';
                  onNavigate('admin');
                }
              }}
              className="cursor-default"
            >
              .
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}