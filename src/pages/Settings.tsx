import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Lock, CheckCircle2, XCircle, Link, AlertCircle } from 'lucide-react';
import { Badge } from '../components/ui/Badge.tsx';
import { Modal } from '../components/ui/Modal.tsx';

interface SettingsProps {
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

type SettingsTab = 'general' | 'ade' | 'integrations' | 'users' | 'audit' | 'security';

const tabs: { id: SettingsTab; label: string }[] = [
  { id: 'general', label: 'General' },
  { id: 'ade', label: 'ADE Configuration' },
  { id: 'integrations', label: 'API Integrations' },
  { id: 'users', label: 'Users & Permissions' },
  { id: 'audit', label: 'Audit Log' },
  { id: 'security', label: 'Data & Security' },
];

const TERRITORIES = [
  'Brighton', 'Denver', 'Thornton', 'Aurora', 'Arvada', 'Littleton',
  'Parker', 'Westminster', 'Broomfield', 'Erie', 'Firestone', 'Fort Lupton',
  'Lakewood', 'Commerce City', 'Northglenn', 'Castle Rock',
];

const INTEGRATIONS = [
  { name: 'JobNimbus', desc: 'CRM & job management', status: 'connected' },
  { name: 'AccuLynx', desc: 'Roofing-specific CRM', status: 'not-connected' },
  { name: 'QuickBooks Online', desc: 'Accounting & invoicing', status: 'connected' },
  { name: 'CompanyCam', desc: 'Job site photo management', status: 'connected' },
  { name: 'EagleView / QuickMeasure', desc: 'Aerial roof measurements', status: 'connected' },
  { name: 'Xactimate / Xactanalysis', desc: 'Insurance estimating platform', status: 'not-connected' },
  { name: 'CoreLogic / Verisk', desc: 'Property data & analytics', status: 'connected' },
  { name: 'National Weather Service / Tomorrow.io', desc: 'Weather intelligence', status: 'connected' },
  { name: 'Twilio', desc: 'SMS communications', status: 'connected' },
  { name: 'SendGrid', desc: 'Email delivery', status: 'connected' },
  { name: 'DocuSign', desc: 'Digital signatures', status: 'connected' },
  { name: 'Google Maps / Places API', desc: 'Location & property data', status: 'connected' },
  { name: 'SRS Distribution API', desc: 'Supplier materials & pricing', status: 'pending' },
  { name: 'Stripe / ACH', desc: 'Payment processing', status: 'connected' },
  { name: 'Zapier / Webhook Gateway', desc: 'Workflow automation bridge', status: 'not-connected' },
];

function ToggleSwitch({ on, onChange, locked, lockedOff }: { on: boolean; onChange: (v: boolean) => void; locked?: boolean; lockedOff?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {(locked || lockedOff) && <Lock className={`w-3.5 h-3.5 ${lockedOff ? 'text-[#B83232]' : 'text-[#64748B]'}`} />}
      <div
        onClick={() => !locked && !lockedOff && onChange(!on)}
        className={`relative w-10 h-5 rounded-full transition-colors ${locked || lockedOff ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} ${on && !lockedOff ? 'bg-[#2D7A4F]' : lockedOff ? 'bg-[#B83232]/30' : 'bg-gray-300'}`}
      >
        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${on && !lockedOff ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </div>
    </div>
  );
}

function GeneralTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [selectedTerritories, setSelectedTerritories] = useState<string[]>(TERRITORIES);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
        <h3 className="text-sm font-bold text-[#1A202C] mb-4">Company Profile</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Company Name', value: 'Endurance Roofing LLC' },
            { label: 'Phone', value: '720-236-5659' },
            { label: 'Email', value: 'info@enduranceroofing.net' },
            { label: 'Address', value: '4763 Carmichael Ct, Brighton, CO 80603' },
            { label: 'Since', value: '2015' },
            { label: 'Experience', value: '30+ years' },
          ].map(field => (
            <div key={field.label}>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">{field.label}</label>
              <input
                defaultValue={field.value}
                className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
              />
            </div>
          ))}
        </div>
        <button
          onClick={() => onAddToast('success', 'Company profile saved')}
          className="mt-4 px-4 py-2 text-sm font-semibold rounded bg-[#1A3A5C] text-white hover:opacity-90 transition-opacity"
        >
          Save Changes
        </button>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
        <h3 className="text-sm font-bold text-[#1A202C] mb-4">Service Territory</h3>
        <div className="grid grid-cols-4 gap-2">
          {TERRITORIES.map(territory => (
            <label key={territory} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTerritories.includes(territory)}
                onChange={e => setSelectedTerritories(prev =>
                  e.target.checked ? [...prev, territory] : prev.filter(t => t !== territory)
                )}
                className="w-4 h-4 rounded border-gray-300 text-[#1A3A5C] focus:ring-[#1A3A5C]"
              />
              <span className="text-sm text-[#1A202C]">{territory}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
        <h3 className="text-sm font-bold text-[#1A202C] mb-4">Business Hours</h3>
        <div className="grid grid-cols-3 gap-4">
          {['Monday–Friday', 'Saturday', 'Sunday'].map((day, i) => (
            <div key={day}>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">{day}</label>
              <input
                defaultValue={i === 0 ? '7:00am – 6:00pm' : i === 1 ? '8:00am – 2:00pm' : 'Closed'}
                className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdeConfigTab() {
  const sierraRules = [
    { label: 'Auto-create CRM lead from web form', on: true, locked: false, lockedOff: false },
    { label: 'Auto-lookup property data on new lead', on: true, locked: false, lockedOff: false },
    { label: 'Auto-identify hail events from NOAA data', on: true, locked: false, lockedOff: false },
    { label: 'Auto-draft inspection appointment', on: true, locked: false, lockedOff: false },
    { label: 'Auto-sequence follow-up touchpoints', on: true, locked: false, lockedOff: false },
    { label: 'Auto-send proposal without approval', on: false, locked: false, lockedOff: true },
    { label: 'Auto-sign contract without approval', on: false, locked: false, lockedOff: true },
  ];
  const novaRules = [
    { label: 'Auto-generate invoice on job completion', on: true, locked: false, lockedOff: false },
    { label: 'Auto-match delivery receipts to POs', on: true, locked: false, lockedOff: false },
    { label: 'Auto-file supplement documentation', on: true, locked: false, lockedOff: false },
    { label: 'Auto-send AR aging reminders', on: true, locked: false, lockedOff: false },
    { label: 'Auto-submit permit applications', on: false, locked: false, lockedOff: false },
    { label: 'Auto-send invoice without approval', on: false, locked: false, lockedOff: true },
    { label: 'Auto-release payment without approval', on: false, locked: false, lockedOff: true },
  ];
  const apexRules = [
    { label: 'Auto-generate daily crew briefs', on: true, locked: false, lockedOff: false },
    { label: 'Auto-send weather alerts for active jobs', on: true, locked: false, lockedOff: false },
    { label: 'Auto-assign crew based on availability', on: true, locked: false, lockedOff: false },
    { label: 'Auto-create purchase orders', on: true, locked: false, lockedOff: false },
    { label: 'Auto-reschedule for weather delays', on: false, locked: false, lockedOff: false },
    { label: 'Auto-release PO without approval', on: false, locked: false, lockedOff: true },
    { label: 'Auto-deploy crew without confirmation', on: false, locked: false, lockedOff: true },
  ];

  const [sRules, setSRules] = useState(sierraRules);
  const [nRules, setNRules] = useState(novaRules);
  const [aRules, setARules] = useState(apexRules);

  const RuleSection = ({
    title,
    color,
    rules,
    setRules,
  }: {
    title: string;
    color: string;
    rules: typeof sierraRules;
    setRules: React.Dispatch<React.SetStateAction<typeof sierraRules>>;
  }) => (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
      <h3 className="text-sm font-bold mb-4" style={{ color }}>{title} Automation Rules</h3>
      <div className="space-y-3">
        {rules.map((rule, i) => (
          <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${rule.lockedOff ? 'bg-red-50 border border-red-100' : 'bg-[#F8F9FB]'}`}>
            <div className="flex-1 mr-4">
              <p className="text-sm text-[#1A202C]">{rule.label}</p>
              {rule.lockedOff && (
                <p className="text-xs text-[#B83232] mt-0.5 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Locked OFF — Human approval required
                </p>
              )}
            </div>
            <ToggleSwitch
              on={rule.on}
              lockedOff={rule.lockedOff}
              locked={rule.locked}
              onChange={v => setRules(prev => prev.map((r, j) => j === i ? { ...r, on: v } : r))}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <RuleSection title="SIERRA" color="#1A3A5C" rules={sRules} setRules={setSRules} />
      <RuleSection title="NOVA" color="#2E7D9F" rules={nRules} setRules={setNRules} />
      <RuleSection title="APEX" color="#2D7A4F" rules={aRules} setRules={setARules} />
    </div>
  );
}

function IntegrationsTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [connectModal, setConnectModal] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [testing, setTesting] = useState(false);
  const [testPassed, setTestPassed] = useState(false);

  const handleTest = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      setTestPassed(true);
      onAddToast('success', `Connection test successful`);
    }, 1200);
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {INTEGRATIONS.map((intg, i) => (
          <div key={i} className="bg-white rounded-lg border border-[#E2E8F0] p-4">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-sm font-bold text-[#1A202C]">{intg.name}</h4>
              {intg.status === 'connected' ? (
                <CheckCircle2 className="w-4 h-4 text-[#2D7A4F] flex-shrink-0" />
              ) : intg.status === 'pending' ? (
                <AlertCircle className="w-4 h-4 text-[#C68B1A] flex-shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
              )}
            </div>
            <p className="text-xs text-[#64748B] mb-3">{intg.desc}</p>
            <div className="flex items-center justify-between">
              <Badge variant={intg.status === 'connected' ? 'green' : intg.status === 'pending' ? 'amber' : 'gray'}>
                {intg.status === 'connected' ? 'Connected ✓' : intg.status === 'pending' ? 'Pending Config' : 'Not Connected'}
              </Badge>
              <button
                onClick={() => {
                  if (intg.status === 'connected') onAddToast('info', `Opening ${intg.name} settings`);
                  else { setConnectModal(intg.name); setTestPassed(false); setApiKey(''); }
                }}
                className="text-xs font-semibold text-[#1A3A5C] hover:underline"
              >
                {intg.status === 'connected' ? 'CONFIGURE' : 'CONNECT'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!connectModal} onClose={() => setConnectModal(null)} title={`Connect ${connectModal}`}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1A202C] mb-1">API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="Enter your API key..."
              className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1A202C] mb-1">Webhook URL (optional)</label>
            <input
              type="text"
              placeholder="https://..."
              className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
            />
          </div>
          {testPassed && (
            <div className="flex items-center gap-2 text-sm text-[#2D7A4F] bg-green-50 border border-green-200 rounded p-3">
              <CheckCircle2 className="w-4 h-4" /> Connection test successful
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={handleTest} disabled={testing} className="flex-1 border border-[#1A3A5C] text-[#1A3A5C] font-semibold py-2 rounded text-sm hover:bg-[#F8F9FB] transition-colors">
              {testing ? 'Testing...' : 'TEST CONNECTION'}
            </button>
            <button onClick={() => { onAddToast('success', `${connectModal} connected successfully`); setConnectModal(null); }} className="flex-1 bg-[#1A3A5C] text-white font-semibold py-2 rounded text-sm hover:opacity-90 transition-opacity">
              SAVE & CONNECT
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function UsersTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const users = [
    { name: 'Brian Tanner', email: 'brian@enduranceroofing.net', role: 'Owner / Admin', status: 'Active', last: 'Today' },
    { name: 'Megan Tanner', email: 'megan@enduranceroofing.net', role: 'Office Manager', status: 'Active', last: 'Today' },
    { name: 'Marco Sandoval', email: 'marco@enduranceroofing.net', role: 'Crew Lead', status: 'Active', last: '2 hrs ago' },
    { name: 'Luis Ramirez', email: 'luis@enduranceroofing.net', role: 'Crew Lead', status: 'Active', last: '3 hrs ago' },
    { name: 'James Whitfield', email: 'james@enduranceroofing.net', role: 'Crew Lead', status: 'Active', last: 'Yesterday' },
    { name: 'David Park', email: 'david@neuralogic.ai', role: 'Neuralogic Support', status: 'Active', last: '1 hr ago' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => onAddToast('info', 'Opening user invite form')} className="px-4 py-2 text-sm font-semibold rounded bg-[#1A3A5C] text-white hover:opacity-90 transition-opacity flex items-center gap-2">
          + Add User
        </button>
      </div>
      <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
            <tr>
              {['Name', 'Email', 'Role', 'Status', 'Last Active', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {users.map((u, i) => (
              <tr key={i} className="hover:bg-[#F8F9FB] transition-colors">
                <td className="px-4 py-3 font-semibold text-[#1A202C]">{u.name}</td>
                <td className="px-4 py-3 text-[#64748B]">{u.email}</td>
                <td className="px-4 py-3"><Badge variant={u.role === 'Owner / Admin' ? 'navy' : 'blue'}>{u.role}</Badge></td>
                <td className="px-4 py-3"><Badge variant="green">{u.status}</Badge></td>
                <td className="px-4 py-3 text-[#64748B] text-xs">{u.last}</td>
                <td className="px-4 py-3">
                  <button onClick={() => onAddToast('info', `Editing ${u.name}`)} className="text-xs px-2 py-1 rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors">
                    EDIT
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AuditLogTab() {
  const [search, setSearch] = useState('');
  const events = [
    { time: 'Apr 1, 10:42am', user: 'SIERRA', action: 'Lead Created', detail: 'Marcus Patel — L001 — Firestone CO' },
    { time: 'Apr 1, 10:18am', user: 'NOVA', action: 'Invoice Drafted', detail: 'INV-1047 — Williams Residence — $11,600' },
    { time: 'Apr 1, 9:55am', user: 'APEX', action: 'PO Drafted', detail: 'PO-2051 — SRS Distribution — $28,440' },
    { time: 'Apr 1, 8:02am', user: 'APEX', action: 'Daily Briefs Sent', detail: 'Crew A, B, C — 3 briefs at 6:00am' },
    { time: 'Mar 31, 4:47pm', user: 'NOVA', action: 'Claim Update Received', detail: 'Hendricks — Allstate counter-offer logged' },
    { time: 'Mar 31, 3:10pm', user: 'SIERRA', action: 'Sequence Paused', detail: 'Kowalski Residence — callback requested' },
    { time: 'Mar 31, 1:22pm', user: 'APEX', action: 'Permit Approved', detail: 'AC-2024-1187 — Thornton Commercial Plaza' },
    { time: 'Mar 30, 11:05am', user: 'Brian Tanner', action: 'Login', detail: 'Successful — Chrome — Brighton CO' },
    { time: 'Mar 30, 9:30am', user: 'NOVA', action: 'Invoice Sent', detail: 'INV-1041 — Parker HOA — $32,000' },
    { time: 'Mar 29, 2:15pm', user: 'Brian Tanner', action: 'ADE Rule Changed', detail: 'SIERRA: Auto-sequence follow-up — ON' },
  ];

  const filtered = events.filter(e =>
    e.action.toLowerCase().includes(search.toLowerCase()) ||
    e.detail.toLowerCase().includes(search.toLowerCase()) ||
    e.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search audit log..."
          className="flex-1 border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
        />
        <button className="px-4 py-2 text-sm font-semibold rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50 transition-colors">
          Export CSV
        </button>
      </div>
      <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
            <tr>
              {['Timestamp', 'Actor', 'Action', 'Detail'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((e, i) => (
              <tr key={i} className="hover:bg-[#F8F9FB] transition-colors">
                <td className="px-4 py-3 text-xs font-mono text-[#64748B]">{e.time}</td>
                <td className="px-4 py-3">
                  <Badge variant={e.user === 'SIERRA' ? 'navy' : e.user === 'NOVA' ? 'blue' : e.user === 'APEX' ? 'green' : 'gray'}>
                    {e.user}
                  </Badge>
                </td>
                <td className="px-4 py-3 font-medium text-[#1A202C]">{e.action}</td>
                <td className="px-4 py-3 text-[#64748B] text-xs">{e.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SecurityTab() {
  const checks = [
    { label: 'Data Encryption at Rest', status: 'AES-256', ok: true },
    { label: 'Data in Transit', status: 'TLS 1.3', ok: true },
    { label: 'Automated Backups', status: 'Daily — Last: Apr 1, 2:00am', ok: true },
    { label: 'Two-Factor Authentication', status: 'Enabled (Admin)', ok: true },
    { label: 'API Key Rotation', status: 'Last rotated: Mar 15, 2026', ok: true },
    { label: 'Session Timeout', status: '4 hours inactivity', ok: true },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
        <h3 className="text-sm font-bold text-[#1A202C] mb-4">Security Status</h3>
        <div className="space-y-3">
          {checks.map((c, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded border border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#2D7A4F]" />
                <span className="text-sm font-medium text-[#1A202C]">{c.label}</span>
              </div>
              <span className="text-xs text-[#64748B] font-medium">{c.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
        <h3 className="text-sm font-bold text-[#1A202C] mb-4">API Key Management</h3>
        <div className="space-y-2">
          {['Production API Key', 'Webhook Signing Secret', 'Integration Token'].map((key, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded border border-[#E2E8F0]">
              <div>
                <p className="text-sm font-medium text-[#1A202C]">{key}</p>
                <p className="text-xs font-mono text-[#64748B]">•••••••••••••••••••••••••••••••••</p>
              </div>
              <button className="text-xs px-3 py-1.5 rounded border border-[#E2E8F0] text-[#B83232] hover:bg-red-50 transition-colors font-semibold">
                ROTATE
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Settings({ onAddToast }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');

  return (
    <div className="p-6 space-y-6 fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#1A3A5C] flex items-center justify-center">
          <SettingsIcon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-[#1A202C]">Settings & Integrations</h1>
          <p className="text-sm text-[#64748B]">Manage platform configuration, ADE rules, and third-party connections</p>
        </div>
      </div>

      <div className="border-b border-[#E2E8F0]">
        <div className="flex gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#1A3A5C] text-[#1A3A5C]' : 'border-transparent text-[#64748B] hover:text-[#1A202C]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'general' && <GeneralTab onAddToast={onAddToast} />}
      {activeTab === 'ade' && <AdeConfigTab />}
      {activeTab === 'integrations' && <IntegrationsTab onAddToast={onAddToast} />}
      {activeTab === 'users' && <UsersTab onAddToast={onAddToast} />}
      {activeTab === 'audit' && <AuditLogTab />}
      {activeTab === 'security' && <SecurityTab />}
    </div>
  );
}
