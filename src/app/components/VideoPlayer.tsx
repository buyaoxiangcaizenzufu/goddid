import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, Subtitles, ChevronRight, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Input } from './ui/input';

interface VideoPlayerProps {
  videoUrl: string;
  currentTime?: number;
  onTimeUpdate?: (time: number) => void;
}

export function VideoPlayer({ videoUrl, currentTime = 0, onTimeUpdate }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);
  const [selectedSubtitle, setSelectedSubtitle] = useState('english-original');
  const [subtitleSearch, setSubtitleSearch] = useState('');
  const [audioTrack, setAudioTrack] = useState('英语 (US) 原始');
  const [quality, setQuality] = useState('自动 (1080p HD)');
  const [showSettings, setShowSettings] = useState(false);
  const [settingsView, setSettingsView] = useState<'main' | 'audio' | 'subtitle' | 'speed' | 'quality' | 'subtitle-style'>('main');
  
  // Subtitle styling states
  const [subtitleSize, setSubtitleSize] = useState('100');
  const [subtitleColor, setSubtitleColor] = useState('#FFFFFF');
  const [subtitleOpacity, setSubtitleOpacity] = useState('100');
  const [subtitleBackground, setSubtitleBackground] = useState('#000000');
  const [subtitleBackgroundOpacity, setSubtitleBackgroundOpacity] = useState('75');
  
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume / 100;
    }
  };

  const handleProgressChange = (value: number[]) => {
    const newProgress = value[0];
    setProgress(newProgress);
    if (videoRef.current) {
      videoRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const audioTracks = [
    '英语 (US) 原始',
    '中文 (简体)',
    '日语',
    '韩语',
    '西班牙语',
    '法语',
    '德语',
    '俄语',
  ];

  const speeds = [
    { label: '0.5x', value: 0.5 },
    { label: '0.75x', value: 0.75 },
    { label: '正常', value: 1 },
    { label: '1.25x', value: 1.25 },
    { label: '1.5x', value: 1.5 },
    { label: '2x', value: 2 },
  ];

  const qualities = [
    '自动 (1080p HD)',
    '2160p 4K',
    '1440p HD',
    '1080p HD',
    '720p',
    '480p',
    '360p',
  ];

  const subtitleLanguages = [
    { id: 'english-original', name: 'English', nameLocal: 'English', isOriginal: true, isAI: false },
    { id: 'english', name: 'English', nameLocal: 'English', isOriginal: false, isAI: false },
    { id: 'japanese', name: '日本語', nameLocal: 'Japanese', isOriginal: false, isAI: true },
    { id: 'chinese', name: '简体中文', nameLocal: 'Simplified Chinese', isOriginal: false, isAI: true },
    { id: 'spanish', name: 'Español', nameLocal: 'Spanish', isOriginal: false, isAI: true },
    { id: 'french', name: 'Français', nameLocal: 'French', isOriginal: false, isAI: true },
    { id: 'german', name: 'Deutsch', nameLocal: 'German', isOriginal: false, isAI: true },
    { id: 'korean', name: '한국어', nameLocal: 'Korean', isOriginal: false, isAI: true },
    { id: 'russian', name: 'Русский', nameLocal: 'Russian', isOriginal: false, isAI: true },
  ];

  const filteredSubtitles = subtitleLanguages.filter(lang =>
    lang.name.toLowerCase().includes(subtitleSearch.toLowerCase()) ||
    lang.nameLocal.toLowerCase().includes(subtitleSearch.toLowerCase())
  );

  const subtitleSizes = [
    { label: '50%', value: '50' },
    { label: '75%', value: '75' },
    { label: '100%', value: '100' },
    { label: '125%', value: '125' },
    { label: '150%', value: '150' },
    { label: '200%', value: '200' },
  ];

  const colors = [
    { label: '白色', value: '#FFFFFF' },
    { label: '黄色', value: '#FFFF00' },
    { label: '绿色', value: '#00FF00' },
    { label: '青色', value: '#00FFFF' },
    { label: '蓝色', value: '#0000FF' },
    { label: '洋红色', value: '#FF00FF' },
    { label: '红色', value: '#FF0000' },
    { label: '黑色', value: '#000000' },
  ];

  const opacityLevels = [
    { label: '0%', value: '0' },
    { label: '25%', value: '25' },
    { label: '50%', value: '50' },
    { label: '75%', value: '75' },
    { label: '100%', value: '100' },
  ];

  const renderSettingsContent = () => {
    switch (settingsView) {
      case 'audio':
        return (
          <div className="space-y-1 py-2">
            <button
              onClick={() => setSettingsView('main')}
              className="w-full text-left px-3 py-2 hover:bg-white/10 flex items-center gap-2 text-sm text-white"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              返回
            </button>
            <div className="px-3 py-2">
              <RadioGroup value={audioTrack} onValueChange={setAudioTrack}>
                {audioTracks.map((track) => (
                  <div key={track} className="flex items-center space-x-2 py-1.5 hover:bg-white/10 px-2 rounded">
                    <RadioGroupItem value={track} id={track} className="border-white/50" />
                    <Label htmlFor={track} className="cursor-pointer flex-1 text-sm text-white">
                      {track}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        );

      case 'subtitle':
        return (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-3 py-2.5 border-b border-white/10 flex-shrink-0">
              <div className="flex items-center justify-between mb-2.5">
                <button
                  onClick={() => setSettingsView('main')}
                  className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  <span>返回</span>
                </button>
                <button
                  onClick={() => setSettingsView('subtitle-style')}
                  className="text-sm text-white/80 hover:text-white"
                >
                  字幕样式设置
                </button>
              </div>
              
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
                <Input
                  type="text"
                  placeholder="Search"
                  value={subtitleSearch}
                  onChange={(e) => setSubtitleSearch(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 text-sm bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-white/20 rounded"
                />
              </div>
            </div>

            {/* Language List */}
            <div className="flex-1 overflow-y-auto py-1">
              <RadioGroup value={selectedSubtitle} onValueChange={setSelectedSubtitle}>
                {filteredSubtitles.map((lang) => (
                  <div
                    key={lang.id}
                    className="px-3 py-2 hover:bg-white/5 flex items-center justify-between cursor-pointer"
                    onClick={() => setSelectedSubtitle(lang.id)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-white text-sm">{lang.name}</span>
                        {lang.isOriginal && (
                          <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-pink-600/70 text-pink-100">
                            Original
                          </span>
                        )}
                        {lang.isAI && (
                          <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-amber-500/70 text-amber-100">
                            ⚡AI
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-white/40">{lang.nameLocal}</div>
                    </div>
                    {selectedSubtitle === lang.id && (
                      <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ml-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
                      </div>
                    )}
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        );

      case 'subtitle-style':
        return (
          <div className="space-y-2 max-h-[420px] overflow-y-auto">
            <button
              onClick={() => setSettingsView('subtitle')}
              className="w-full text-left px-3 py-2 hover:bg-white/10 flex items-center gap-2 text-sm sticky top-0 bg-black/90 z-10 text-white"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              返回
            </button>
            <div className="px-3 pb-2 space-y-3">
              {/* Font Size */}
              <div>
                <h4 className="font-medium mb-1.5 text-xs text-white/70">字体大小</h4>
                <RadioGroup value={subtitleSize} onValueChange={setSubtitleSize}>
                  {subtitleSizes.map((size) => (
                    <div key={size.value} className="flex items-center space-x-2 py-1 hover:bg-white/10 px-2 rounded">
                      <RadioGroupItem value={size.value} id={`size-${size.value}`} className="border-white/50" />
                      <Label htmlFor={`size-${size.value}`} className="cursor-pointer flex-1 text-sm text-white">
                        {size.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Font Color */}
              <div>
                <h4 className="font-medium mb-1.5 text-xs text-white/70">字体颜色</h4>
                <RadioGroup value={subtitleColor} onValueChange={setSubtitleColor}>
                  {colors.map((color) => (
                    <div key={color.value} className="flex items-center space-x-2 py-1 hover:bg-white/10 px-2 rounded">
                      <RadioGroupItem value={color.value} id={`color-${color.value}`} className="border-white/50" />
                      <Label htmlFor={`color-${color.value}`} className="cursor-pointer flex-1 text-sm flex items-center gap-2 text-white">
                        <span className="w-4 h-4 rounded border border-white/30" style={{ backgroundColor: color.value }}></span>
                        {color.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Font Opacity */}
              <div>
                <h4 className="font-medium mb-1.5 text-xs text-white/70">字体不透明度</h4>
                <RadioGroup value={subtitleOpacity} onValueChange={setSubtitleOpacity}>
                  {opacityLevels.map((level) => (
                    <div key={level.value} className="flex items-center space-x-2 py-1 hover:bg-white/10 px-2 rounded">
                      <RadioGroupItem value={level.value} id={`opacity-${level.value}`} className="border-white/50" />
                      <Label htmlFor={`opacity-${level.value}`} className="cursor-pointer flex-1 text-sm text-white">
                        {level.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Background Color */}
              <div>
                <h4 className="font-medium mb-1.5 text-xs text-white/70">背景颜色</h4>
                <RadioGroup value={subtitleBackground} onValueChange={setSubtitleBackground}>
                  {colors.map((color) => (
                    <div key={color.value} className="flex items-center space-x-2 py-1 hover:bg-white/10 px-2 rounded">
                      <RadioGroupItem value={color.value} id={`bg-${color.value}`} className="border-white/50" />
                      <Label htmlFor={`bg-${color.value}`} className="cursor-pointer flex-1 text-sm flex items-center gap-2 text-white">
                        <span className="w-4 h-4 rounded border border-white/30" style={{ backgroundColor: color.value }}></span>
                        {color.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Background Opacity */}
              <div>
                <h4 className="font-medium mb-1.5 text-xs text-white/70">背景不透明度</h4>
                <RadioGroup value={subtitleBackgroundOpacity} onValueChange={setSubtitleBackgroundOpacity}>
                  {opacityLevels.map((level) => (
                    <div key={level.value} className="flex items-center space-x-2 py-1 hover:bg-white/10 px-2 rounded">
                      <RadioGroupItem value={level.value} id={`bg-opacity-${level.value}`} className="border-white/50" />
                      <Label htmlFor={`bg-opacity-${level.value}`} className="cursor-pointer flex-1 text-sm text-white">
                        {level.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </div>
        );

      case 'speed':
        return (
          <div className="space-y-1 py-2">
            <div className="px-3 py-2">
              <RadioGroup value={playbackSpeed.toString()} onValueChange={(val) => {
                const speed = parseFloat(val);
                setPlaybackSpeed(speed);
                if (videoRef.current) {
                  videoRef.current.playbackRate = speed;
                }
              }}>
                {speeds.map((speed) => (
                  <div key={speed.value} className="flex items-center space-x-2 py-1.5 hover:bg-white/10 px-2 rounded">
                    <RadioGroupItem value={speed.value.toString()} id={`speed-${speed.value}`} className="border-white/50" />
                    <Label htmlFor={`speed-${speed.value}`} className="cursor-pointer flex-1 text-sm text-white">
                      {speed.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        );

      case 'quality':
        return (
          <div className="space-y-1 py-2">
            <button
              onClick={() => setSettingsView('main')}
              className="w-full text-left px-3 py-2 hover:bg-white/10 flex items-center gap-2 text-sm text-white"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              返回
            </button>
            <div className="px-3 py-2">
              <RadioGroup value={quality} onValueChange={setQuality}>
                {qualities.map((q) => (
                  <div key={q} className="flex items-center space-x-2 py-1.5 hover:bg-white/10 px-2 rounded">
                    <RadioGroupItem value={q} id={q} className="border-white/50" />
                    <Label htmlFor={q} className="cursor-pointer flex-1 text-sm text-white">
                      {q}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-1 py-2">
            <button
              onClick={() => setSettingsView('audio')}
              className="w-full px-3 py-2.5 hover:bg-white/10 rounded flex items-center justify-between text-sm text-white"
            >
              <span>音轨</span>
              <div className="flex items-center gap-2 text-white/60">
                <span className="text-xs">{audioTrack}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
            <button
              onClick={() => setSettingsView('subtitle')}
              className="w-full px-3 py-2.5 hover:bg-white/10 rounded flex items-center justify-between text-sm text-white"
            >
              <span>字幕</span>
              <div className="flex items-center gap-2 text-white/60">
                <span className="text-xs">{subtitlesEnabled ? '开启' : '关闭'}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
            <button
              onClick={() => setSettingsView('speed')}
              className="w-full px-3 py-2.5 hover:bg-white/10 rounded flex items-center justify-between text-sm text-white"
            >
              <span>播放速度</span>
              <div className="flex items-center gap-2 text-white/60">
                <span className="text-xs">{speeds.find(s => s.value === playbackSpeed)?.label || '正常'}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
            <button
              onClick={() => setSettingsView('quality')}
              className="w-full px-3 py-2.5 hover:bg-white/10 rounded flex items-center justify-between text-sm text-white"
            >
              <span>画质</span>
              <div className="flex items-center gap-2 text-white/60">
                <span className="text-xs">{quality}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        );
    }
  };

  return (
    <div className="relative bg-black rounded-lg overflow-hidden group">
      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full aspect-video object-contain"
        onTimeUpdate={(e) => {
          const video = e.target as HTMLVideoElement;
          const prog = (video.currentTime / video.duration) * 100;
          setProgress(prog);
          onTimeUpdate?.(video.currentTime);
        }}
        onLoadedMetadata={(e) => {
          const video = e.target as HTMLVideoElement;
          setDuration(video.duration);
        }}
      />

      {/* Overlay Controls */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
          {/* Progress Bar */}
          <Slider
            value={[progress]}
            onValueChange={handleProgressChange}
            max={100}
            step={0.1}
            className="cursor-pointer"
          />

          <div className="flex items-center justify-between gap-4">
            {/* Left Controls */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={togglePlay}
                className="text-white hover:bg-white/20"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleMute}
                  className="text-white hover:bg-white/20"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </Button>
                <Slider
                  value={[volume]}
                  onValueChange={handleVolumeChange}
                  max={100}
                  className="w-20"
                />
              </div>

              <span className="text-white text-sm">
                {formatTime(progress * duration / 100)} / {formatTime(duration)}
              </span>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              {/* Subtitle Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSubtitlesEnabled(!subtitlesEnabled)}
                className={`text-white hover:bg-white/20 ${subtitlesEnabled ? 'bg-white/20' : ''}`}
              >
                <Subtitles className="w-5 h-5" />
              </Button>

              {/* Speed Display with Popover */}
              <Popover
                open={showSettings && settingsView === 'speed'}
                onOpenChange={(open) => {
                  setShowSettings(open);
                  if (open) setSettingsView('speed');
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-white/20 text-sm min-w-[3rem]"
                  >
                    {playbackSpeed}x
                  </Button>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-48 p-0 bg-black/90 border-0 text-white"
                  align="end"
                  side="top"
                  sideOffset={8}
                >
                  {renderSettingsContent()}
                </PopoverContent>
              </Popover>

              {/* Settings with Popover */}
              <Popover
                open={showSettings && settingsView !== 'speed'}
                onOpenChange={(open) => {
                  setShowSettings(open);
                  if (open) setSettingsView('main');
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                  >
                    <Settings className="w-5 h-5" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-56 p-0 bg-black/90 border-0 text-white max-h-[420px] overflow-hidden flex flex-col"
                  align="end"
                  side="top"
                  sideOffset={8}
                >
                  {renderSettingsContent()}
                </PopoverContent>
              </Popover>

              {/* Fullscreen */}
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.requestFullscreen();
                  }
                }}
              >
                <Maximize className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtitle Display */}
      {subtitlesEnabled && (
        <div className="absolute bottom-20 left-0 right-0 text-center px-8 pointer-events-none">
          <div
            className="inline-block px-4 py-2 rounded"
            style={{
              backgroundColor: `${subtitleBackground}${Math.round(parseInt(subtitleBackgroundOpacity) * 2.55).toString(16).padStart(2, '0')}`,
            }}
          >
            <p
              className="text-lg leading-tight"
              style={{
                color: subtitleColor,
                opacity: parseInt(subtitleOpacity) / 100,
                fontSize: `${parseInt(subtitleSize)}%`,
              }}
            >
              Opportunity cost means the value of the best alternative
            </p>
            <p
              className="text-base mt-1 leading-tight"
              style={{
                color: subtitleColor,
                opacity: parseInt(subtitleOpacity) / 100 * 0.9,
                fontSize: `${parseInt(subtitleSize) * 0.85}%`,
              }}
            >
              机会成本指的是你所放弃的最佳替代方案的价值
            </p>
          </div>
        </div>
      )}
    </div>
  );
}