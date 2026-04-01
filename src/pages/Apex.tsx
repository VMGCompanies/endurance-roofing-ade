import React, { useState, useEffect } from 'react';
import { HardHat, CloudRain, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '../components/ui/Badge.tsx';
import { ApproveButton, RejectButton } from '../components/ui/ActionButtons.tsx';
import { Modal } from '../components/ui/Modal.tsx';
import type { AdeStatus } from '../types/index.ts';

interface ApexProps {
  status: AdeStatus;
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

type ApexTab = 'schedule' | 'crew' | 'weather' | 'briefs' | 'quality';

const tabs: { id: ApexTab; label: string }[] = [
  { id: 'schedule', label: 'Production Schedule' },
  { id: 'crew', label: 'Crew & Resources' },
  { id: 'weather', label: 'Weather Intel' },
  { id: 'briefs', label: 'Daily Briefs' },
  { id: 'quality', label: 'Quality Checkpoints' },
];

interface KanbanJob {
  id: string;
  name: string;
  address: string;
  crew: string;
  startDate: string;
  value: number;
  progress: number;
  column: 'upcoming' | 'mobilizing' | 'in-progress' | 'punch-list' | 'complete';
}

const KANBAN_JOBS: KanbanJob[] = [
  { id: 'J1046', name: 'Kowalski Residence', address: '289 Buckley Rd, Aurora', crew: 'Crew A', startDate: 'Apr 8', value: 9800, progress: 0, column: 'upcoming' },
  { id: 'J1050', name: 'Parker HOA Block', address: '19 units, Parker CO', crew: 'TBD', startDate: 'Apr 15', value: 188000, progress: 0, column: 'upcoming' },
  { id: 'J1051', name: 'Daniels Residence', address: '6714 S Holly St, Littleton', crew: 'Crew C', startDate: 'Apr 11', value: 4400, progress: 0, column: 'upcoming' },
  { id: 'J1047', name: 'Denver Metro Church', address: '1100 Dahlia St, Denver', crew: 'Crew C', startDate: 'Apr 10', value: 54200, progress: 5, column: 'mobilizing' },
  { id: 'J1045', name: 'Sunrise Storage Facility', address: '4400 E 72nd Ave, Commerce City', crew: 'Crew D', startDate: 'Apr 3', value: 31400, progress: 60, column: 'in-progress' },
  { id: 'J1042', name: 'Martinez Residence', address: '1842 Platte River Dr, Brighton', crew: 'Crew A', startDate: 'Apr 5', value: 14200, progress: 65, column: 'in-progress' },
  { id: 'J1043', name: 'Thornton Commercial Plaza', address: '9201 Washington St, Thornton', crew: 'Crew B', startDate: 'Mar 28', value: 67800, progress: 43, column: 'in-progress' },
  { id: 'J1049', name: 'Williams Residence', address: '742 Elm Creek Blvd, Thornton', crew: 'Crew A', startDate: 'Mar 30', value: 11600, progress: 100, column: 'complete' },
];

const COLUMNS: { id: KanbanJob['column']; label: string; color: string }[] = [
  { id: 'upcoming', label: 'Upcoming', color: 'bg-gray-100 text-gray-700' },
  { id: 'mobilizing', label: 'Mobilizing', color: 'bg-blue-100 text-blue-700' },
  { id: 'in-progress', label: 'In Progress', color: 'bg-[#1A3A5C] text-white' },
  { id: 'punch-list', label: 'Punch List', color: 'bg-amber-100 text-amber-700' },
  { id: 'complete', label: 'Complete', color: 'bg-green-100 text-green-700' },
];

function KanbanBoard({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [jobs, setJobs] = useState(KANBAN_JOBS);
  const [moveModal, setMoveModal] = useState<{ job: KanbanJob; targetCol: KanbanJob['column'] } | null>(null);

  const colOrder: KanbanJob['column'][] = ['upcoming', 'mobilizing', 'in-progress', 'punch-list', 'complete'];

  const nextCol = (current: KanbanJob['column']): KanbanJob['column'] | null => {
    const idx = colOrder.indexOf(current);
    if (idx < colOrder.length - 1) return colOrder[idx + 1];
    return null;
  };

  const confirmMove = () => {
    if (!moveModal) return;
    setJobs(prev => prev.map(j => j.id === moveModal.job.id ? { ...j, column: moveModal.targetCol } : j));
    onAddToast('success', `${moveModal.job.name} moved to ${COLUMNS.find(c => c.id === moveModal.targetCol)?.label}`);
    setMoveModal(null);
  };

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {COLUMNS.map(col => {
          const colJobs = jobs.filter(j => j.column === col.id);
          return (
            <div key={col.id} className="flex-shrink-0 w-56">
              <div className={`flex items-center justify-between px-3 py-2 rounded-t-lg ${col.color}`}>
                <span className="text-xs font-bold uppercase tracking-wide">{col.label}</span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded-full bg-white/30">{colJobs.length}</span>
              </div>
              <div className="bg-[#F8F9FB] rounded-b-lg min-h-[300px] p-2 space-y-2 border border-[#E2E8F0] border-t-0">
                {colJobs.map(job => {
                  const nc = nextCol(job.column);
                  return (
                    <div key={job.id} className="bg-white rounded-lg border border-[#E2E8F0] p-3 shadow-sm hover:shadow-md transition-shadow">
                      <p className="text-[10px] font-mono text-[#64748B]">{job.id}</p>
                      <p className="text-xs font-bold text-[#1A202C] mt-0.5">{job.name}</p>
                      <p className="text-[10px] text-[#64748B] mt-0.5">{job.address}</p>
                      <p className="text-[10px] text-[#2E7D9F] font-medium mt-1">{job.crew} • {job.startDate}</p>
                      <p className="text-xs font-bold text-[#1A3A5C] mt-1">${job.value.toLocaleString()}</p>
                      {job.progress > 0 && (
                        <div className="mt-2">
                          <div className="w-full bg-gray-100 rounded-full h-1.5">
                            <div className="bg-[#2D7A4F] h-1.5 rounded-full" style={{ width: `${job.progress}%` }} />
                          </div>
                          <p className="text-[10px] text-[#64748B] mt-0.5">{job.progress}% complete</p>
                        </div>
                      )}
                      {nc && (
                        <button
                          onClick={() => setMoveModal({ job, targetCol: nc })}
                          className="mt-2 w-full text-[10px] font-semibold px-2 py-1 rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors"
                        >
                          Move to {COLUMNS.find(c => c.id === nc)?.label} →
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!moveModal} onClose={() => setMoveModal(null)} title="Move Job Stage">
        <div className="space-y-4">
          <p className="text-sm text-[#64748B]">
            Move <strong className="text-[#1A202C]">{moveModal?.job.name}</strong> to{' '}
            <strong className="text-[#1A3A5C]">{COLUMNS.find(c => c.id === moveModal?.targetCol)?.label}</strong>?
          </p>
          <div className="flex gap-3">
            <button onClick={confirmMove} className="flex-1 bg-[#1A3A5C] text-white font-semibold py-2 rounded text-sm hover:opacity-90 transition-opacity">
              CONFIRM MOVE
            </button>
            <button onClick={() => setMoveModal(null)} className="flex-1 border border-[#E2E8F0] text-[#64748B] font-semibold py-2 rounded text-sm hover:bg-gray-50 transition-colors">
              CANCEL
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function CrewTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const crews = [
    {
      name: 'Crew A',
      lead: 'Marco Sandoval',
      members: 3,
      currentJob: 'Martinez Residence, Brighton',
      jobId: 'J1042',
      dayOf: 2,
      totalDays: 3,
      nextJob: 'Kowalski Residence, Aurora (Apr 8)',
      hoursThisWeek: 38,
      utilization: 92,
      briefSent: true,
    },
    {
      name: 'Crew B',
      lead: 'Luis Ramirez',
      members: 4,
      currentJob: 'Thornton Commercial Plaza',
      jobId: 'J1043',
      dayOf: 3,
      totalDays: 7,
      nextJob: 'Parker HOA Block (Apr 15)',
      hoursThisWeek: 40,
      utilization: 87,
      briefSent: true,
    },
    {
      name: 'Crew C',
      lead: 'James Whitfield',
      members: 3,
      currentJob: 'Mobilizing: Denver Metro Church',
      jobId: 'J1047',
      dayOf: null,
      totalDays: null,
      nextJob: 'Denver Metro Church, Start Apr 10',
      hoursThisWeek: 24,
      utilization: 78,
      briefSent: true,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {crews.map((crew, i) => (
        <div key={i} className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="bg-[#1A3A5C] px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold">{crew.name}</p>
                <p className="text-white/70 text-xs mt-0.5">{crew.lead} (Lead) + {crew.members} crew</p>
              </div>
              <Badge variant="green">{crew.utilization}% util.</Badge>
            </div>
          </div>
          <div className="p-4 space-y-3">
            <div>
              <p className="text-[10px] text-[#64748B] uppercase font-semibold">Current Job</p>
              <p className="text-sm font-semibold text-[#1A202C] mt-0.5">{crew.currentJob}</p>
              <p className="text-xs text-[#64748B] font-mono">{crew.jobId}</p>
            </div>
            {crew.dayOf && crew.totalDays && (
              <div>
                <p className="text-[10px] text-[#64748B] uppercase font-semibold mb-1">Day {crew.dayOf} of {crew.totalDays}</p>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-[#2E7D9F] h-2 rounded-full" style={{ width: `${(crew.dayOf / crew.totalDays) * 100}%` }} />
                </div>
              </div>
            )}
            <div>
              <p className="text-[10px] text-[#64748B] uppercase font-semibold">Next Job</p>
              <p className="text-xs text-[#1A202C] mt-0.5">{crew.nextJob}</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
              <span className="text-xs text-[#64748B]">{crew.hoursThisWeek} hrs this week</span>
              <span className="text-xs font-medium text-[#2D7A4F] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> APEX Brief Sent 6:00am ✓
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function WeatherTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [alertDismissed, setAlertDismissed] = useState(false);

  const weatherData = [
    { job: 'J1042 — Martinez Residence', location: 'Brighton CO', today: '☀️ 72°F, Clear', tomorrow: '🌤️ 68°F', risk: 'LOW', rec: 'Proceed as scheduled' },
    { job: 'J1043 — Thornton Plaza', location: 'Thornton CO', today: '☀️ 70°F, Clear', tomorrow: '🌤️ 65°F', risk: 'LOW', rec: 'Proceed as scheduled' },
    { job: 'J1045 — Sunrise Storage', location: 'Commerce City CO', today: '⛅ 66°F, Partly Cloudy', tomorrow: '🌥️ 60°F', risk: 'LOW', rec: 'Proceed as scheduled' },
    { job: 'J1046 — Kowalski Res.', location: 'Aurora CO', today: '☀️ 71°F, Clear', tomorrow: '☀️ 69°F', risk: 'LOW', rec: 'Proceed Apr 8 as planned' },
    { job: 'J1047 — Denver Metro Church', location: 'Denver CO', today: '☀️ 68°F, Clear', tomorrow: '⛅ 64°F', risk: 'LOW', rec: 'Mobilization on track' },
    { job: 'J1051 — Daniels Residence', location: 'Littleton CO', today: '☀️ 70°F, Clear', tomorrow: '🌬️ 58°F, Windy', risk: 'HIGH', rec: 'APEX recommends reschedule to Apr 14' },
  ];

  return (
    <div className="space-y-4">
      {!alertDismissed && (
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-bold text-amber-900">⚠️ High Wind Event Forecast April 11</p>
            <p className="text-sm text-amber-800 mt-0.5">Littleton, Parker zones. APEX recommends rescheduling Daniels Repair to Apr 14.</p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <ApproveButton label="APPROVE RESCHEDULE" onApprove={() => { setAlertDismissed(true); onAddToast('success', 'Daniels Residence rescheduled to Apr 14'); }} />
            <button onClick={() => setAlertDismissed(true)} className="text-xs px-3 py-1.5 rounded border border-amber-300 text-amber-700 hover:bg-amber-100 transition-colors">
              DISMISS
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
            <tr>
              {['Job', 'Location', 'Today', 'Tomorrow', '7-Day Risk', 'APEX Recommendation'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {weatherData.map((row, i) => (
              <tr key={i} className={`hover:bg-[#F8F9FB] transition-colors ${row.risk === 'HIGH' ? 'bg-red-50/30' : ''}`}>
                <td className="px-4 py-3 text-xs font-medium text-[#1A202C]">{row.job}</td>
                <td className="px-4 py-3 text-xs text-[#64748B]">{row.location}</td>
                <td className="px-4 py-3 text-xs text-[#1A202C]">{row.today}</td>
                <td className="px-4 py-3 text-xs text-[#1A202C]">{row.tomorrow}</td>
                <td className="px-4 py-3">
                  <Badge variant={row.risk === 'HIGH' ? 'red' : row.risk === 'MED' ? 'amber' : 'green'}>{row.risk}</Badge>
                </td>
                <td className="px-4 py-3 text-xs text-[#64748B]">{row.rec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BriefsTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [autoSend, setAutoSend] = useState(true);

  const brief = `APEX DAILY BRIEF — CREW A — MARTINEZ RESIDENCE
================================================================
Date: Tuesday, April 8, 2026
Job: J1042 | 1842 Platte River Dr, Brighton CO 80601
Lead: Marco Sandoval | Crew A (4 total)

TODAY'S SCOPE (Day 2 of 3):
━━━━━━━━━━━━━━━━━━━━━━━━━━
• Continue field installation — GAF Timberline HDZ shingles
• Target sections: Rear slope + dormers (estimated 840 sq ft)
• Complete ridge cap installation (60 lin ft remaining)
• Install remaining drip edge — north and east fascia

MATERIAL ON-SITE:
━━━━━━━━━━━━━━━━
• GAF HDZ (Charcoal) — 18 sq remaining ✓
• Ridge Cap — 6 bundles ✓
• Ice & Water Shield — Complete ✓
• Drip Edge — 8 sticks remaining ✓

WEATHER: 72°F, Clear — Excellent conditions
WIND: 8 mph from SW — No restrictions

SAFETY REMINDERS:
━━━━━━━━━━━━━━━━
• Fall protection required above 6/12 pitch
• Use anchor points on ridge — pre-installed
• Hydration station: back of Crew A truck

PHOTOS REQUIRED:
━━━━━━━━━━━━━━━
□ Pre-work condition — dormers
□ Mid-day progress — rear slope
□ Ridge cap installation
□ End-of-day wrap

COMPLETION NOTE:
Homeowner (Mrs. Martinez) home today. Confirm completion
by 4pm — NOVA has invoice queued for same-day send.

APEX — Endurance Roofing LLC | Generated 6:00am ✓`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#1A202C]">Daily Brief — Crew A — Apr 8, 2026</h3>
          <p className="text-xs text-[#64748B] mt-0.5">Martinez Residence, Brighton CO</p>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <div
              onClick={() => setAutoSend(!autoSend)}
              className={`relative w-10 h-5 rounded-full transition-colors ${autoSend ? 'bg-[#2D7A4F]' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${autoSend ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
            <span className="text-xs font-medium text-[#1A202C]">
              {autoSend ? 'ON — Auto-send at 6:00am' : 'OFF — Manual send'}
            </span>
          </label>
          <button
            onClick={() => onAddToast('success', 'Daily brief sent to Crew A')}
            className="px-4 py-2 text-xs font-semibold rounded bg-[#1A3A5C] text-white hover:opacity-90 transition-opacity"
          >
            SEND BRIEF
          </button>
        </div>
      </div>
      <pre className="bg-[#1A202C] text-green-400 text-xs p-5 rounded-lg overflow-auto font-mono leading-relaxed whitespace-pre-wrap scrollbar-thin">
        {brief}
      </pre>
    </div>
  );
}

function QualityTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [checks, setChecks] = useState({
    preJobScope: true, preJobHazards: true, preJobMaterials: true, preJobPermit: true, preJobSafety: true,
    midDecking: true, midIceShield: true, midDripEdge: true, midFlashing: false, midProgress: false,
    finalRidgeCap: false, finalGutterCheck: false, finalCleanup: false, finalPhotos: false, finalPunch: false,
  });

  const totalChecked = Object.values(checks).filter(Boolean).length;
  const totalItems = Object.keys(checks).length;

  const toggle = (key: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const sections = [
    {
      title: 'Pre-Job Checklist',
      items: [
        { key: 'preJobScope' as const, label: 'Scope reviewed with crew' },
        { key: 'preJobHazards' as const, label: 'Hazard assessment complete' },
        { key: 'preJobMaterials' as const, label: 'Materials verified on-site' },
        { key: 'preJobPermit' as const, label: 'Permit posted at property' },
        { key: 'preJobSafety' as const, label: 'Safety gear inspected' },
      ]
    },
    {
      title: 'Mid-Job Inspection',
      items: [
        { key: 'midDecking' as const, label: 'Decking condition documented' },
        { key: 'midIceShield' as const, label: 'Ice & water shield installed' },
        { key: 'midDripEdge' as const, label: 'Drip edge secured' },
        { key: 'midFlashing' as const, label: 'Flashings sealed & fastened' },
        { key: 'midProgress' as const, label: 'Mid-day progress photos uploaded' },
      ]
    },
    {
      title: 'Final Inspection',
      items: [
        { key: 'finalRidgeCap' as const, label: 'Ridge cap installed to spec' },
        { key: 'finalGutterCheck' as const, label: 'Gutters cleared of debris' },
        { key: 'finalCleanup' as const, label: 'Site cleanup complete' },
        { key: 'finalPhotos' as const, label: 'Final photos submitted' },
        { key: 'finalPunch' as const, label: 'Punch list signed by crew lead' },
      ]
    }
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-[#1A202C]">Martinez Residence — J1042</h3>
          <Badge variant={totalChecked === totalItems ? 'green' : 'amber'}>{totalChecked}/{totalItems} Complete</Badge>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
          <div className="bg-[#2D7A4F] h-2 rounded-full transition-all" style={{ width: `${(totalChecked / totalItems) * 100}%` }} />
        </div>
        <p className="text-xs text-[#64748B]">12/20 photos submitted via CompanyCam</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {sections.map((section, si) => (
          <div key={si} className="bg-white rounded-lg border border-[#E2E8F0] p-4">
            <h4 className="text-xs font-bold text-[#64748B] uppercase tracking-wide mb-3">{section.title}</h4>
            <div className="space-y-2">
              {section.items.map((item) => (
                <label key={item.key} className="flex items-center gap-2 cursor-pointer group">
                  <div
                    onClick={() => toggle(item.key)}
                    className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${checks[item.key] ? 'bg-[#2D7A4F] border-[#2D7A4F]' : 'border-gray-300 bg-white'}`}
                  >
                    {checks[item.key] && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-xs ${checks[item.key] ? 'text-[#64748B] line-through' : 'text-[#1A202C]'}`}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#F8F9FB] border border-[#E2E8F0] rounded-lg p-4 flex items-start gap-3">
        <Clock className="w-4 h-4 text-[#2E7D9F] flex-shrink-0 mt-0.5" />
        <p className="text-xs text-[#64748B]">
          <strong className="text-[#1A202C]">APEX Trigger:</strong> Upon completion of Final Inspection checklist, APEX will automatically notify NOVA to release the completion invoice for Williams Residence and trigger the Google review request sequence via SIERRA.
        </p>
      </div>
    </div>
  );
}

export function Apex({ status, onAddToast }: ApexProps) {
  const [activeTab, setActiveTab] = useState<ApexTab>('schedule');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* ADE Profile Card */}
      <div className="bg-[#2D7A4F] rounded-xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
              <HardHat className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">APEX</h2>
              <p className="text-white/80 text-sm mt-0.5">Production Manager ADE — Scheduling, crew, weather intel & quality control</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-amber-500/20 text-amber-300'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status === 'active' ? 'bg-green-400 pulse-dot' : 'bg-amber-400'}`} />
                  {status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[['8', 'Active Jobs'], ['3', 'Crews Deployed'], ['87%', 'Utilization']].map(([val, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold">{val}</p>
                <p className="text-white/60 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#E2E8F0]">
        <div className="flex gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#2D7A4F] text-[#2D7A4F]' : 'border-transparent text-[#64748B] hover:text-[#1A202C]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-gray-100 rounded-lg" />)}
        </div>
      ) : (
        <>
          {activeTab === 'schedule' && <KanbanBoard onAddToast={onAddToast} />}
          {activeTab === 'crew' && <CrewTab onAddToast={onAddToast} />}
          {activeTab === 'weather' && <WeatherTab onAddToast={onAddToast} />}
          {activeTab === 'briefs' && <BriefsTab onAddToast={onAddToast} />}
          {activeTab === 'quality' && <QualityTab onAddToast={onAddToast} />}
        </>
      )}
    </div>
  );
}
