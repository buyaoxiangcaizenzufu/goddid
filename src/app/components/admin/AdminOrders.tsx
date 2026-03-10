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
import { Search, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Label } from '../ui/label';

interface Order {
  id: string;
  orderNo: string;
  user: string;
  plan: 'pack' | 'monthly';
  amount: number;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: 'wechat' | 'alipay';
  createdAt: string;
  paidAt?: string;
}

export function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  // Mock data
  const orders: Order[] = [
    {
      id: '1',
      orderNo: 'ORD20260307001',
      user: '张三',
      plan: 'monthly',
      amount: 100,
      status: 'paid',
      paymentMethod: 'wechat',
      createdAt: '2026-03-07 14:30',
      paidAt: '2026-03-07 14:31',
    },
    {
      id: '2',
      orderNo: 'ORD20260307002',
      user: '李四',
      plan: 'pack',
      amount: 20,
      status: 'paid',
      paymentMethod: 'alipay',
      createdAt: '2026-03-07 10:15',
      paidAt: '2026-03-07 10:16',
    },
    {
      id: '3',
      orderNo: 'ORD20260307003',
      user: '王五',
      plan: 'monthly',
      amount: 100,
      status: 'pending',
      paymentMethod: 'wechat',
      createdAt: '2026-03-07 09:20',
    },
    {
      id: '4',
      orderNo: 'ORD20260307004',
      user: '赵六',
      plan: 'pack',
      amount: 20,
      status: 'failed',
      paymentMethod: 'alipay',
      createdAt: '2026-03-07 08:45',
    },
    {
      id: '5',
      orderNo: 'ORD20260306001',
      user: '孙七',
      plan: 'monthly',
      amount: 100,
      status: 'refunded',
      paymentMethod: 'wechat',
      createdAt: '2026-03-06 16:30',
      paidAt: '2026-03-06 16:31',
    },
  ];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesPlan = planFilter === 'all' || order.plan === planFilter;
    
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const getStatusBadge = (status: Order['status']) => {
    const variants = {
      pending: { label: '待支付', variant: 'secondary' as const, icon: Clock, color: 'text-orange-500' },
      paid: { label: '已支付', variant: 'default' as const, icon: CheckCircle, color: 'text-green-500' },
      failed: { label: '支付失败', variant: 'destructive' as const, icon: XCircle },
      refunded: { label: '已退款', variant: 'secondary' as const, icon: XCircle, color: 'text-gray-500' },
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

  const getPlanLabel = (plan: Order['plan']) => {
    return plan === 'pack' ? '按次购买' : '月卡会员';
  };

  const getPaymentMethodLabel = (method: Order['paymentMethod']) => {
    return method === 'wechat' ? '微信支付' : '支付宝';
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowDetailDialog(true);
  };

  const stats = {
    total: orders.length,
    totalAmount: orders.filter(o => o.status === 'paid').reduce((sum, o) => sum + o.amount, 0),
    pending: orders.filter(o => o.status === 'pending').length,
    paid: orders.filter(o => o.status === 'paid').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold">订单管理</h2>
        <p className="text-muted-foreground mt-1">管理平台的支付订单</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground mt-1">订单总数</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-500">¥{stats.totalAmount}</div>
            <div className="text-sm text-muted-foreground mt-1">总收入</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-500">{stats.pending}</div>
            <div className="text-sm text-muted-foreground mt-1">待支付</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-500">{stats.paid}</div>
            <div className="text-sm text-muted-foreground mt-1">已支付</div>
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
                placeholder="搜索订单号、用户..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="订单状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="pending">待支付</SelectItem>
                <SelectItem value="paid">已支付</SelectItem>
                <SelectItem value="failed">支付失败</SelectItem>
                <SelectItem value="refunded">已退款</SelectItem>
              </SelectContent>
            </Select>

            <Select value={planFilter} onValueChange={setPlanFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="套餐类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部套餐</SelectItem>
                <SelectItem value="pack">按次购买</SelectItem>
                <SelectItem value="monthly">月卡会员</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>订单列表 ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>订单号</TableHead>
                  <TableHead>用户</TableHead>
                  <TableHead>套餐</TableHead>
                  <TableHead>金额</TableHead>
                  <TableHead>支付方式</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>创建时间</TableHead>
                  <TableHead>支付时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-sm">{order.orderNo}</TableCell>
                    <TableCell className="font-medium">{order.user}</TableCell>
                    <TableCell>{getPlanLabel(order.plan)}</TableCell>
                    <TableCell className="font-semibold">¥{order.amount}</TableCell>
                    <TableCell className="text-sm">{getPaymentMethodLabel(order.paymentMethod)}</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell className="text-sm whitespace-nowrap">{order.createdAt}</TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {order.paidAt || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewOrder(order)}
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

      {/* Order Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>订单详情</DialogTitle>
            <DialogDescription>查看订单的完整信息</DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">订单号</Label>
                  <p className="font-mono text-sm font-medium mt-1">{selectedOrder.orderNo}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">订单状态</Label>
                  <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">购买用户</Label>
                  <p className="font-medium mt-1">{selectedOrder.user}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">购买套餐</Label>
                  <p className="font-medium mt-1">{getPlanLabel(selectedOrder.plan)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">支付方式</Label>
                  <p className="font-medium mt-1">{getPaymentMethodLabel(selectedOrder.paymentMethod)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">订单金额</Label>
                  <p className="text-2xl font-bold text-primary mt-1">¥{selectedOrder.amount}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">创建时间</Label>
                  <p className="font-medium mt-1">{selectedOrder.createdAt}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">支付时间</Label>
                  <p className="font-medium mt-1">
                    {selectedOrder.paidAt || <span className="text-muted-foreground">-</span>}
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <Label className="text-muted-foreground mb-3 block">订单时间线</Label>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-1.5"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">订单创建</p>
                      <p className="text-xs text-muted-foreground">{selectedOrder.createdAt}</p>
                    </div>
                  </div>
                  {selectedOrder.paidAt && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">支付完成</p>
                        <p className="text-xs text-muted-foreground">{selectedOrder.paidAt}</p>
                      </div>
                    </div>
                  )}
                  {selectedOrder.status === 'failed' && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">支付失败</p>
                        <p className="text-xs text-muted-foreground">支付超时或用户取消</p>
                      </div>
                    </div>
                  )}
                  {selectedOrder.status === 'refunded' && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-gray-500 rounded-full mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">订单退款</p>
                        <p className="text-xs text-muted-foreground">已退款到原支付账户</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              {selectedOrder.status === 'paid' && (
                <div className="flex gap-2 pt-2">
                  <Button variant="destructive" className="flex-1">
                    退款
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
