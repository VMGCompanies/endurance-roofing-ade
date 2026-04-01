import React from 'react';
import {
  LayoutDashboard, Bot, ClipboardList, HardHat,
  Settings, BarChart3, Bell, ChevronLeft, ChevronRight
} from 'lucide-react';
import type { Section } from '../../types/index.ts';

interface SidebarProps {
  currentSection: Section;
  collapsed: boolean;
  onToggle: () => void;
  onNavigate: (section: Section) => void;
  notificationCount: number;
}

const navItems: { id: Section; icon: React.ElementType; label: string; sublabel?: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'sierra', icon: Bot, label: 'SIERRA', sublabel: 'Sales Support' },
  { id: 'nova', icon: ClipboardList, label: 'NOVA', sublabel: 'Office Manager' },
  { id: 'apex', icon: HardHat, label: 'APEX', sublabel: 'Production Mgr' },
  { id: 'settings', icon: Settings, label: 'Settings & Integrations' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics & Reporting' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
];

export function Sidebar({ currentSection, collapsed, onToggle, onNavigate, notificationCount }: SidebarProps) {
  return (
    <aside className={`flex-shrink-0 bg-white border-r border-[#E2E8F0] flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
      {/* Toggle */}
      <div className="h-16 flex items-center justify-end px-3 border-b border-[#E2E8F0] flex-shrink-0">
        <button
          onClick={onToggle}
          className="w-8 h-8 flex items-center justify-center rounded text-[#64748B] hover:bg-[#F8F9FB] hover:text-[#1A3A5C] transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto scrollbar-thin">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = currentSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors group ${
                active
                  ? 'bg-[#1A3A5C] text-white'
                  : 'text-[#64748B] hover:bg-[#F8F9FB] hover:text-[#1A3A5C]'
              }`}
            >
              <div className="relative flex-shrink-0">
                <Icon className="w-5 h-5" />
                {item.id === 'notifications' && notificationCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#B83232] text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{item.label}</div>
                  {item.sublabel && (
                    <div className={`text-xs truncate ${active ? 'text-white/70' : 'text-[#64748B]'}`}>
                      {item.sublabel}
                    </div>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Branding */}
      <div className={`px-4 py-4 border-t border-[#E2E8F0] flex-shrink-0 ${collapsed ? 'px-2 text-center' : ''}`}>
        {collapsed ? (
          <div className="w-8 h-8 rounded bg-[#1A3A5C] flex items-center justify-center mx-auto">
            <span className="text-white text-xs font-bold">N</span>
          </div>
        ) : (
          <div>
            <p className="text-[10px] text-[#64748B] uppercase tracking-widest font-semibold">Powered by</p>
            <p className="text-sm font-bold text-[#1A3A5C] mt-0.5">Neuralogic</p>
            <p className="text-[10px] text-[#64748B]">Autonomous Decision Engine</p>
          </div>
        )}
      </div>
    </aside>
  );
}
