import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, Video, MessageSquare, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function AdminDashboard() {
  // Mock data
  const stats = [
    {
      title: '总用户数',
      value: '12,458',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: '视频总数',
      value: '8,392',
      change: '+8.2%',
      trend: 'up',
      icon: Video,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: '待处理反馈',
      value: '23',
      change: '-5.4%',
      trend: 'down',
      icon: MessageSquare,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: '本月收入',
      value: '¥45,280',
      change: '+18.7%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  const userGrowthData = [
    { month: '1月', users: 4200 },
    { month: '2月', users: 5100 },
    { month: '3月', users: 6800 },
    { month: '4月', users: 7900 },
    { month: '5月', users: 9500 },
    { month: '6月', users: 10800 },
    { month: '7月', users: 12458 },
  ];

  const videoProcessData = [
    { date: '3/1', count: 120 },
    { date: '3/2', count: 145 },
    { date: '3/3', count: 160 },
    { date: '3/4', count: 135 },
    { date: '3/5', count: 178 },
    { date: '3/6', count: 195 },
    { date: '3/7', count: 210 },
  ];

  const platformData = [
    { name: 'Bilibili', value: 5200, color: '#00A1D6' },
    { name: 'YouTube', value: 2892, color: '#FF0000' },
    { name: '本地上传', value: 300, color: '#8B5CF6' },
  ];

  const revenueData = [
    { month: '1月', revenue: 28000 },
    { month: '2月', revenue: 32000 },
    { month: '3月', revenue: 35000 },
    { month: '4月', revenue: 38000 },
    { month: '5月', revenue: 42000 },
    { month: '6月', revenue: 45280 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <h3 className="text-2xl font-bold mb-2">{stat.value}</h3>
                    <div className={`flex items-center gap-1 text-sm ${
                      stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      <TrendIcon className="w-4 h-4" />
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>用户增长趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#8B5CF6" 
                  strokeWidth={2}
                  name="用户数"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Platform Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>视频平台分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Video Processing */}
        <Card>
          <CardHeader>
            <CardTitle>每日视频处理量</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={videoProcessData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="count" fill="#22C55E" name="处理量" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>收入趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => `¥${value}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                  name="收入"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>最近活动</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { user: '用户1234', action: '导入了新视频', time: '2分钟前', type: 'video' },
              { user: '用户5678', action: '购买了月卡套餐', time: '15分钟前', type: 'payment' },
              { user: '用户9012', action: '提交了功能建议', time: '1小时前', type: 'feedback' },
              { user: '用户3456', action: '完成了视频学习', time: '2小时前', type: 'video' },
              { user: '用户7890', action: '创建了新笔记', time: '3小时前', type: 'note' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 pb-4 border-b last:border-0">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  ${activity.type === 'video' ? 'bg-blue-500/10 text-blue-500' :
                    activity.type === 'payment' ? 'bg-green-500/10 text-green-500' :
                    activity.type === 'feedback' ? 'bg-orange-500/10 text-orange-500' :
                    'bg-purple-500/10 text-purple-500'}
                `}>
                  {activity.type === 'video' && <Video className="w-5 h-5" />}
                  {activity.type === 'payment' && <DollarSign className="w-5 h-5" />}
                  {activity.type === 'feedback' && <MessageSquare className="w-5 h-5" />}
                  {activity.type === 'note' && <Users className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.user}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <span className="text-sm text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
