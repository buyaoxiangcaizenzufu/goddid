import { Play } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export interface RecommendedVideo {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  platform: 'bilibili' | 'youtube';
  channel: string;
  views: string;
  uploadDate: string;
}

interface VideoRecommendationsProps {
  currentPlatform: 'bilibili' | 'youtube' | 'local';
  onVideoSelect: (video: RecommendedVideo) => void;
}

export function VideoRecommendations({ currentPlatform, onVideoSelect }: VideoRecommendationsProps) {
  // 模拟推荐视频数据
  const allRecommendations: RecommendedVideo[] = [
    {
      id: 'rec-1',
      title: '经济学原理：供需关系深度解析',
      thumbnail: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=400',
      duration: '24:15',
      platform: 'bilibili',
      channel: '经济学堂',
      views: '12.5万',
      uploadDate: '2026-02-28',
    },
    {
      id: 'rec-2',
      title: '博弈论入门：纳什均衡的实际应用',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      duration: '18:30',
      platform: 'bilibili',
      channel: '知识分享官',
      views: '8.3万',
      uploadDate: '2026-03-01',
    },
    {
      id: 'rec-3',
      title: '微观经济学核心概念全解',
      thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
      duration: '32:45',
      platform: 'bilibili',
      channel: '经济学研习社',
      views: '15.6万',
      uploadDate: '2026-02-25',
    },
    {
      id: 'rec-4',
      title: 'Understanding Opportunity Cost - Complete Guide',
      thumbnail: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400',
      duration: '15:20',
      platform: 'youtube',
      channel: 'Economics Explained',
      views: '245K',
      uploadDate: '2026-02-20',
    },
    {
      id: 'rec-5',
      title: 'Game Theory and Decision Making',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
      duration: '28:10',
      platform: 'youtube',
      channel: 'Learning Hub',
      views: '189K',
      uploadDate: '2026-02-18',
    },
    {
      id: 'rec-6',
      title: 'Microeconomics Fundamentals',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
      duration: '22:35',
      platform: 'youtube',
      channel: 'Academy Plus',
      views: '312K',
      uploadDate: '2026-03-02',
    },
  ];

  // 根据当前平台筛选推荐视频
  const getRecommendations = () => {
    if (currentPlatform === 'local') {
      // 本地视频默认推荐bilibili
      return allRecommendations.filter(v => v.platform === 'bilibili').slice(0, 3);
    }
    return allRecommendations.filter(v => v.platform === currentPlatform).slice(0, 3);
  };

  const recommendations = getRecommendations();

  const getPlatformBadge = (platform: 'bilibili' | 'youtube') => {
    const config = {
      bilibili: { text: 'B站', color: 'bg-[#00a1d6] text-white hover:bg-[#00a1d6]' },
      youtube: { text: 'YouTube', color: 'bg-[#ff0000] text-white hover:bg-[#ff0000]' },
    };
    return config[platform];
  };

  return (
    <div className="mt-8 px-6 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">推荐视频</h3>
        <p className="text-sm text-muted-foreground">
          继续学习，提升效率
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {recommendations.map((video) => {
          const platformBadge = getPlatformBadge(video.platform);
          
          return (
            <Card
              key={video.id}
              className="overflow-hidden cursor-pointer hover:bg-accent/50 transition-colors group"
              onClick={() => onVideoSelect(video)}
            >
              <div className="flex gap-4 p-3">
                {/* 缩略图 */}
                <div className="relative flex-shrink-0 w-40 h-24 bg-muted rounded overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  {/* 播放按钮悬浮 */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="w-6 h-6 text-black ml-1" fill="currentColor" />
                    </div>
                  </div>
                  {/* 时长标签 */}
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
                    {video.duration}
                  </div>
                </div>

                {/* 视频信息 */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                  <div>
                    <h4 className="font-medium text-sm line-clamp-2 mb-1">
                      {video.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      {video.channel}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="secondary" className={platformBadge.color}>
                      {platformBadge.text}
                    </Badge>
                    <span>{video.views} 播放</span>
                    <span>·</span>
                    <span>{video.uploadDate}</span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
      </div>
    </div>
  );
}