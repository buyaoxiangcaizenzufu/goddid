import { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminUsers } from './components/admin/AdminUsers';
import { AdminVideos } from './components/admin/AdminVideos';
import { AdminFeedback } from './components/admin/AdminFeedback';
import { AdminOrders } from './components/admin/AdminOrders';
import { AdminSettings } from './components/admin/AdminSettings';

type AdminPage = 'dashboard' | 'users' | 'videos' | 'feedback' | 'orders' | 'settings';

function AdminAppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<AdminPage>('dashboard');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'users':
        return <AdminUsers />;
      case 'videos':
        return <AdminVideos />;
      case 'feedback':
        return <AdminFeedback />;
      case 'orders':
        return <AdminOrders />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AdminLayout
      currentPage={currentPage}
      onNavigate={(page) => setCurrentPage(page as AdminPage)}
      onLogout={handleLogout}
    >
      {renderPage()}
    </AdminLayout>
  );
}

export default function AdminApp() {
  return (
    <ThemeProvider>
      <AdminAppContent />
    </ThemeProvider>
  );
}
