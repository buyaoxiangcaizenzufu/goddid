import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Search, Eye, Trash2, Youtube, PlayCircle } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  platform: 'bilibili' | 'youtube' | 'local';
  duration: string;
  owner: string;
  createdAt: string;
  segmentCount: number;
  viewCount: number;
  status: 'processing' | 'completed' | 'failed';
}

export function AdminVideos() {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [videoToDelete, setVideoToDelete] = useState<Video | null>(null);

  // Mock data
  const videos: Video[] = [
    {
      id: '1',
      title: '经济学基础：机会成本详解',
      thumbnail: 'https://images.unsplash.com/photo-1677381742062-371906d8eb0d?w=200',
      platform: 'youtube',
      duration: '18:24',
      owner: '张三',
      createdAt: '2026-03-07 14:30',
      segmentCount: 25,
      viewCount: 342,
      status: 'completed',
    },
    {
      id: '2',
      title: '深度学习入门教程 - 完整版',
      thumbnail: 'https://images.unsplash.com/photo-1758989388581-4cc5adbff544?w=200',
      platform: 'bilibili',
      duration: '45:18',
      owner: '李四',
      createdAt: '2026-03-07 10:15',
      segmentCount: 67,
      viewCount: 856,
      status: 'completed',
    },
    {
      id: '3',
      title: 'React 18 新特性全解析',
      thumbnail: 'https://images.unsplash.com/photo-1764025130362-0162c3dd2035?w=200',
      platform: 'youtube',
      duration: '32:45',
      owner: '王五',
      createdAt: '2026-03-07 09:20',
      segmentCount: 42,
      viewCount: 623,
      status: 'completed',
    },
    {
      id: '4',
      title: 'Python数据分析实战',
      thumbnail: 'https://images.unsplash.com/photo-1677381742062-371906d8eb0d?w=200',
      platform: 'bilibili',
      duration: '28:12',
      owner: '赵六',
      createdAt: '2026-03-07 08:45',
      segmentCount: 0,
      viewCount: 0,
      status: 'processing',
    },
    {
      id: '5',
      title: 'AI绘画教程合集',
      thumbnail: 'https://images.unsplash.com/photo-1758989388581-4cc5adbff544?w=200',
      platform: 'local',
      duration: '52:30',
      owner: '孙七',
      createdAt: '2026-03-07 07:30',
      segmentCount: 0,
      viewCount: 0,
      status: 'failed',
    },
  ];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.owner.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || video.platform === platformFilter;
    const matchesStatus = statusFilter === 'all' || video.status === statusFilter;
    
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  const getPlatformBadge = (platform: Video['platform']) => {
    const variants = {
      bilibili: { label: 'Bilibili', color: 'bg-[#00A1D6] text-white' },
      youtube: { label: 'YouTube', color: 'bg-[#FF0000] text-white' },
      local: { label: '本地上传', color: 'bg-purple-500 text-white' },
    };
    
    return (
      <Badge className={variants[platform].color}>
        {variants[platform].label}
      </Badge>
    );
  };

  const getStatusBadge = (status: Video['status']) => {
    const variants = {
      processing: { label: '处理中', variant: 'secondary' as const },
      completed: { label: '已完成', variant: 'default' as const },
      failed: { label: '失败', variant: 'destructive' as const },
    };
    
    return (
      <Badge variant={variants[status].variant}>
        {variants[status].label}
      </Badge>
    );
  };

  const handleViewVideo = (video: Video) => {
    console.log('View video:', video.id);
  };

  const handleDeleteVideo = (video: Video) => {
    setVideoToDelete(video);
  };

  const confirmDelete = () => {
    if (videoToDelete) {
      console.log('Delete video:', videoToDelete.id);
      setVideoToDelete(null);
    }
  };

  const stats = {
    total: videos.length,
    processing: videos.filter(v => v.status === 'processing').length,
    completed: videos.filter(v => v.status === 'completed').length,
    failed: videos.filter(v => v.status === 'failed').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold">视频管理</h2>
        <p className="text-muted-foreground mt-1">管理平台上的所有视频内容</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground mt-1">视频总数</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-500">{stats.completed}</div>
            <div className="text-sm text-muted-foreground mt-1">已完成</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-500">{stats.processing}</div>
            <div className="text-sm text-muted-foreground mt-1">处理中</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-500">{stats.failed}</div>
            <div className="text-sm text-muted-foreground mt-1">处理失败</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索视频标题、上传者..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <Select value={platformFilter} onValueChange={setPlatformFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="视频平台" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部平台</SelectItem>
                <SelectItem value="bilibili">Bilibili</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
                <SelectItem value="local">本地上传</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="处理状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="completed">已完成</SelectItem>
                <SelectItem value="processing">处理中</SelectItem>
                <SelectItem value="failed">处理失败</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Videos Table */}
      <Card>
        <CardHeader>
          <CardTitle>视频列表 ({filteredVideos.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>视频信息</TableHead>
                  <TableHead>上传者</TableHead>
                  <TableHead>平台</TableHead>
                  <TableHead>时长</TableHead>
                  <TableHead>片段数</TableHead>
                  <TableHead>观看次数</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>创建时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVideos.map((video) => (
                  <TableRow key={video.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-20 h-12 object-cover rounded"
                        />
                        <div className="max-w-xs">
                          <div className="font-medium line-clamp-2">{video.title}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{video.owner}</TableCell>
                    <TableCell>{getPlatformBadge(video.platform)}</TableCell>
                    <TableCell className="text-sm">{video.duration}</TableCell>
                    <TableCell className="text-sm">{video.segmentCount || '-'}</TableCell>
                    <TableCell className="text-sm">{video.viewCount || '-'}</TableCell>
                    <TableCell>{getStatusBadge(video.status)}</TableCell>
                    <TableCell className="text-sm whitespace-nowrap">{video.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewVideo(video)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteVideo(video)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!videoToDelete} onOpenChange={() => setVideoToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认删除视频</AlertDialogTitle>
            <AlertDialogDescription>
              确定要删除视频 "{videoToDelete?.title}" 吗？此操作无法撤销，相关的笔记和对话记录也将被删除。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              确认删除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
