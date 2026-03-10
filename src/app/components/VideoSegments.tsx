import { useState } from 'react';
import { Clock, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';

interface Segment {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  timestamp: number;
}

interface VideoSegmentsProps {
  segments: Segment[];
  onSegmentClick: (timestamp: number) => void;
  currentTime?: number;
  videoDuration?: number; // Total video duration in seconds
}

export function VideoSegments({ segments, onSegmentClick, currentTime = 0, videoDuration = 1080 }: VideoSegmentsProps) {
  const [activeSegment, setActiveSegment] = useState<string | null>('1');
  const [noteText, setNoteText] = useState('');

  // Convert time string (MM:SS or HH:MM:SS) to seconds
  const timeToSeconds = (timeStr: string): number => {
    const parts = timeStr.split(':').map(Number);
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    } else if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return 0;
  };

  const handleSegmentClick = (segment: Segment) => {
    setActiveSegment(segment.id);
    onSegmentClick(segment.timestamp);
  };

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    // TODO: Add note logic here
    console.log('Adding note:', noteText, 'at time:', currentTime);
    setNoteText('');
  };

  // Calculate segment position and width based on time
  const getSegmentStyle = (segment: Segment) => {
    const startSeconds = timeToSeconds(segment.startTime);
    const endSeconds = timeToSeconds(segment.endTime);
    const left = (startSeconds / videoDuration) * 100;
    const width = ((endSeconds - startSeconds) / videoDuration) * 100;
    
    return {
      left: `${left}%`,
      width: `${width}%`,
    };
  };

  return (
    <div className="space-y-4">
      {/* Add Note Section */}
      <div className="bg-muted/50 rounded-lg p-3">
        <div className="flex gap-2">
          <Textarea
            placeholder="添加笔记"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAddNote();
              }
            }}
            className="flex-1 resize-none min-h-[44px] max-h-[120px] bg-background border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            rows={1}
          />
          <Button
            onClick={handleAddNote}
            size="icon"
            disabled={!noteText.trim()}
            className="flex-shrink-0 h-11 w-11 rounded-xl"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Segment Timeline Buttons */}
      <div className="relative h-11 w-full">
        {segments.map((segment, index) => {
          const style = getSegmentStyle(segment);
          return (
            <Button
              key={segment.id}
              variant={activeSegment === segment.id ? 'default' : 'outline'}
              onClick={() => handleSegmentClick(segment)}
              className="absolute h-11 rounded-full font-medium text-sm flex items-center justify-center transition-all hover:z-10"
              style={{
                left: style.left,
                width: style.width,
              }}
            >
              <span className="truncate px-2">{index + 1}</span>
            </Button>
          );
        })}
      </div>

      {/* All Segments List */}
      <div className="space-y-3">
        {segments.map((segment, index) => (
          <button
            key={segment.id}
            onClick={() => handleSegmentClick(segment)}
            className={`w-full text-left px-4 py-2.5 rounded-xl border-2 transition-all ${
              activeSegment === segment.id
                ? 'bg-primary/5 border-primary shadow-sm'
                : 'bg-background hover:bg-muted/50 border-border hover:border-muted-foreground/20'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                activeSegment === segment.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-[15px]">{segment.title}</h4>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground flex-shrink-0">
                <Clock className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">{segment.startTime} - {segment.endTime}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}