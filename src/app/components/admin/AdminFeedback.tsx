import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

interface Feedback {
  id: string;
  type: 'bug' | 'feature' | 'improvement' | 'other';
  content: string;
  contact: string;
  user: string;
  status: 'pending' | 'processing' | 'resolved' | 'rejected';
  createdAt: string;
  resolvedAt?: string;
  adminNote?: string;
}

export function AdminFeedback() {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [adminNote, setAdminNote] = useState('');

  // Mock data
  const feedbacks: Feedback[] = [
    {
      id: '1',
      type: 'bug',
      content: '视频播放器在全屏模式下字幕显示有问题，字幕会超出屏幕范围，希望能够修复这个问题。另外在Safari浏览器上播放速度调节似乎没有生效。',
      contact: 'user123@example.com',
      user: '张三',
      status: 'pending',
      createdAt: '2026-03-07 14:30',
    },
    {
      id: '2',
      type: 'feature',
      content: '希望能够增加批量导入视频的功能，现在一次只能导入一个视频比较麻烦。如果能支持导入播放列表就更好了。',
      contact: '微信: lisi123',
      user: '李四',
      status: 'processing',
      createdAt: '2026-03-07 10:20',
    },
    {
      id: '3',
      type: 'improvement',
      content: 'AI对话的响应速度能否再快一些？有时候需要等待3-4秒才能看到回复。建议优化一下AI的响应时间。',
      contact: 'wangwu@example.com',
      user: '王五',
      status: 'resolved',
      createdAt: '2026-03-06 16:45',
      resolvedAt: '2026-03-07 09:30',
      adminNote: '已优化AI响应速度，平均响应时间从3.5秒降低到1.2秒。',
    },
    {
      id: '4',
      type: 'bug',
      content: '笔记导出功能无法使用，点击导出按钮后没有任何反应。使用的是Chrome浏览器。',
      contact: '',
      user: '赵六',
      status: 'resolved',
      createdAt: '2026-03-06 14:20',
      resolvedAt: '2026-03-07 08:15',
      adminNote: '已修复笔记导出功能的bug，是浏览器兼容性问题。',
    },
    {
      id: '5',
      type: 'feature',
      content: '建议增加视频下载功能，方便离线学习。',
      contact: 'sunqi@example.com',
      user: '孙七',
      status: 'rejected',
      createdAt: '2026-03-05 11:30',
      resolvedAt: '2026-03-06 10:00',
      adminNote: '由于版权问题，暂不支持视频下载功能。',
    },
    {
      id: '6',
      type: 'improvement',
      content: '移动端的界面有点小，希望能够优化一下移动端的显示效果。',
      contact: '',
      user: '周八',
      status: 'pending',
      createdAt: '2026-03-05 09:15',
    },
  ];

  const filteredFeedbacks = feedbacks.filter(feedback => {
    const matchesType = typeFilter === 'all' || feedback.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || feedback.status === statusFilter;
    return matchesType && matchesStatus;
  });

  const getTypeBadge = (type: Feedback['type']) => {
    const variants = {
      bug: { label: '问题反馈', color: 'bg-red-500/10 text-red-500' },
      feature: { label: '功能建议', color: 'bg-blue-500/10 text-blue-500' },
      improvement: { label: '体验改进', color: 'bg-green-500/10 text-green-500' },
      other: { label: '其他', color: 'bg-gray-500/10 text-gray-500' },
    };
    
    return (
      <Badge className={variants[type].color}>
        {variants[type].label}
      </Badge>
    );
  };

  const getStatusBadge = (status: Feedback['status']) => {
    const variants = {
      pending: { label: '待处理', variant: 'secondary' as const, icon: Clock },
      processing: { label: '处理中', variant: 'default' as const, icon: Clock },
      resolved: { label: '已解决', variant: 'default' as const, icon: CheckCircle, color: 'text-green-500' },
      rejected: { label: '已拒绝', variant: 'destructive' as const, icon: XCircle },
    };
    
    const config = variants[status];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className={`gap-1 ${config.color || ''}`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const handleViewFeedback = (feedback: Feedback) => {
    setSelectedFeedback(feedback);
    setAdminNote(feedback.adminNote || '');
    setShowDetailDialog(true);
  };

  const handleUpdateStatus = (status: Feedback['status']) => {
    if (selectedFeedback) {
      console.log('Update feedback status:', selectedFeedback.id, status, adminNote);
      setShowDetailDialog(false);
    }
  };

  const stats = {
    total: feedbacks.length,
    pending: feedbacks.filter(f => f.status === 'pending').length,
    processing: feedbacks.filter(f => f.status === 'processing').length,
    resolved: feedbacks.filter(f => f.status === 'resolved').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold">反馈管理</h2>
        <p className="text-muted-foreground mt-1">管理用户提交的反馈和建议</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground mt-1">反馈总数</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-500">{stats.pending}</div>
            <div className="text-sm text-muted-foreground mt-1">待处理</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-500">{stats.processing}</div>
            <div className="text-sm text-muted-foreground mt-1">处理中</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-500">{stats.resolved}</div>
            <div className="text-sm text-muted-foreground mt-1">已解决</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="反馈类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类型</SelectItem>
                <SelectItem value="bug">问题反馈</SelectItem>
                <SelectItem value="feature">功能建议</SelectItem>
                <SelectItem value="improvement">体验改进</SelectItem>
                <SelectItem value="other">其他</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="处理状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="pending">待处理</SelectItem>
                <SelectItem value="processing">处理中</SelectItem>
                <SelectItem value="resolved">已解决</SelectItem>
                <SelectItem value="rejected">已拒绝</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Feedback Table */}
      <Card>
        <CardHeader>
          <CardTitle>反馈列表 ({filteredFeedbacks.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>用户</TableHead>
                  <TableHead>反馈类型</TableHead>
                  <TableHead>反馈内容</TableHead>
                  <TableHead>联系方式</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>提交时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFeedbacks.map((feedback) => (
                  <TableRow key={feedback.id}>
                    <TableCell className="font-medium">{feedback.user}</TableCell>
                    <TableCell>{getTypeBadge(feedback.type)}</TableCell>
                    <TableCell>
                      <div className="max-w-md line-clamp-2 text-sm">
                        {feedback.content}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {feedback.contact || <span className="text-muted-foreground">未提供</span>}
                    </TableCell>
                    <TableCell>{getStatusBadge(feedback.status)}</TableCell>
                    <TableCell className="text-sm whitespace-nowrap">{feedback.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewFeedback(feedback)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Feedback Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>反馈详情</DialogTitle>
            <DialogDescription>查看和处理用户反馈</DialogDescription>
          </DialogHeader>

          {selectedFeedback && (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">用户</Label>
                  <p className="font-medium mt-1">{selectedFeedback.user}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">反馈类型</Label>
                  <div className="mt-1">{getTypeBadge(selectedFeedback.type)}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">当前状态</Label>
                  <div className="mt-1">{getStatusBadge(selectedFeedback.status)}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">提交时间</Label>
                  <p className="font-medium mt-1">{selectedFeedback.createdAt}</p>
                </div>
                {selectedFeedback.contact && (
                  <div className="col-span-2">
                    <Label className="text-muted-foreground">联系方式</Label>
                    <p className="font-medium mt-1">{selectedFeedback.contact}</p>
                  </div>
                )}
              </div>

              {/* Feedback Content */}
              <div>
                <Label className="text-muted-foreground">反馈内容</Label>
                <Card className="mt-2">
                  <CardContent className="pt-4">
                    <p className="text-sm leading-relaxed">{selectedFeedback.content}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Admin Note */}
              <div>
                <Label htmlFor="admin-note">处理备注</Label>
                <Textarea
                  id="admin-note"
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="输入处理说明或备注..."
                  className="mt-2 min-h-[100px]"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {selectedFeedback.status === 'pending' && (
                  <>
                    <Button
                      onClick={() => handleUpdateStatus('processing')}
                      className="flex-1"
                    >
                      开始处理
                    </Button>
                    <Button
                      onClick={() => handleUpdateStatus('rejected')}
                      variant="outline"
                      className="flex-1"
                    >
                      拒绝
                    </Button>
                  </>
                )}
                {selectedFeedback.status === 'processing' && (
                  <>
                    <Button
                      onClick={() => handleUpdateStatus('resolved')}
                      className="flex-1"
                    >
                      标记为已解决
                    </Button>
                    <Button
                      onClick={() => handleUpdateStatus('rejected')}
                      variant="outline"
                      className="flex-1"
                    >
                      拒绝
                    </Button>
                  </>
                )}
                {(selectedFeedback.status === 'resolved' || selectedFeedback.status === 'rejected') && (
                  <Button
                    onClick={() => handleUpdateStatus('pending')}
                    variant="outline"
                    className="flex-1"
                  >
                    重新打开
                  </Button>
                )}
              </div>

              {/* Resolution Info */}
              {selectedFeedback.resolvedAt && (
                <Card className="bg-muted">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium">
                          已于 {selectedFeedback.resolvedAt} 处理
                        </p>
                        {selectedFeedback.adminNote && (
                          <p className="text-muted-foreground mt-1">
                            {selectedFeedback.adminNote}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
