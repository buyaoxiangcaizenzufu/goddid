import { useState, useEffect } from 'react';
import { Clock, Trash2, Edit2, Send, Search, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';

interface Note {
  id: string;
  timestamp: number;
  timeDisplay: string;
  content: string;
  createdAt: string;
}

interface NotesPanelProps {
  currentTime: number;
  onTimestampClick: (timestamp: number) => void;
  initialInputText?: string;
}

export function NotesPanel({ currentTime, onTimestampClick, initialInputText }: NotesPanelProps) {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      timestamp: 125,
      timeDisplay: '02:05',
      content: '这个例子很好，可以用在讲课中分享',
      createdAt: '2026-03-05',
    },
    {
      id: '2',
      timestamp: 312,
      timeDisplay: '05:12',
      content: '需要重点理解机会成本在决策中的应用',
      createdAt: '2026-03-05',
    },
  ]);
  const [newNote, setNewNote] = useState(initialInputText || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    if (editingNote) {
      // Update existing note
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editingNote.id
            ? { ...note, content: newNote }
            : note
        )
      );
      setEditingNote(null);
    } else {
      // Add new note
      const note: Note = {
        id: Date.now().toString(),
        timestamp: currentTime,
        timeDisplay: formatTime(currentTime),
        content: newNote,
        createdAt: new Date().toLocaleDateString('zh-CN'),
      };
      setNotes((prev) => [...prev, note].sort((a, b) => a.timestamp - b.timestamp));
    }

    setNewNote('');
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setNewNote(note.content);
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
    setNewNote('');
  };

  const handleExportNotes = () => {
    // TODO: Implement export functionality
    console.log('Exporting notes...');
  };

  const filteredNotes = notes.filter(note => 
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle initial input text from transcript selection
  useEffect(() => {
    if (initialInputText) {
      setNewNote(initialInputText);
    }
  }, [initialInputText]);

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Add/Edit Note Input */}
      <div className="bg-muted/50 rounded-xl p-3">
        <div className="flex items-start gap-2 mb-2">
          <div className="flex-1">
            <Textarea
              placeholder="添加笔记..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAddNote();
                }
              }}
              className="resize-none min-h-[80px] bg-background border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              rows={3}
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>{editingNote ? `编辑笔记 (${editingNote.timeDisplay})` : `当前时间点: ${formatTime(currentTime)}`}</span>
          </div>
          <div className="flex gap-2">
            {editingNote && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancelEdit}
                className="h-8 text-xs"
              >
                取消
              </Button>
            )}
            <Button
              onClick={handleAddNote}
              size="sm"
              disabled={!newNote.trim()}
              className="h-8 gap-1.5 text-xs"
            >
              <Send className="w-3.5 h-3.5" />
              {editingNote ? '更新' : '保存'}
            </Button>
          </div>
        </div>
      </div>

      {/* Notes List */}
      <ScrollArea className="flex-1 -mr-4 pr-4">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-sm">{searchQuery ? '没有找到匹配的笔记' : '还没有笔记'}</p>
            <p className="text-xs mt-1">{searchQuery ? '尝试其他关键词' : '在上方输入框添加你的第一条笔记'}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="border-2 border-border rounded-xl p-3.5 bg-background hover:bg-muted/50 hover:border-muted-foreground/20 transition-all group"
              >
                {/* Timestamp */}
                <button
                  onClick={() => onTimestampClick(note.timestamp)}
                  className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline mb-2"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{note.timeDisplay}</span>
                </button>

                {/* Content */}
                <p className="text-sm leading-relaxed mb-2.5 whitespace-pre-wrap">{note.content}</p>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{note.createdAt}</span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => handleEditNote(note)}
                    >
                      <Edit2 className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteNote(note.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}