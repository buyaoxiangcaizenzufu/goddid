import { useState } from 'react';
import { Clock, Calendar, Trash2, Share2, Play, Search, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  platform: 'youtube' | 'bilibili';
  addedDate: string;
  noteCount: number;
  segmentCount: number;
  isFavorite?: boolean;
}

interface VideoLibraryProps {
  videos: VideoItem[];
  onVideoClick: (id: string) => void;
  onDeleteVideo: (id: string) => void;
  onShareVideo: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function VideoLibrary({
  videos,
  onVideoClick,
  onDeleteVideo,
  onShareVideo,
  onToggleFavorite,
}: VideoLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Filter videos based on search and favorites
  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorites = showFavoritesOnly ? video.isFavorite : true;
    return matchesSearch && matchesFavorites;
  });

  const favoriteCount = videos.filter(v => v.isFavorite).length;

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="flex gap-3 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜索你的视频"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button
          variant={showFavoritesOnly ? "default" : "outline"}
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          className="gap-2"
        >
          <Star className={`w-4 h-4 ${showFavoritesOnly ? 'fill-current' : ''}`} />
          Favorites
          {favoriteCount > 0 && (
            <span className="ml-1">({favoriteCount})</span>
          )}
        </Button>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <Card key={video.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
            <CardContent className="p-0">
              {/* Thumbnail */}
              <div 
                className="relative aspect-video bg-muted overflow-hidden cursor-pointer"
                onClick={() => onVideoClick(video.id)}
              >
                <ImageWithFallback
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
                
                {/* Platform Badge */}
                <div className="absolute top-2 left-2">
                  <span className={`text-xs px-2 py-1 rounded font-medium ${
                    video.platform === 'youtube'
                      ? 'bg-red-500 text-white'
                      : 'bg-[#00A1D6] text-white'
                  }`}>
                    {video.platform === 'youtube' ? 'YouTube' : 'Bilibili'}
                  </span>
                </div>

                {/* Favorite Star */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(video.id);
                  }}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 hover:bg-black/80 transition-colors"
                >
                  <Star className={`w-4 h-4 ${video.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-white'}`} />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 space-y-2">
                <h3 
                  className="font-medium line-clamp-2 leading-snug cursor-pointer hover:text-primary transition-colors"
                  onClick={() => onVideoClick(video.id)}
                >
                  {video.title}
                </h3>
                
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{video.addedDate}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>{video.segmentCount} 个对话</span>
                    <span>{video.noteCount} 条笔记</span>
                  </div>
                  
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteVideo(video.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      onClick={(e) => {
                        e.stopPropagation();
                        onShareVideo(video.id);
                      }}
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredVideos.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>
            {showFavoritesOnly 
              ? '还没有收藏的视频' 
              : searchQuery 
              ? '没有找到匹配的视频' 
              : '还没有导入视频'}
          </p>
        </div>
      )}
    </div>
  );
}