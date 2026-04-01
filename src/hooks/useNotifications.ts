import { useState } from 'react';
import { NOTIFICATIONS } from '../data/mockData.ts';
import type { Notification } from '../types/index.ts';

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);

  const markRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return { notifications, markRead, markAllRead, unreadCount };
}
