export type Section = 'dashboard' | 'sierra' | 'nova' | 'apex' | 'settings' | 'analytics' | 'notifications';
export type AdeStatus = 'active' | 'paused' | 'idle';

export interface Toast {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
}

export interface AppState {
  currentSection: Section;
  sidebarCollapsed: boolean;
  adeStatuses: { sierra: AdeStatus; nova: AdeStatus; apex: AdeStatus };
  notificationCount: number;
  toasts: Toast[];
}

export interface Job {
  id: string;
  customer: string;
  address: string;
  type: string;
  material?: string;
  sqft?: number;
  value: number;
  status: string;
  insurance: string | null;
  crew?: string;
  lead?: string;
  dayOf?: number;
  totalDays?: number;
  claimNum?: string;
}

export interface Lead {
  id: string;
  name: string;
  address: string;
  service: string;
  source: string;
  insurance: string | null;
  score: 'high' | 'medium' | 'low';
  status: string;
}

export interface Notification {
  id: string;
  time: string;
  ade: 'SIERRA' | 'NOVA' | 'APEX';
  message: string;
  actions: string[];
  read: boolean;
}

export interface ActivityEntry {
  time: string;
  text: string;
}
