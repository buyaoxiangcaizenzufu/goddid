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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Search, Eye, Ban, CheckCircle, XCircle, Plus, Minus } from 'lucide-react';
import { Label } from '../ui/label';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'banned' | 'inactive';
  quota: number;
  plan: 'free' | 'pack' | 'monthly';
  registeredAt: string;
  lastActive: string;
  videoCount: number;
  noteCount: number;
}

export function AdminUsers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);
  const [showQuotaDialog, setShowQuotaDialog] = useState(false);
  const [quotaAmount, setQuotaAmount] = useState('10');

  // Mock data
  const users: User[] = [
    {
      id: '1',
      name: '张三',
      email: 'zhangsan@example.com',
      phone: '138****1234',
      status: 'active',
      quota: 97,
      plan: 'monthly',
      registeredAt: '2026-01-15',
      lastActive: '2026-03-07',
      videoCount: 28,
      noteCount: 145,
    },
    {
      id: '2',
      name: '李四',
      email: 'lisi@example.com',
      phone: '139****5678',
      status: 'active',
      quota: 5,
      plan: 'pack',
      registeredAt: '2026-02-20',
      lastActive: '2026-03-06',
      videoCount: 12,
      noteCount: 56,
    },
    {
      id: '3',
      name: '王五',
      email: 'wangwu@example.com',
      phone: '136****9012',
      status: 'banned',
      quota: 0,
      plan: 'free',
      registeredAt: '2026-01-10',
      lastActive: '2026-02-28',
      videoCount: 3,
      noteCount: 8,
    },
    {
      id: '4',
      name: '赵六',
      email: 'zhaoliu@example.com',
      phone: '137****3456',
      status: 'active',
      quota: 8,
      plan: 'free',
      registeredAt: '2026-03-01',
      lastActive: '2026-03-07',
      videoCount: 2,
      noteCount: 12,
    },
    {
      id: '5',
      name: '孙七',
      email: 'sunqi@example.com',
      phone: '135****7890',
      status: 'inactive',
      quota: 10,
      plan: 'free',
      registeredAt: '2025-12-15',
      lastActive: '2026-01-20',
      videoCount: 5,
      noteCount: 23,
    },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesPlan = planFilter === 'all' || user.plan === planFilter;
    
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const getStatusBadge = (status: User['status']) => {
    const variants = {
      active: { label: '正常', variant: 'default' as const, icon: CheckCircle, color: 'text-green-500' },
      banned: { label: '已封禁', variant: 'destructive' as const, icon: Ban, color: 'text-red-500' },
      inactive: { label: '未激活', variant: 'secondary' as const, icon: XCircle, color: 'text-gray-500' },
    };
    
    const config = variants[status];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const getPlanLabel = (plan: User['plan']) => {
    const labels = {
      free: '免费试用',
      pack: '按次购买',
      monthly: '月卡会员',
    };
    return labels[plan];
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setShowUserDetail(true);
  };

  const handleBanUser = (user: User) => {
    console.log('Ban user:', user.id);
    // Implement ban logic
  };

  const handleUnbanUser = (user: User) => {
    console.log('Unban user:', user.id);
    // Implement unban logic
  };

  const handleAdjustQuota = (user: User) => {
    setSelectedUser(user);
    setShowQuotaDialog(true);
  };

  const handleQuotaSubmit = (action: 'add' | 'subtract') => {
    if (selectedUser) {
      const amount = parseInt(quotaAmount);
      console.log(`${action} ${amount} quota to user:`, selectedUser.id);
      setShowQuotaDialog(false);
      setQuotaAmount('10');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">用户管理</h2>
          <p className="text-muted-foreground mt-1">管理平台用户账户和权限</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索用户名、邮箱、手机号..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="用户状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="active">正常</SelectItem>
                <SelectItem value="banned">已封禁</SelectItem>
                <SelectItem value="inactive">未激活</SelectItem>
              </SelectContent>
            </Select>

            <Select value={planFilter} onValueChange={setPlanFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="套餐类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部套餐</SelectItem>
                <SelectItem value="free">免费试用</SelectItem>
                <SelectItem value="pack">按次购买</SelectItem>
                <SelectItem value="monthly">月卡会员</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>用户列表 ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>用户信息</TableHead>
                  <TableHead>联系方式</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>套餐</TableHead>
                  <TableHead>剩余额度</TableHead>
                  <TableHead>注册时间</TableHead>
                  <TableHead>最后活跃</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {user.videoCount}个视频 · {user.noteCount}条笔记
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{user.email}</div>
                        <div className="text-muted-foreground">{user.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(user.status)}</TableCell>
                    <TableCell>{getPlanLabel(user.plan)}</TableCell>
                    <TableCell>
                      <span className={`font-medium ${
                        user.quota === 0 ? 'text-red-500' : 
                        user.quota < 10 ? 'text-orange-500' : 
                        'text-green-500'
                      }`}>
                        {user.quota}次
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{user.registeredAt}</TableCell>
                    <TableCell className="text-sm">{user.lastActive}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewUser(user)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleAdjustQuota(user)}
                        >
                          调整额度
                        </Button>
                        {user.status === 'banned' ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUnbanUser(user)}
                          >
                            解封
                          </Button>
                        ) : (
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleBanUser(user)}
                          >
                            封禁
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* User Detail Dialog */}
      <Dialog open={showUserDetail} onOpenChange={setShowUserDetail}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>用户详情</DialogTitle>
            <DialogDescription>查看用户的完整信息和使用数据</DialogDescription>
          </DialogHeader>
          
          {selectedUser && (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">用户名</Label>
                  <p className="font-medium mt-1">{selectedUser.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">用户状态</Label>
                  <div className="mt-1">{getStatusBadge(selectedUser.status)}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">邮箱</Label>
                  <p className="font-medium mt-1">{selectedUser.email}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">手机号</Label>
                  <p className="font-medium mt-1">{selectedUser.phone}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">当前套餐</Label>
                  <p className="font-medium mt-1">{getPlanLabel(selectedUser.plan)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">剩余额度</Label>
                  <p className="font-medium mt-1">{selectedUser.quota}次</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">注册时间</Label>
                  <p className="font-medium mt-1">{selectedUser.registeredAt}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">最后活跃</Label>
                  <p className="font-medium mt-1">{selectedUser.lastActive}</p>
                </div>
              </div>

              {/* Usage Stats */}
              <div>
                <Label className="text-muted-foreground mb-3 block">使用数据</Label>
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <div className="text-2xl font-bold text-primary">{selectedUser.videoCount}</div>
                      <div className="text-sm text-muted-foreground mt-1">导入视频</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <div className="text-2xl font-bold text-primary">{selectedUser.noteCount}</div>
                      <div className="text-sm text-muted-foreground mt-1">学习笔记</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <div className="text-2xl font-bold text-primary">32</div>
                      <div className="text-sm text-muted-foreground mt-1">AI对话</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quota Adjustment Dialog */}
      <Dialog open={showQuotaDialog} onOpenChange={setShowQuotaDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>调整用户额度</DialogTitle>
            <DialogDescription>
              为用户 {selectedUser?.name} 增加或减少使用额度
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>当前额度</Label>
              <p className="text-2xl font-bold text-primary mt-1">
                {selectedUser?.quota}次
              </p>
            </div>

            <div>
              <Label htmlFor="quota-amount">调整数量</Label>
              <Input
                id="quota-amount"
                type="number"
                value={quotaAmount}
                onChange={(e) => setQuotaAmount(e.target.value)}
                className="mt-1"
                min="1"
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => handleQuotaSubmit('add')}
                className="flex-1 gap-2"
              >
                <Plus className="w-4 h-4" />
                增加额度
              </Button>
              <Button
                onClick={() => handleQuotaSubmit('subtract')}
                variant="outline"
                className="flex-1 gap-2"
              >
                <Minus className="w-4 h-4" />
                减少额度
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
