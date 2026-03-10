import { useState, useRef, useEffect } from 'react';
import { Search, Download, FileText, MessageSquare, StickyNote } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface TranscriptItem {
  id: string;
  timestamp: number;
  timeDisplay: string;
  textOriginal: string;
  textTranslated: string;
}

interface TranscriptPanelProps {
  transcripts: TranscriptItem[];
  onTimestampClick: (timestamp: number) => void;
  onChatWithText?: (text: string) => void;
  onNoteWithText?: (text: string) => void;
}

export function TranscriptPanel({ 
  transcripts, 
  onTimestampClick,
  onChatWithText,
  onNoteWithText 
}: TranscriptPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [selectedText, setSelectedText] = useState('');
  const [bubblePosition, setBubblePosition] = useState<{ top: number; left: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredTranscripts = transcripts.filter(
    (item) =>
      item.textOriginal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.textTranslated.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExport = (format: string) => {
    console.log(`Exporting as ${format}`);
    // Export logic would go here
  };

  // Handle text selection
  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();
      
      if (text && text.length > 0 && containerRef.current) {
        // Check if selection is within our container
        const range = selection?.getRangeAt(0);
        if (range && containerRef.current.contains(range.commonAncestorContainer)) {
          setSelectedText(text);
          
          // Get selection position
          const rect = range.getBoundingClientRect();
          const containerRect = containerRef.current.getBoundingClientRect();
          
          setBubblePosition({
            top: rect.top - containerRect.top - 50,
            left: rect.left - containerRect.left + rect.width / 2,
          });
        } else {
          setSelectedText('');
          setBubblePosition(null);
        }
      } else {
        setSelectedText('');
        setBubblePosition(null);
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
    };
  }, []);

  const handleChatClick = () => {
    if (selectedText && onChatWithText) {
      onChatWithText(selectedText);
      // Clear selection
      window.getSelection()?.removeAllRanges();
      setSelectedText('');
      setBubblePosition(null);
    }
  };

  const handleNoteClick = () => {
    if (selectedText && onNoteWithText) {
      onNoteWithText(selectedText);
      // Clear selection
      window.getSelection()?.removeAllRanges();
      setSelectedText('');
      setBubblePosition(null);
    }
  };

  return (
    <div className="flex flex-col h-full" ref={containerRef}>
      {/* Search Bar */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜索关键词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleExport('txt')}>
              <FileText className="w-4 h-4 mr-2" />
              导出为 TXT
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport('pdf')}>
              <FileText className="w-4 h-4 mr-2" />
              导出为 PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport('md')}>
              <FileText className="w-4 h-4 mr-2" />
              导出为 Markdown
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Transcript List */}
      <ScrollArea className="flex-1 relative">
        {/* Selection Bubble */}
        {selectedText && bubblePosition && (
          <div
            className="absolute z-50 flex gap-1 p-1 bg-popover border border-border rounded-lg shadow-lg animate-in fade-in zoom-in-95"
            style={{
              top: `${bubblePosition.top}px`,
              left: `${bubblePosition.left}px`,
              transform: 'translateX(-50%)',
            }}
          >
            <Button
              size="sm"
              variant="ghost"
              className="h-8 gap-1.5 text-xs"
              onClick={handleChatClick}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              对话
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 gap-1.5 text-xs"
              onClick={handleNoteClick}
            >
              <StickyNote className="w-3.5 h-3.5" />
              做笔记
            </Button>
          </div>
        )}

        <div className="space-y-4 pr-4">
          {filteredTranscripts.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setHighlightedId(item.id);
                onTimestampClick(item.timestamp);
              }}
              className={`cursor-pointer p-4 rounded-lg border transition-all duration-200 ${
                highlightedId === item.id
                  ? 'bg-primary/10 border-primary shadow-sm'
                  : 'bg-background hover:bg-muted border-border'
              } ${
                searchQuery &&
                (item.textOriginal.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.textTranslated.toLowerCase().includes(searchQuery.toLowerCase()))
                  ? 'ring-2 ring-yellow-400/50'
                  : ''
              }`}
            >
              {/* Timestamp */}
              <div className="text-xs text-muted-foreground mb-2 font-mono">
                {item.timeDisplay}
              </div>

              {/* Original Text */}
              <p className="text-sm leading-relaxed mb-2 select-text">
                {searchQuery ? (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: item.textOriginal.replace(
                        new RegExp(searchQuery, 'gi'),
                        (match) => `<mark class="bg-yellow-200 dark:bg-yellow-800">${match}</mark>`
                      ),
                    }}
                  />
                ) : (
                  item.textOriginal
                )}
              </p>

              {/* Translated Text */}
              <p className="text-sm text-muted-foreground leading-relaxed select-text">
                {searchQuery ? (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: item.textTranslated.replace(
                        new RegExp(searchQuery, 'gi'),
                        (match) => `<mark class="bg-yellow-200 dark:bg-yellow-800">${match}</mark>`
                      ),
                    }}
                  />
                ) : (
                  item.textTranslated
                )}
              </p>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Search Results Count */}
      {searchQuery && (
        <div className="mt-3 text-sm text-muted-foreground">
          找到 {filteredTranscripts.length} 条结果
        </div>
      )}
    </div>
  );
}
