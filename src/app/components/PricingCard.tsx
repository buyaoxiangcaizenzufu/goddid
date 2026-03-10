import { Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  videoCount: number;
  features: string[];
  popular?: boolean;
}

interface PricingCardProps {
  plan: PricingPlan;
  onSelect: (planId: string) => void;
}

export function PricingCard({ plan, onSelect }: PricingCardProps) {
  return (
    <Card className={`relative ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
      {plan.popular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          最受欢迎
        </Badge>
      )}
      <CardHeader>
        <CardTitle className="text-2xl">{plan.name}</CardTitle>
        <CardDescription>{plan.period}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold">¥{plan.price}</span>
        </div>
        <div className="text-sm text-muted-foreground mt-2">
          {plan.videoCount} 个视频解析
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={plan.popular ? 'default' : 'outline'}
          onClick={() => onSelect(plan.id)}
        >
          {plan.id === 'free' ? '当前套餐' : '立即购买'}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function PricingSection({ onPlanSelect }: { onPlanSelect: (planId: string) => void }) {
  const plans: PricingPlan[] = [
    {
      id: 'free',
      name: '免费版',
      price: '0',
      period: '每月',
      videoCount: 3,
      features: [
        '每月 3 个视频解析',
        '自动生成逐字稿',
        '双语字幕支持',
        '基础 AI 对话',
        '笔记功能',
      ],
    },
    {
      id: 'pack',
      name: '按次购买',
      price: '20',
      period: '一次性',
      videoCount: 8,
      features: [
        '8 个视频解析额度',
        '自动生成逐字稿',
        '双语字幕支持',
        '完整 AI 对话',
        '笔记功能',
        '结构化片段',
        '导出功能',
      ],
    },
    {
      id: 'monthly',
      name: '月卡',
      price: '100',
      period: '每月',
      videoCount: 100,
      features: [
        '每月 100 个视频解析',
        '自动生成逐字稿',
        '双语字幕支持',
        '无限 AI 对话',
        '笔记功能',
        '结构化片段',
        '导出功能',
        '分享功能',
        '优先处理速度',
      ],
      popular: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">选择适合你的套餐</h1>
        <p className="text-lg text-muted-foreground">
          解锁更多视频解析，提升学习效率
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} onSelect={onPlanSelect} />
        ))}
      </div>
      <div className="mt-12 text-center text-sm text-muted-foreground">
      </div>
    </div>
  );
}