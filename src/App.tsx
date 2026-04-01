import { useState, useCallback } from 'react';
import type { Section, AdeStatus, Toast } from './types/index.ts';
import { TopBar } from './components/layout/TopBar.tsx';
import { Sidebar } from './components/layout/Sidebar.tsx';
import { ToastContainer } from './components/ui/Toast.tsx';
import { Dashboard } from './pages/Dashboard.tsx';
import { Sierra } from './pages/Sierra.tsx';
import { Nova } from './pages/Nova.tsx';
import { Apex } from './pages/Apex.tsx';
import { Settings } from './pages/Settings.tsx';
import { Analytics } from './pages/Analytics.tsx';
import { Notifications } from './pages/Notifications.tsx';
import { useNotifications } from './hooks/useNotifications.ts';

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [adeStatuses, setAdeStatuses] = useState<{ sierra: AdeStatus; nova: AdeStatus; apex: AdeStatus }>({
    sierra: 'active',
    nova: 'active',
    apex: 'active',
  });
  const [toasts, setToasts] = useState<Toast[]>([]);

  const { notifications, markRead, markAllRead, unreadCount } = useNotifications();

  const addToast = useCallback((type: Toast['type'], message: string) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, type, message }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const handlePauseAll = () => {
    setAdeStatuses({ sierra: 'paused', nova: 'paused', apex: 'paused' });
    addToast('warning', 'All ADE automation paused — pending actions held for review');
  };

  const handleResumeAll = () => {
    setAdeStatuses({ sierra: 'active', nova: 'active', apex: 'active' });
    addToast('success', 'All ADE automation resumed — processing queued actions');
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard adeStatuses={adeStatuses} onNavigate={setCurrentSection} onAddToast={addToast} />;
      case 'sierra':
        return <Sierra status={adeStatuses.sierra} onAddToast={addToast} />;
      case 'nova':
        return <Nova status={adeStatuses.nova} onAddToast={addToast} />;
      case 'apex':
        return <Apex status={adeStatuses.apex} onAddToast={addToast} />;
      case 'settings':
        return <Settings onAddToast={addToast} />;
      case 'analytics':
        return <Analytics onAddToast={addToast} />;
      case 'notifications':
        return (
          <Notifications
            notifications={notifications}
            onAddToast={addToast}
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#F4F6F9] overflow-hidden">
      <TopBar
        adeStatuses={adeStatuses}
        notificationCount={unreadCount}
        onPauseAll={handlePauseAll}
        onResumeAll={handleResumeAll}
        onNavigate={setCurrentSection}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          currentSection={currentSection}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(c => !c)}
          onNavigate={setCurrentSection}
          notificationCount={unreadCount}
        />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {renderSection()}
        </main>
      </div>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
