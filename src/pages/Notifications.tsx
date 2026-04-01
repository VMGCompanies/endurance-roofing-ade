import React, { useState, useEffect } from 'react';
import { Bell, Check } from 'lucide-react';
import { Badge } from '../components/ui/Badge.tsx';
import { ApproveButton, RejectButton } from '../components/ui/ActionButtons.tsx';
import { NOTIFICATIONS } from '../data/mockData.ts';
import type { Notification } from '../types/index.ts';

interface NotificationsProps {
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  notifications: Notification[];
}

type FilterType = 'all' | 'approvals' | 'SIERRA' | 'NOVA' | 'APEX';

const adeBadgeVariant = (ade: string): 'navy' | 'blue' | 'green' => {
  if (ade === 'SIERRA') return 'navy';
  if (ade === 'NOVA') return 'blue';
  return 'green';
};

export function Notifications({ onAddToast, onMarkRead, onMarkAllRead, notifications }: NotificationsProps) {
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    notifications.forEach(n => {
      if (!n.read) onMarkRead(n.id);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = notifications.filter(n => {
    if (filter === 'all') return true;
    if (filter === 'approvals') return n.actions.length > 0;
    return n.ade === filter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-[#1A3A5C] flex items-center justify-center">
              <Bell className="w-5 h-5 text-white" />
            </div>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#B83232] text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 min-w-[18px] min-h-[18px] flex items-center justify-center px-1">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#1A202C]">Notifications Center</h1>
            <p className="text-sm text-[#64748B]">{notifications.length} notifications — {unreadCount} unread</p>
          </div>
        </div>
        <button
          onClick={() => { onMarkAllRead(); onAddToast('info', 'All notifications marked as read'); }}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50 transition-colors"
        >
          <Check className="w-4 h-4" /> Mark All Read
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex gap-2">
        {(['all', 'approvals', 'SIERRA', 'NOVA', 'APEX'] as FilterType[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm font-semibold rounded-full border transition-colors ${
              filter === f
                ? 'bg-[#1A3A5C] text-white border-[#1A3A5C]'
                : 'border-[#E2E8F0] text-[#64748B] hover:border-[#1A3A5C] hover:text-[#1A3A5C]'
            }`}
          >
            {f === 'all' ? 'All' : f === 'approvals' ? 'Pending Approvals' : f}
          </button>
        ))}
      </div>

      {/* Notification Feed */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-[#64748B]">
            <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No notifications match this filter.</p>
          </div>
        )}
        {filtered.map(notif => (
          <div
            key={notif.id}
            className={`bg-white rounded-lg border border-[#E2E8F0] p-4 transition-all ${!notif.read ? 'border-l-4 border-l-[#1A3A5C]' : ''}`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-0.5">
                <Badge variant={adeBadgeVariant(notif.ade)}>{notif.ade}</Badge>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-[#64748B]">{notif.time}</span>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-[#B83232] flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-[#1A202C]">{notif.message}</p>
                {notif.actions.length > 0 && (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {notif.actions.map((action, i) => {
                      const isApprove = action.startsWith('APPROVE') || action === 'LOG OUTCOME';
                      if (isApprove) {
                        return (
                          <ApproveButton
                            key={i}
                            label={action}
                            onApprove={() => {
                              onMarkRead(notif.id);
                              onAddToast('success', `Action approved — ${notif.ade} processing`);
                            }}
                          />
                        );
                      }
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            onMarkRead(notif.id);
                            onAddToast('info', `${action} — ${notif.ade}`);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors"
                        >
                          {action}
                        </button>
                      );
                    })}
                    {notif.actions.some(a => a.startsWith('APPROVE') || a === 'APPROVE PO' || a === 'APPROVE SEND') && (
                      <RejectButton
                        label="REJECT"
                        onReject={(reason) => {
                          onMarkRead(notif.id);
                          onAddToast('warning', `${notif.ade}: Rejected — ${reason}`);
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
