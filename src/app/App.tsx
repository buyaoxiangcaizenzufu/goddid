import { useState } from "react";
import { ThemeProvider } from "./components/ThemeProvider";
import { Header } from "./components/Header";
import { VideoPlayer } from "./components/VideoPlayer";
import { VideoSegments } from "./components/VideoSegments";
import { TranscriptPanel } from "./components/TranscriptPanel";
import { ChatPanel } from "./components/ChatPanel";
import { NotesPanel } from "./components/NotesPanel";
import { ImportVideoDialog } from "./components/ImportVideoDialog";
import { VideoLibrary } from "./components/VideoLibrary";
import { PricingSection } from "./components/PricingCard";
import { LoginDialog } from "./components/LoginDialog";
import { PaymentDialog } from "./components/PaymentDialog";
import { ShareDialog } from "./components/ShareDialog";
import { HomePage } from "./components/HomePage";
import {
  VideoRecommendations,
  RecommendedVideo,
} from "./components/VideoRecommendations";
import { QuotaConfirmDialog } from "./components/QuotaConfirmDialog";
import { FeedbackButton } from "./components/FeedbackButton";
import { FeedbackDialog } from "./components/FeedbackDialog";
import { AdminLogin } from "./components/admin/AdminLogin";
import { AdminLayout } from "./components/admin/AdminLayout";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { AdminUsers } from "./components/admin/AdminUsers";
import { AdminVideos } from "./components/admin/AdminVideos";
import { AdminFeedback } from "./components/admin/AdminFeedback";
import { AdminOrders } from "./components/admin/AdminOrders";
import { AdminSettings } from "./components/admin/AdminSettings";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import {
  Sparkles,
  BookOpen,
  Brain,
  MessageSquare,
  Share2,
} from "lucide-react";

type Page = "home" | "video" | "library" | "pricing";
type AdminPage =
  | "dashboard"
  | "users"
  | "videos"
  | "feedback"
  | "orders"
  | "settings";

