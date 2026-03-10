import { MessageSquare } from 'lucide-react';
import { Button } from './ui/button';

interface FeedbackButtonProps {
  onClick: () => void;
}

export function FeedbackButton({ onClick }: FeedbackButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all z-40 group"
      aria-label="反馈"
    >
      <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
    </Button>
  );
}
