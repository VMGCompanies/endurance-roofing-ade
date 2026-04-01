import React, { useState, useEffect, useRef } from 'react';
import {
  Users, DollarSign, FileText, HardHat, Activity,
  ChevronUp, ChevronDown
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { KpiCard } from '../components/ui/KpiCard.tsx';
import { ApproveButton, RejectButton } from '../components/ui/ActionButtons.tsx';
import { PIPELINE_DATA, SIERRA_LOG_ENTRIES, NOVA_LOG_ENTRIES, APEX_LOG_ENTRIES } from '../data/mockData.ts';
import type { AdeStatus, Section, ActivityEntry } from '../types/index.ts';

interface DashboardProps {
  adeStatuses: { sierra: AdeStatus; nova: AdeStatus; apex: AdeStatus };
  onNavigate: (section: Section) => void;
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

function AdeActivityPanel({
  name,
  color,
  status,
  initialEntries,
  cycleEntries,
  pendingAction,
  onApprove,
  onReject,
}: {
  name: string;
  color: string;
  status: AdeStatus;
  initialEntries: string[];
  cycleEntries: string[];
  pendingAction: string;
  onApprove: () => void;
  onReject: (reason: string, notes: string) => void;
}) {
  const [entries, setEntries] = useState<ActivityEntry[]>(
    initialEntries.map(text => ({ time: '', text }))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const cycleIndex = useRef(0);

  useEffect(() => {
    if (status !== 'active') return;
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
      const text = cycleEntries[cycleIndex.current % cycleEntries.length];
      cycleIndex.current += 1;
      setEntries(prev => [...prev.slice(-20), { time: timeStr, text }]);
    }, 4000);
    return () => clearInterval(interval);
  }, [status, cycleEntries]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [entries]);

  const statusColors = {
    active: 'bg-green-100 text-green-700',
    paused: 'bg-amber-100 text-amber-700',
    idle: 'bg-gray-100 text-gray-500',
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#E2E8F0] flex flex-col overflow-hidden">
      <div className={`px-4 py-3 flex items-center justify-between`} style={{ backgroundColor: color }}>
        <div>
          <span className="text-white font-bold text-sm tracking-wide">{name}</span>
          <p className="text-white/70 text-xs mt-0.5">
            {status === 'active' ? 'Currently processing...' : status === 'paused' ? 'Automation paused' : 'Idle'}
          </p>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[status]}`}>
          {status.toUpperCase()}
        </span>
      </div>

      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-1 bg-[#F8F9FB] font-mono text-xs"
        style={{ minHeight: '180px', maxHeight: '200px' }}
      >
        {entries.map((entry, i) => (
          <div key={i} className="flex gap-2">
            {entry.time && <span className="text-[#64748B] flex-shrink-0">{entry.time}</span>}
            <span className={`${entry.text.includes('▶') ? 'text-[#C68B1A] font-semibold' : 'text-[#1A202C]'}`}>
              {entry.text}
            </span>
          </div>
        ))}
        {status === 'paused' && (
          <div className="text-amber-600 font-semibold">⏸ Paused by Admin</div>
        )}
      </div>

      <div className="px-4 py-3 border-t border-[#E2E8F0] bg-white">
        <p className="text-[10px] text-[#64748B] uppercase font-semibold mb-2">Pending Action</p>
        <p className="text-xs text-[#1A202C] mb-3">{pendingAction}</p>
        <div className="flex gap-2">
          <ApproveButton onApprove={onApprove} />
          <button className="px-3 py-1.5 text-xs font-semibold rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50 transition-colors">
            EDIT
          </button>
          <RejectButton onReject={onReject} />
        </div>
      </div>
    </div>
  );
}

const SCHEDULE = [
  { day: 'Mon Apr 7', jobs: ['Crew A — Martinez Residence, Brighton (Day 2 of 3)', 'Crew B — Thornton Plaza, Day 3 of 7'] },
  { day: 'Tue Apr 8', jobs: ['Crew A — Martinez Residence, Brighton (Final)', 'Crew B — Thornton Plaza, Day 4 of 7', 'Inspection: 10am — Patel Res, Firestone'] },
  { day: 'Wed Apr 9', jobs: ['Crew B — Thornton Plaza, Day 5 of 7', 'Crew A — Mobilizing: Kowalski, Aurora', 'Inspection: 2pm — Sandra Nguyen, Westminster'] },
  { day: 'Thu Apr 10', jobs: ['Crew A — Kowalski Residence, Aurora (Day 1)', 'Crew B — Thornton Plaza, Day 6 of 7', 'Crew C — Denver Metro Church, Mobilize'] },
  { day: 'Fri Apr 11', jobs: ['Crew A — Kowalski Residence (Day 2)', 'Crew B — Thornton Plaza (Final)', 'Crew C — Denver Metro Church (Day 1)'] },
];

export function Dashboard({ adeStatuses, onNavigate, onAddToast }: DashboardProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  const handleApprove = (adeName: string) => {
    onAddToast('success', `Action approved — ${adeName} processing`);
  };

  const handleReject = (adeName: string, reason: string) => {
    onAddToast('warning', `${adeName}: Human rejected — ${reason}`);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg border border-[#E2E8F0] p-5 animate-pulse">
              <div className="h-12 w-12 rounded-lg bg-gray-200 mb-3" />
              <div className="h-4 w-20 bg-gray-200 rounded mb-2" />
              <div className="h-7 w-16 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-4">
        <KpiCard
          title="Active Pipeline"
          value="34 leads"
          delta="+12% vs last month"
          deltaPositive={true}
          icon={Users}
          iconColor="text-[#2E7D9F]"
          iconBg="bg-blue-50"
          onClick={() => onNavigate('sierra')}
        />
        <KpiCard
          title="MTD Revenue"
          value="$187,400"
          delta="+8.3% vs target"
          deltaPositive={true}
          icon={DollarSign}
          iconColor="text-[#2D7A4F]"
          iconBg="bg-green-50"
          onClick={() => onNavigate('analytics')}
        />
        <KpiCard
          title="Pending Claims"
          value="6 claims"
          delta="-2 vs last week"
          deltaPositive={true}
          icon={FileText}
          iconColor="text-[#C68B1A]"
          iconBg="bg-amber-50"
          onClick={() => onNavigate('nova')}
        />
        <KpiCard
          title="Jobs In Production"
          value="8 active"
          delta="+1 this week"
          deltaPositive={true}
          icon={HardHat}
          iconColor="text-[#1A3A5C]"
          iconBg="bg-slate-100"
          onClick={() => onNavigate('apex')}
        />
        <KpiCard
          title="Crew Utilization"
          value="87%"
          delta="+4% vs last week"
          deltaPositive={true}
          icon={Activity}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
          onClick={() => onNavigate('apex')}
        />
      </div>

      {/* ADE Live Activity Panels */}
      <div className="grid grid-cols-3 gap-4">
        <AdeActivityPanel
          name="SIERRA — Sales Support"
          color="#1A3A5C"
          status={adeStatuses.sierra}
          initialEntries={SIERRA_LOG_ENTRIES}
          cycleEntries={SIERRA_LOG_ENTRIES}
          pendingAction="Approve inspection appointment for Patel Residence — Wed Apr 9, 10:00am"
          onApprove={() => handleApprove('SIERRA')}
          onReject={(reason) => handleReject('SIERRA', reason)}
        />
        <AdeActivityPanel
          name="NOVA — Office Manager"
          color="#2E7D9F"
          status={adeStatuses.nova}
          initialEntries={NOVA_LOG_ENTRIES}
          cycleEntries={NOVA_LOG_ENTRIES}
          pendingAction="Approve invoice send — Williams Residence — $11,600 via email & SMS"
          onApprove={() => handleApprove('NOVA')}
          onReject={(reason) => handleReject('NOVA', reason)}
        />
        <AdeActivityPanel
          name="APEX — Production Manager"
          color="#2D7A4F"
          status={adeStatuses.apex}
          initialEntries={APEX_LOG_ENTRIES}
          cycleEntries={APEX_LOG_ENTRIES}
          pendingAction="Approve PO release — SRS Distribution — $28,440 for Thornton Plaza"
          onApprove={() => handleApprove('APEX')}
          onReject={(reason) => handleReject('APEX', reason)}
        />
      </div>

      {/* Pipeline + Schedule */}
      <div className="grid grid-cols-5 gap-4">
        {/* Pipeline Funnel */}
        <div className="col-span-2 bg-white rounded-lg shadow-sm border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-4">Pipeline Funnel</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={PIPELINE_DATA} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" tick={{ fontSize: 11, fill: '#1A202C' }} axisLine={false} tickLine={false} width={130} />
              <Tooltip
                contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                cursor={{ fill: '#F8F9FB' }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {PIPELINE_DATA.map((_, index) => (
                  <Cell
                    key={index}
                    fill={index === 0 ? '#2E7D9F' : index === PIPELINE_DATA.length - 1 ? '#2D7A4F' : '#1A3A5C'}
                    opacity={1 - index * 0.1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Schedule */}
        <div className="col-span-3 bg-white rounded-lg shadow-sm border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-4">Upcoming Schedule</h3>
          <div className="space-y-2">
            {SCHEDULE.map((day, i) => (
              <div key={i} className={`rounded-lg border border-[#E2E8F0] overflow-hidden ${i === 0 ? 'border-[#1A3A5C]' : ''}`}>
                <div className={`px-3 py-1.5 text-xs font-semibold ${i === 0 ? 'bg-[#1A3A5C] text-white' : 'bg-[#F8F9FB] text-[#64748B]'}`}>
                  {day.day}
                </div>
                <div className="px-3 py-2 space-y-1">
                  {day.jobs.map((job, j) => (
                    <p key={j} className={`text-xs ${job.includes('Inspection') ? 'text-[#C68B1A] font-medium' : 'text-[#1A202C]'}`}>
                      • {job}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