function AppContent() {
  // User app state
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [currentVideoTime, setCurrentVideoTime] = useState(0);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] =
    useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({
    name: "",
    price: "",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [chatInputText, setChatInputText] = useState("");
  const [noteInputText, setNoteInputText] = useState("");
  const [currentVideoPlatform, setCurrentVideoPlatform] =
    useState<"bilibili" | "youtube" | "local">("bilibili");
  const [showQuotaConfirm, setShowQuotaConfirm] =
    useState(false);
  const [
    selectedRecommendedVideo,
    setSelectedRecommendedVideo,
  ] = useState<RecommendedVideo | null>(null);
  const [remainingQuota, setRemainingQuota] = useState(97); // 模拟剩余额度
  const [showFeedbackDialog, setShowFeedbackDialog] =
    useState(false);

  // Admin app state
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminPage, setAdminPage] =
    useState<AdminPage>("dashboard");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminLoginDialog, setShowAdminLoginDialog] =
    useState(false);

  // Mock data
  const videoUrl =
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  const segments = [
    {
      id: "1",
      title: "什么是机会成本",
      startTime: "00:00",
      endTime: "03:20",
      timestamp: 0,
    },
    {
      id: "2",
      title: "机会成本的现实案例",
      startTime: "03:20",
      endTime: "08:10",
      timestamp: 200,
    },
    {
      id: "3",
      title: "如何在决策中应用",
      startTime: "08:10",
      endTime: "12:45",
      timestamp: 490,
    },
    {
      id: "4",
      title: "常见的误区和陷阱",
      startTime: "12:45",
      endTime: "16:30",
      timestamp: 765,
    },
    {
      id: "5",
      title: "总结与思考",
      startTime: "16:30",
      endTime: "18:00",
      timestamp: 990,
    },
  ];

  const transcripts = [
    {
      id: "1",
      timestamp: 0,
      timeDisplay: "00:00",
      textOriginal:
        "Opportunity cost means the value of the best alternative that you give up when making a decision.",
      textTranslated:
        "机会成本指的是当你做出选择时，所放弃的最佳替代方案的价值。",
    },
    {
      id: "2",
      timestamp: 15,
      timeDisplay: "00:15",
      textOriginal:
        "For example, if you choose to spend an hour watching a movie, the opportunity cost is what you could have done with that hour instead.",
      textTranslated:
        "例如，如果你选择花一个小时看电影，那么机会成本就是你本可以用这一小时做的其他事情。",
    },
    {
      id: "3",
      timestamp: 30,
      timeDisplay: "00:30",
      textOriginal:
        "This could be studying, working, exercising, or spending time with family and friends.",
      textTranslated:
        "这可能是学习、工作、锻炼，或者和家人朋友共度时光。",
    },
    {
      id: "4",
      timestamp: 45,
      timeDisplay: "00:45",
      textOriginal:
        "Understanding opportunity cost helps you make better decisions by considering what you are sacrificing.",
      textTranslated:
        "理解机会成本可以帮助你通过考虑你所牺牲的东西来做出更好的决策。",
    },
    {
      id: "5",
      timestamp: 60,
      timeDisplay: "01:00",
      textOriginal:
        "Every choice has an opportunity cost, even if it is not immediately obvious.",
      textTranslated:
        "每个选择都有机会成本，即使它并不是立即显而易见的。",
    },
  ];

  const libraryVideos = [
    {
      id: "1",
      title: "经济学基础：机会成本详解",
      thumbnail:
        "https://images.unsplash.com/photo-1677381742062-371906d8eb0d?w=400",
      duration: "18:00",
      platform: "youtube" as const,
      addedDate: "2026-03-01",
      noteCount: 3,
      segmentCount: 25,
      isFavorite: true,
    },
    {
      id: "2",
      title: "深度学习入门教程",
      thumbnail:
        "https://images.unsplash.com/photo-1758989388581-4cc5adbff544?w=400",
      duration: "45:30",
      platform: "bilibili" as const,
      addedDate: "2026-02-28",
      noteCount: 8,
      segmentCount: 67,
      isFavorite: false,
    },
    {
      id: "3",
      title: "React 18 新特性全解析",
      thumbnail:
        "https://images.unsplash.com/photo-1764025130362-0162c3dd2035?w=400",
      duration: "32:15",
      platform: "youtube" as const,
      addedDate: "2026-02-25",
      noteCount: 5,
      segmentCount: 42,
      isFavorite: true,
    },
  ];

  const handleImportVideo = (url: string, platform: string) => {
    console.log("Importing video:", url, "from", platform);
    setCurrentPage("video");
  };

  const handleSegmentClick = (timestamp: number) => {
    setCurrentVideoTime(timestamp);
  };

  const handleChatWithText = (text: string) => {
    setChatInputText(text);
    setActiveTab("chat");
  };

  const handleNoteWithText = (text: string) => {
    setNoteInputText(text);
    setActiveTab("notes");
  };

  const handlePlanSelect = (planId: string) => {
    console.log("Selected plan:", planId);
    if (planId === "pack") {
      setSelectedPlan({ name: "按次购买", price: "20" });
      setShowPaymentDialog(true);
    } else if (planId === "monthly") {
      setSelectedPlan({ name: "月卡", price: "100" });
      setShowPaymentDialog(true);
    }
  };

  const handlePaymentSuccess = () => {
    console.log("Payment successful");
  };

  const handleRecommendedVideoSelect = (
    video: RecommendedVideo,
  ) => {
    setSelectedRecommendedVideo(video);
    setShowQuotaConfirm(true);
  };

  const handleConfirmQuota = () => {
    if (selectedRecommendedVideo) {
      console.log(
        "Loading recommended video:",
        selectedRecommendedVideo.title,
      );
      // 消耗额度
      setRemainingQuota((prev) => prev - 1);
      // 这里可以加载新视频
      setShowQuotaConfirm(false);
    }
  };

  const handleLogin = () => {
    setShowLoginDialog(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleFeedbackSubmit = (feedback: string) => {
    console.log("Feedback submitted:", feedback);
    setShowFeedbackDialog(false);
  };

  // Admin functions
  const handleAdminLogin = () => {
    setShowAdminLoginDialog(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setShowAdminLoginDialog(false);
  };

  const handleNavigate = (page: string) => {
    if (page === "admin") {
      setShowAdmin(true);
    } else {
      setCurrentPage(page as Page);
    }
  };

  // Admin System
  if (showAdmin) {
    if (!isAdminLoggedIn) {
      return <AdminLogin onLogin={handleAdminLoginSuccess} />;
    }

    const renderAdminPage = () => {
      switch (adminPage) {
        case "dashboard":
          return <AdminDashboard />;
        case "users":
          return <AdminUsers />;
        case "videos":
          return <AdminVideos />;
        case "feedback":
          return <AdminFeedback />;
        case "orders":
          return <AdminOrders />;
        case "settings":
          return <AdminSettings />;
        default:
          return <AdminDashboard />;
      }
    };

    return (
      <AdminLayout
        currentPage={adminPage}
        onNavigate={(page) => setAdminPage(page as AdminPage)}
        onLogout={() => {
          setIsAdminLoggedIn(false);
          setShowAdmin(false);
        }}
      >
        {renderAdminPage()}
      </AdminLayout>
    );
  }

  // Home Page
  if (currentPage === "home") {
    return (
      <>
        <div className="min-h-screen bg-background">
          <Header
            onNavigate={handleNavigate}
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onLogout={handleLogout}
            userName="用户123"
          />
          <HomePage
            onImport={handleImportVideo}
            onNavigate={handleNavigate}
          />
        </div>

        {/* Floating Feedback Button */}
        <FeedbackButton
          onClick={() => setShowFeedbackDialog(true)}
        />

        {/* Dialogs */}
        <LoginDialog
          isOpen={showLoginDialog}
          onClose={() => setShowLoginDialog(false)}
          onLogin={() => setIsLoggedIn(true)}
        />
        <FeedbackDialog
          isOpen={showFeedbackDialog}
          onClose={() => setShowFeedbackDialog(false)}
        />
      </>
    );
  }

  // Library Page
  if (currentPage === "library") {
    return (
      <>
        <div className="min-h-screen bg-background">
          <Header
            onNavigate={handleNavigate}
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onLogout={handleLogout}
            userName="用户123"
          />
          <main className="container mx-auto px-4 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">
                我的视频库
              </h1>
              <p className="text-muted-foreground">
                你能掌握的知识都在这里，点击任一视频继续
              </p>
            </div>
            <VideoLibrary
              videos={libraryVideos}
              onVideoClick={() => setCurrentPage("video")}
              onDeleteVideo={(id) => console.log("Delete:", id)}
              onShareVideo={(id) => console.log("Share:", id)}
              onToggleFavorite={(id) =>
                console.log("Toggle favorite:", id)
              }
            />
          </main>
        </div>

        {/* Floating Feedback Button */}
        <FeedbackButton
          onClick={() => setShowFeedbackDialog(true)}
        />

        {/* Dialogs */}
        <ShareDialog
          isOpen={showShareDialog}
          onClose={() => setShowShareDialog(false)}
          videoTitle="Selected Video"
        />
        <FeedbackDialog
          isOpen={showFeedbackDialog}
          onClose={() => setShowFeedbackDialog(false)}
        />
      </>
    );
  }

  // Pricing Page
  if (currentPage === "pricing") {
    return (
      <>
        <div className="min-h-screen bg-background">
          <Header
            onNavigate={handleNavigate}
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onLogout={handleLogout}
            userName="用户123"
          />
          <PricingSection onPlanSelect={handlePlanSelect} />
        </div>

        {/* Floating Feedback Button */}
        <FeedbackButton
          onClick={() => setShowFeedbackDialog(true)}
        />

        {/* Dialogs */}
        <PaymentDialog
          isOpen={showPaymentDialog}
          onClose={() => setShowPaymentDialog(false)}
          planName={selectedPlan.name}
          price={selectedPlan.price}
          onSuccess={handlePaymentSuccess}
        />
        <FeedbackDialog
          isOpen={showFeedbackDialog}
          onClose={() => setShowFeedbackDialog(false)}
        />
      </>
    );
  }

  // Video Learning Page (default)
  return (
    <>
      <div className="min-h-screen bg-background">
        <Header
          onNavigate={handleNavigate}
          isLoggedIn={isLoggedIn}
          onLogin={handleLogin}
          onLogout={handleLogout}
          userName="用户123"
        />

        <main className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Video Player */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-2xl font-bold">
                    经济学基础：机会成本详解
                  </h1>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowShareDialog(true)}
                    className="gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    分享
                  </Button>
                </div>
                <VideoPlayer
                  videoUrl={videoUrl}
                  currentTime={currentVideoTime}
                  onTimeUpdate={setCurrentVideoTime}
                />
              </div>

              {/* Video Segments */}
              <VideoSegments
                segments={segments}
                onSegmentClick={handleSegmentClick}
                currentTime={currentVideoTime}
                videoDuration={1080}
              />

              {/* Video Recommendations */}
              <VideoRecommendations
                currentPlatform={currentVideoPlatform}
                onVideoSelect={handleRecommendedVideoSelect}
              />
            </div>

            {/* Right Column - Tabs */}
            <div className="lg:col-span-1">
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="h-[calc(100vh-8rem)]"
              >
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="chat">AI对话</TabsTrigger>
                  <TabsTrigger value="transcript">
                    逐字稿
                  </TabsTrigger>
                  <TabsTrigger value="notes">笔记</TabsTrigger>
                </TabsList>

                <TabsContent
                  value="chat"
                  className="h-[calc(100%-3rem)] mt-4"
                >
                  <ChatPanel
                    onTimestampClick={handleSegmentClick}
                    initialInputText={chatInputText}
                  />
                </TabsContent>

                <TabsContent
                  value="transcript"
                  className="h-[calc(100%-3rem)] mt-4"
                >
                  <TranscriptPanel
                    transcripts={transcripts}
                    onTimestampClick={handleSegmentClick}
                    onChatWithText={handleChatWithText}
                    onNoteWithText={handleNoteWithText}
                  />
                </TabsContent>

                <TabsContent
                  value="notes"
                  className="h-[calc(100%-3rem)] mt-4"
                >
                  <NotesPanel
                    currentTime={currentVideoTime}
                    onTimestampClick={handleSegmentClick}
                    initialInputText={noteInputText}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </div>

      {/* Floating Feedback Button */}
      <FeedbackButton
        onClick={() => setShowFeedbackDialog(true)}
      />

      {/* Dialogs */}
      <LoginDialog
        isOpen={showLoginDialog}
        onClose={() => setShowLoginDialog(false)}
        onLogin={() => setIsLoggedIn(true)}
      />
      <PaymentDialog
        isOpen={showPaymentDialog}
        onClose={() => setShowPaymentDialog(false)}
        planName={selectedPlan.name}
        price={selectedPlan.price}
        onSuccess={handlePaymentSuccess}
      />
      <ShareDialog
        isOpen={showShareDialog}
        onClose={() => setShowShareDialog(false)}
        videoTitle="经济学基础：机会成本详解"
      />
      <QuotaConfirmDialog
        isOpen={showQuotaConfirm}
        onClose={() => setShowQuotaConfirm(false)}
        remainingQuota={remainingQuota}
        onConfirm={handleConfirmQuota}
        videoTitle={selectedRecommendedVideo?.title}
      />
      <FeedbackDialog
        isOpen={showFeedbackDialog}
        onClose={() => setShowFeedbackDialog(false)}
      />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}