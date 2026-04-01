import React, { useState, useEffect } from 'react';
import { Bell, Pause, Play } from 'lucide-react';
import type { AdeStatus, Section } from '../../types/index.ts';
import { Modal } from '../ui/Modal.tsx';

interface TopBarProps {
  adeStatuses: { sierra: AdeStatus; nova: AdeStatus; apex: AdeStatus };
  notificationCount: number;
  onPauseAll: () => void;
  onResumeAll: () => void;
  onNavigate: (section: Section) => void;
}

function AdePill({ name, status }: { name: string; status: AdeStatus }) {
  const colors = {
    active: 'bg-green-50 text-green-700 border-green-200',
    paused: 'bg-amber-50 text-amber-700 border-amber-200',
    idle: 'bg-gray-100 text-gray-500 border-gray-200',
  };
  const dotColors = {
    active: 'bg-green-500',
    paused: 'bg-amber-500',
    idle: 'bg-gray-400',
  };
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${colors[status]}`}>
      <span className={`w-2 h-2 rounded-full ${dotColors[status]} ${status === 'active' ? 'pulse-dot' : ''}`} />
      {name}
      <span className="font-normal opacity-70 uppercase tracking-wide">{status}</span>
    </div>
  );
}

export function TopBar({ adeStatuses, notificationCount, onPauseAll, onResumeAll, onNavigate }: TopBarProps) {
  const [time, setTime] = useState(new Date());
  const [pauseModalOpen, setPauseModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const allPaused = Object.values(adeStatuses).every(s => s === 'paused');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePauseConfirm = () => {
    setPauseModalOpen(false);
    onPauseAll();
  };

  const handleResumeConfirm = () => {
    setResumeModalOpen(false);
    onResumeAll();
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-6 flex-shrink-0 z-30 relative">
        {/* Left */}
        <div className="flex flex-col">
          <span className="text-base font-bold text-[#1A3A5C] leading-tight">Endurance Roofing LLC</span>
          <span className="text-xs text-[#64748B]">ADE Operations Center</span>
        </div>

        {/* Center */}
        <div className="flex items-center gap-2">
          <AdePill name="SIERRA" status={adeStatuses.sierra} />
          <AdePill name="NOVA" status={adeStatuses.nova} />
          <AdePill name="APEX" status={adeStatuses.apex} />
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-mono text-[#64748B] tabular-nums">
            {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>

          <button
            onClick={() => onNavigate('notifications')}
            className="relative text-[#64748B] hover:text-[#1A3A5C] transition-colors"
          >
            <Bell className="w-5 h-5" />
            {notificationCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#B83232] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>

          {allPaused ? (
            <button
              onClick={() => setResumeModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-[#2D7A4F] text-white hover:bg-green-700 transition-colors"
            >
              <Play className="w-3.5 h-3.5" /> RESUME ALL
            </button>
          ) : (
            <button
              onClick={() => setPauseModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-[#B83232] text-white hover:bg-red-800 transition-colors"
            >
              <Pause className="w-3.5 h-3.5" /> PAUSE ALL
            </button>
          )}
        </div>
      </header>

      <Modal open={pauseModalOpen} onClose={() => setPauseModalOpen(false)} title="Pause All ADE Automation?">
        <div className="space-y-4">
          <p className="text-sm text-[#64748B]">All pending actions will be held for review. Active processes will complete their current step before pausing.</p>
          <div className="bg-amber-50 border border-amber-200 rounded p-3 text-sm text-amber-800">
            SIERRA, NOVA, and APEX will enter PAUSED state. No automated actions will be taken until resumed.
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={handlePauseConfirm} className="flex-1 bg-[#B83232] text-white font-semibold py-2 rounded text-sm hover:bg-red-800 transition-colors">
              CONFIRM PAUSE
            </button>
            <button onClick={() => setPauseModalOpen(false)} className="flex-1 border border-[#E2E8F0] text-[#64748B] font-semibold py-2 rounded text-sm hover:bg-gray-50 transition-colors">
              CANCEL
            </button>
          </div>
        </div>
      </Modal>

      <Modal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} title="Resume All ADE Automation?">
        <div className="space-y-4">
          <p className="text-sm text-[#64748B]">All three ADE agents (SIERRA, NOVA, APEX) will resume automated processing. Queued actions will be reviewed before executing.</p>
          <div className="flex gap-3 pt-2">
            <button onClick={handleResumeConfirm} className="flex-1 bg-[#2D7A4F] text-white font-semibold py-2 rounded text-sm hover:bg-green-700 transition-colors">
              CONFIRM RESUME
            </button>
            <button onClick={() => setResumeModalOpen(false)} className="flex-1 border border-[#E2E8F0] text-[#64748B] font-semibold py-2 rounded text-sm hover:bg-gray-50 transition-colors">
              CANCEL
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
