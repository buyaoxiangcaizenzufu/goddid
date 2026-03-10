import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Clock, Plus, MessageSquare, Trash2, ChevronDown, Copy, Volume2, ThumbsUp, ThumbsDown, Pause } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from './ui/tooltip';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  timeDisplay?: string;
  feedback?: 'like' | 'dislike' | null;
  createdAt: number;
}

interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  lastUpdated: number;
}

interface ChatPanelProps {
  onTimestampClick: (timestamp: number) => void;
  initialInputText?: string;
}

// Message feedback data for analytics
interface MessageFeedback {
  messageId: string;
  conversationId: string;
  feedback: 'like' | 'dislike';
  timestamp: number;
  messageContent: string;
}

// Store feedback data (in real app, this would be sent to backend)
const feedbackData: MessageFeedback[] = [];

export function ChatPanel({ onTimestampClick, initialInputText }: ChatPanelProps) {
  const initialMessage: ChatMessage = {
    id: '1',
    role: 'assistant',
    content: '你好！我是你的AI学习助手。你可以问我关于这个视频的任何问题。',
    timestamp: 0,
    feedback: null,
    createdAt: Date.now(),
  };

  // Conversations state
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: '新对话',
      messages: [initialMessage],
      createdAt: Date.now(),
      lastUpdated: Date.now(),
    },
    {
      id: '2',
      title: '什么是机会成本？',
      messages: [
        initialMessage,
        {
          id: '2-1',
          role: 'user',
          content: '什么是机会成本？',
          timestamp: 0,
          feedback: null,
          createdAt: Date.now(),
        },
        {
          id: '2-2',
          role: 'assistant',
          content: '机会成本是经济学中的一个重要概念。它指的是当你做出某个选择时，你所放弃的次优选择的价值。',
          timestamp: 125,
          timeDisplay: '02:05',
          feedback: null,
          createdAt: Date.now(),
        },
      ],
      createdAt: Date.now() - 3600000, // 1 hour ago
      lastUpdated: Date.now() - 3600000,
    },
    {
      id: '3',
      title: '如何在生活中应用这个概...',
      messages: [
        initialMessage,
        {
          id: '3-1',
          role: 'user',
          content: '如何在生活中应用这个概念？',
          timestamp: 0,
          feedback: null,
          createdAt: Date.now(),
        },
        {
          id: '3-2',
          role: 'assistant',
          content: '在日常生活中，机会成本可以帮助你做出更明智的决策。例如，选择工作、学习方式、投资决策等都涉及机会成本的考量。',
          timestamp: 490,
          timeDisplay: '08:10',
          feedback: null,
          createdAt: Date.now(),
        },
      ],
      createdAt: Date.now() - 86400000, // 1 day ago
      lastUpdated: Date.now() - 86400000,
    },
  ]);
  const [currentConversationId, setCurrentConversationId] = useState('1');
  
  // Current conversation
  const currentConversation = conversations.find(c => c.id === currentConversationId);
  const messages = currentConversation?.messages || [];
  
  const [inputValue, setInputValue] = useState(initialInputText || '');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const suggestedQuestions = [
    '这个视频主要讲什么？',
    '什么是机会成本？',
    '能举个具体的例子吗？',
    '如何在生活中应用这个概念？',
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle initial input text from transcript selection
  useEffect(() => {
    if (initialInputText) {
      setInputValue(initialInputText);
    }
  }, [initialInputText]);

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue;
    if (!messageText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: 0,
      feedback: null,
      createdAt: Date.now(),
    };

    // Add user message
    updateMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          '机会成本是经济学中的一个重要概念。它指的是当你做出某个选择时，你所放弃的次优选择的价值。比如，如果你选择花一个小时看电影，那么这一个小时本来可以用来学习或工作的价值，就是你看电影的机会成本。',
        timestamp: 125,
        timeDisplay: '02:05',
        feedback: null,
        createdAt: Date.now(),
      };
      updateMessages(prev => [...prev, aiMessage]);
      updateConversationTitle(userMessage.content);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestedQuestion = (question: string) => {
    handleSend(question);
  };

  const updateMessages = (updater: (prev: ChatMessage[]) => ChatMessage[]) => {
    setConversations(prevConversations => {
      return prevConversations.map(c => {
        if (c.id === currentConversationId) {
          const newMessages = updater(c.messages);
          return {
            ...c,
            messages: newMessages,
            lastUpdated: Date.now(),
          };
        }
        return c;
      });
    });
  };

  const updateConversationTitle = (firstQuestion: string) => {
    setConversations(prevConversations => {
      return prevConversations.map(c => {
        if (c.id === currentConversationId && c.title === '新对话') {
          // Use first question as title (truncated)
          const title = firstQuestion.length > 20 
            ? firstQuestion.substring(0, 20) + '...' 
            : firstQuestion;
          return { ...c, title };
        }
        return c;
      });
    });
  };

  const createNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: '新对话',
      messages: [initialMessage],
      createdAt: Date.now(),
      lastUpdated: Date.now(),
    };
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
  };

  const deleteConversation = (id: string) => {
    if (conversations.length === 1) return; // Keep at least one conversation
    
    setConversations(prev => prev.filter(c => c.id !== id));
    
    // Switch to another conversation if deleting current one
    if (id === currentConversationId) {
      const remaining = conversations.filter(c => c.id !== id);
      if (remaining.length > 0) {
        setCurrentConversationId(remaining[0].id);
      }
    }
  };

  const formatRelativeTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return new Date(timestamp).toLocaleDateString('zh-CN');
  };

  // Message action handlers
  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      console.log('Content copied to clipboard');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSpeak = (content: string, messageId: string) => {
    // Use Web Speech API
    if ('speechSynthesis' in window) {
      // If already speaking this message, pause or resume
      if (speakingMessageId === messageId) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          setIsPaused(false);
        } else if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
          setIsPaused(true);
        }
        return;
      }
      
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.lang = 'zh-CN';
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      // Store the current utterance and message ID
      currentUtteranceRef.current = utterance;
      setSpeakingMessageId(messageId);
      setIsPaused(false);
      
      // Add event listeners
      utterance.onend = () => {
        setSpeakingMessageId(null);
        setIsPaused(false);
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      console.log('Speech synthesis not supported');
    }
  };

  const handleFeedback = (messageId: string, feedback: 'like' | 'dislike') => {
    // Update message feedback state
    setConversations(prevConversations => {
      return prevConversations.map(c => {
        if (c.id === currentConversationId) {
          const newMessages = c.messages.map(msg => {
            if (msg.id === messageId) {
              // Toggle feedback or set new one
              const newFeedback = msg.feedback === feedback ? null : feedback;
              
              // Record feedback data for analytics
              if (newFeedback) {
                const feedbackEntry: MessageFeedback = {
                  messageId: msg.id,
                  conversationId: currentConversationId,
                  feedback: newFeedback,
                  timestamp: Date.now(),
                  messageContent: msg.content,
                };
                feedbackData.push(feedbackEntry);
                console.log('Feedback recorded:', feedbackEntry);
                console.log('All feedback data:', feedbackData);
              }
              
              return { ...msg, feedback: newFeedback };
            }
            return msg;
          });
          return { ...c, messages: newMessages };
        }
        return c;
      });
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header with conversation controls */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>历史对话</span>
              <ChevronDown className="w-4 h-4 ml-auto" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[280px]">
            {conversations.map((conv) => (
              <DropdownMenuItem
                key={conv.id}
                onClick={() => setCurrentConversationId(conv.id)}
                className="flex items-start justify-between group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate text-sm font-medium">{conv.title}</span>
                    {conv.id === currentConversationId && (
                      <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 ml-6">
                    {formatRelativeTime(conv.lastUpdated)}
                  </p>
                </div>
                {conversations.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 h-6 w-6 p-0 ml-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteConversation(conv.id);
                    }}
                  >
                    <Trash2 className="w-3 h-3 text-destructive" />
                  </Button>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          onClick={createNewConversation}
          size="sm"
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          新对话
        </Button>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
              )}

              <div
                className={`max-w-[80%] ${
                  message.role === 'user' ? 'order-first' : ''
                }`}
              >
                <div
                  className={`rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>

                {/* Action buttons and timestamp for AI responses */}
                {message.role === 'assistant' && message.id !== '1' && (
                  <div className="mt-2 space-y-2">
                    {/* Action Buttons - Icon only with tooltips */}
                    <div className="flex items-center gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleCopy(message.content)}
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>复制</p>
                        </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 w-7 p-0 ${
                              speakingMessageId === message.id && !isPaused ? 'bg-accent' : ''
                            }`}
                            onClick={() => handleSpeak(message.content, message.id)}
                          >
                            {speakingMessageId === message.id && isPaused ? (
                              <Volume2 className="w-3.5 h-3.5" />
                            ) : speakingMessageId === message.id ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            {speakingMessageId === message.id && isPaused
                              ? '继续'
                              : speakingMessageId === message.id
                              ? '暂停'
                              : '朗读'}
                          </p>
                        </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 w-7 p-0 ${
                              message.feedback === 'dislike' ? 'bg-accent' : ''
                            }`}
                            onClick={() => handleFeedback(message.id, 'dislike')}
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>不喜欢</p>
                        </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 w-7 p-0 ${
                              message.feedback === 'like' ? 'bg-accent' : ''
                            }`}
                            onClick={() => handleFeedback(message.id, 'like')}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>喜欢</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    {/* Timestamps - Video time and Created time */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      {message.timeDisplay && (
                        <button
                          onClick={() => onTimestampClick(message.timestamp)}
                          className="flex items-center gap-1 hover:text-primary transition-colors"
                        >
                          <Clock className="w-3 h-3" />
                          <span className="font-normal text-xs">视频 {message.timeDisplay}</span>
                        </button>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatRelativeTime(message.createdAt)}</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Suggested Questions */}
      {messages.length === 1 && (
        <div className="my-4 space-y-2">
          <p className="text-sm text-muted-foreground mb-2">推荐问题：</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleSuggestedQuestion(question)}
                className="text-xs"
              >
                {question}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area with auto-resize */}
      <div className="flex gap-2 mt-4">
        <Textarea
          id="chat-input"
          placeholder="问我任何关于这个视频的问题..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          className="flex-1 min-h-[44px] max-h-[200px] resize-none overflow-y-auto"
          rows={1}
        />
        <Button onClick={() => handleSend()} size="icon" disabled={!inputValue.trim() || isTyping} className="h-11 w-11 flex-shrink-0">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}