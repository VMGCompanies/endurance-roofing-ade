import React, { useState, useEffect } from 'react';
import { Bot, ChevronUp, ChevronDown, Eye, Send, FileText, Save } from 'lucide-react';
import { Badge } from '../components/ui/Badge.tsx';
import { Drawer } from '../components/ui/Drawer.tsx';
import { ApproveButton, RejectButton } from '../components/ui/ActionButtons.tsx';
import { LEADS } from '../data/mockData.ts';
import type { Lead, AdeStatus } from '../types/index.ts';

interface SierraProps {
  status: AdeStatus;
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

type SierraTab = 'leads' | 'estimate' | 'followup' | 'contracts';

const tabs: { id: SierraTab; label: string }[] = [
  { id: 'leads', label: 'Active Lead Queue' },
  { id: 'estimate', label: 'Estimate Builder' },
  { id: 'followup', label: 'Follow-Up Automation' },
  { id: 'contracts', label: 'Signed Contracts' },
];

function ScoreBadge({ score }: { score: Lead['score'] }) {
  if (score === 'high') return <Badge variant="green">HIGH</Badge>;
  if (score === 'medium') return <Badge variant="amber">MEDIUM</Badge>;
  return <Badge variant="gray">LOW</Badge>;
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    'New Inquiry': 'bg-blue-50 text-blue-700',
    'Inspection Scheduled': 'bg-purple-50 text-purple-700',
    'Estimate Pending': 'bg-amber-50 text-amber-700',
    'Proposal Sent': 'bg-indigo-50 text-indigo-700',
    'Contract Signed': 'bg-green-50 text-green-700',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${map[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
}

function LeadDetailDrawer({ lead, open, onClose, onAddToast }: {
  lead: Lead | null;
  open: boolean;
  onClose: () => void;
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}) {
  if (!lead) return null;
  return (
    <Drawer open={open} onClose={onClose} title={`Lead: ${lead.name}`}>
      <div className="space-y-5">
        {/* Aerial view placeholder */}
        <div className="w-full h-40 rounded-lg bg-gray-100 border border-[#E2E8F0] flex items-center justify-center">
          <div className="text-center">
            <div className="text-[#64748B] text-sm font-medium">Aerial View</div>
            <div className="text-[#64748B] text-xs mt-1">Google Maps Integration</div>
          </div>
        </div>

        {/* Property Details */}
        <div>
          <h4 className="text-xs font-bold text-[#64748B] uppercase tracking-wide mb-3">Property Details</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Address', lead.address],
              ['Sq Footage', '2,180 sq ft'],
              ['Stories', '2-story'],
              ['Year Built', '2004'],
              ['Roof Age', '20 years'],
              ['Pitch', '6/12'],
            ].map(([label, value]) => (
              <div key={label} className="bg-[#F8F9FB] rounded p-2.5">
                <p className="text-[10px] text-[#64748B] font-semibold uppercase">{label}</p>
                <p className="text-sm text-[#1A202C] font-medium mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hail Event */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-wide mb-1">Hail Event Detected</p>
          <p className="text-sm text-amber-900 font-semibold">June 14, 2024 — 1.5" hail, Adams County</p>
          <p className="text-xs text-amber-700 mt-1">HIGH DAMAGE PROBABILITY</p>
        </div>

        {/* Insurance */}
        {lead.insurance && (
          <div>
            <h4 className="text-xs font-bold text-[#64748B] uppercase tracking-wide mb-3">Insurance</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Carrier', lead.insurance],
                ['Policy #', 'TRV-2024-44821'],
                ['Adjuster', 'Pending Assignment'],
                ['Claim #', 'Not Yet Filed'],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#F8F9FB] rounded p-2.5">
                  <p className="text-[10px] text-[#64748B] font-semibold uppercase">{label}</p>
                  <p className="text-sm text-[#1A202C] font-medium mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SIERRA AI Assessment */}
        <div className="bg-[#1A3A5C] rounded-lg p-4">
          <p className="text-xs font-bold text-white/70 uppercase tracking-wide mb-2">SIERRA AI Assessment</p>
          <p className="text-sm text-white font-semibold">Damage Probability: 94%</p>
          <p className="text-sm text-white/90 mt-1">Recommend Priority Inspection. Comparable comps: $12,800–$16,400 for full residential reroof in this zip code.</p>
        </div>

        {/* SIERRA Action Queue */}
        <div>
          <h4 className="text-xs font-bold text-[#64748B] uppercase tracking-wide mb-3">SIERRA Action Queue</h4>
          <div className="space-y-2">
            {[
              'Send initial inquiry response via SMS',
              'Schedule inspection: Wed Apr 9, 10:00am',
              'Pre-load Travelers claim portal with property data',
            ].map((action, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded-lg border border-[#E2E8F0]">
                <p className="text-xs text-[#1A202C] flex-1 mr-3">{action}</p>
                <div className="flex gap-1.5">
                  <ApproveButton onApprove={() => onAddToast('success', `Action approved — SIERRA processing`)} />
                  <RejectButton onReject={(reason) => onAddToast('warning', `SIERRA: Rejected — ${reason}`)} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-wrap pt-2 border-t border-[#E2E8F0]">
          <button onClick={() => onAddToast('info', 'Inspection scheduled')} className="px-3 py-2 text-xs font-semibold rounded bg-[#2E7D9F] text-white hover:opacity-90 transition-opacity">
            Schedule Inspection
          </button>
          <button onClick={() => onAddToast('info', 'Estimate generation started')} className="px-3 py-2 text-xs font-semibold rounded bg-[#1A3A5C] text-white hover:opacity-90 transition-opacity">
            Generate Estimate
          </button>
          <button onClick={() => onAddToast('success', 'Lead marked as Won')} className="px-3 py-2 text-xs font-semibold rounded bg-[#2D7A4F] text-white hover:opacity-90 transition-opacity">
            Mark Won
          </button>
          <button onClick={() => onAddToast('warning', 'Lead marked as Lost')} className="px-3 py-2 text-xs font-semibold rounded bg-[#B83232] text-white hover:opacity-90 transition-opacity">
            Mark Lost
          </button>
        </div>
      </div>
    </Drawer>
  );
}

function EstimateBuilder({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const [insuranceMode, setInsuranceMode] = useState(false);
  const [items] = useState([
    { desc: 'Materials: GAF Timberline HDZ (2,240 sq ft)', amount: 7840 },
    { desc: 'Labor (2.5 days field crew)', amount: 3200 },
    { desc: 'Disposal (1 layer tear-off)', amount: 480 },
    { desc: 'Permit (Adams County)', amount: 285 },
    { desc: 'Overhead & Margin', amount: 2195 },
  ]);

  const total = items.reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-5">
      <div className="bg-[#F8F9FB] rounded-lg border border-[#E2E8F0] p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-[#1A202C]">Estimate — Patel Residence, Firestone CO</h3>
          <Badge variant="amber">DRAFT</Badge>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0]">
              <th className="text-left text-xs font-semibold text-[#64748B] pb-2">Description</th>
              <th className="text-right text-xs font-semibold text-[#64748B] pb-2">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {items.map((item, i) => (
              <tr key={i}>
                <td className="py-2.5 text-[#1A202C]">{item.desc}</td>
                <td className="py-2.5 text-right text-[#1A202C] font-mono">${item.amount.toLocaleString()}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className="pt-3 text-[#1A3A5C] text-base">TOTAL</td>
              <td className="pt-3 text-right text-[#1A3A5C] text-base font-mono">${total.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <div
            onClick={() => setInsuranceMode(!insuranceMode)}
            className={`relative w-10 h-5 rounded-full transition-colors ${insuranceMode ? 'bg-[#1A3A5C]' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${insuranceMode ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
          <span className="text-sm font-medium text-[#1A202C]">Insurance Claim Mode</span>
        </label>
      </div>

      {insuranceMode && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-3">
          <h4 className="text-sm font-bold text-amber-900">Insurance Breakdown</h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['RCV (Replacement Cost Value)', '$14,000'],
              ['ACV (Actual Cash Value)', '$10,200'],
              ['Depreciation', '$3,800'],
              ['Deductible', '$2,500'],
              ['O&P (Overhead & Profit)', '$1,820'],
              ['Net Insurance Estimate', '$11,500'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-amber-700 font-medium">{label}</p>
                <p className="text-sm text-amber-900 font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 flex-wrap">
        <button onClick={() => onAddToast('info', 'PDF finalized')} className="px-4 py-2 text-xs font-semibold rounded bg-[#1A3A5C] text-white hover:opacity-90 transition-opacity flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5" /> Finalize PDF
        </button>
        <button onClick={() => onAddToast('info', 'Preview opened')} className="px-4 py-2 text-xs font-semibold rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50 transition-colors flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5" /> Preview
        </button>
        <button onClick={() => onAddToast('success', 'Draft saved')} className="px-4 py-2 text-xs font-semibold rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50 transition-colors flex items-center gap-1.5">
          <Save className="w-3.5 h-3.5" /> Save Draft
        </button>
        <button onClick={() => onAddToast('info', 'Pending approval to send')} className="px-4 py-2 text-xs font-semibold rounded bg-[#2E7D9F] text-white hover:opacity-90 transition-opacity flex items-center gap-1.5">
          <Send className="w-3.5 h-3.5" /> Send — Pending Approval ▶
        </button>
      </div>
    </div>
  );
}

function FollowUpAutomation() {
  const data = [
    { lead: 'Marcus Patel', stage: 'Inspection Scheduled', lastContact: 'Today, 10:42am', nextTouch: 'Apr 9, 9:00am', channel: 'SMS + Email', sierraStatus: 'Active' },
    { lead: 'Sandra Nguyen', stage: 'New Inquiry', lastContact: 'Today, 8:15am', nextTouch: 'Today, 5:00pm', channel: 'SMS', sierraStatus: 'Active' },
    { lead: 'Robert Daniels', stage: 'Estimate Pending', lastContact: 'Yesterday', nextTouch: 'Apr 8, 10:00am', channel: 'Email', sierraStatus: 'Active' },
    { lead: 'Dave Morrison', stage: 'New Inquiry', lastContact: '3 days ago', nextTouch: 'Apr 9, 2:00pm', channel: 'Phone', sierraStatus: 'Paused' },
    { lead: 'Amy Chen', stage: 'Estimate Pending', lastContact: '2 days ago', nextTouch: 'Apr 10, 10:00am', channel: 'Email', sierraStatus: 'Active' },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-[#F8F9FB] border border-[#E2E8F0] rounded-lg p-4">
        <h4 className="text-sm font-bold text-[#1A3A5C] mb-1">SIERRA Automated Follow-Up Logic</h4>
        <p className="text-xs text-[#64748B]">
          SIERRA automatically sequences follow-up touchpoints based on lead stage, response behavior, and insurance complexity. All messages require human approval before first contact.
        </p>
      </div>
      <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
            <tr>
              {['Lead Name', 'Stage', 'Last Contact', 'Next Touch', 'Channel', 'SIERRA Status', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-[#F8F9FB] transition-colors">
                <td className="px-4 py-3 font-medium text-[#1A202C]">{row.lead}</td>
                <td className="px-4 py-3 text-[#64748B]">{row.stage}</td>
                <td className="px-4 py-3 text-[#64748B]">{row.lastContact}</td>
                <td className="px-4 py-3 text-[#1A202C] font-medium">{row.nextTouch}</td>
                <td className="px-4 py-3"><Badge variant="blue">{row.channel}</Badge></td>
                <td className="px-4 py-3">
                  <Badge variant={row.sierraStatus === 'Active' ? 'green' : 'amber'}>{row.sierraStatus}</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="text-xs px-2 py-1 rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50 transition-colors">
                      PAUSE
                    </button>
                    <button className="text-xs px-2 py-1 rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors">
                      VIEW
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SignedContracts() {
  const contracts = [
    { job: 'J1046', customer: 'Jennifer Kowalski', service: 'Shingle Reroof + Gutters', value: 9800, signed: 'Apr 1, 2026', handoff: 'Sent to NOVA ✓', handoffStatus: 'complete' },
    { job: 'J1050', customer: 'Parker HOA Block', service: 'GAF Timberline AS II (19 units)', value: 188000, signed: 'Mar 28, 2026', handoff: 'Sent to NOVA ✓', handoffStatus: 'complete' },
    { job: 'J1047', customer: 'Denver Metro Church', service: 'Standing Seam Metal Reroof', value: 54200, signed: 'Mar 25, 2026', handoff: 'Sent to NOVA ✓', handoffStatus: 'complete' },
  ];

  return (
    <div className="space-y-3">
      {contracts.map((c, i) => (
        <div key={i} className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
              <span className="text-green-700 text-xs font-bold">{c.job}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A202C]">{c.customer}</p>
              <p className="text-xs text-[#64748B]">{c.service}</p>
              <p className="text-xs text-[#64748B]">Signed: {c.signed}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-base font-bold text-[#1A3A5C]">${c.value.toLocaleString()}</p>
            <Badge variant="green">{c.handoff}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Sierra({ status, onAddToast }: SierraProps) {
  const [activeTab, setActiveTab] = useState<SierraTab>('leads');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortField, setSortField] = useState<string>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <ChevronUp className="w-3 h-3 text-gray-300" />;
    return sortDir === 'asc' ? <ChevronUp className="w-3 h-3 text-[#1A3A5C]" /> : <ChevronDown className="w-3 h-3 text-[#1A3A5C]" />;
  };

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* ADE Profile Card */}
      <div className="bg-[#1A3A5C] rounded-xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">SIERRA</h2>
              <p className="text-white/80 text-sm mt-0.5">Sales Support ADE — Lead intake, qualification, estimation & follow-up</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${status === 'active' ? 'bg-green-500/20 text-green-300' : status === 'paused' ? 'bg-amber-500/20 text-amber-300' : 'bg-gray-500/20 text-gray-300'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status === 'active' ? 'bg-green-400 pulse-dot' : status === 'paused' ? 'bg-amber-400' : 'bg-gray-400'}`} />
                  {status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[['47', 'Leads Processed'], ['22', 'Estimates Sent'], ['3', 'Interventions']].map(([val, label]) => (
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
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#1A3A5C] text-[#1A3A5C]' : 'border-transparent text-[#64748B] hover:text-[#1A202C]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-gray-100 rounded" />)}
        </div>
      ) : (
        <>
          {activeTab === 'leads' && (
            <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
                  <tr>
                    {[
                      { label: 'Lead Name', field: 'name' },
                      { label: 'Address', field: 'address' },
                      { label: 'Service Type', field: 'service' },
                      { label: 'Source', field: 'source' },
                      { label: 'Insurance', field: 'insurance' },
                      { label: 'Score', field: 'score' },
                      { label: 'Status', field: 'status' },
                      { label: 'ADE Action', field: '' },
                      { label: 'Human Action', field: '' },
                    ].map(col => (
                      <th
                        key={col.label}
                        className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide cursor-pointer select-none"
                        onClick={() => col.field && handleSort(col.field)}
                      >
                        <div className="flex items-center gap-1">
                          {col.label}
                          {col.field && <SortIcon field={col.field} />}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {LEADS.map(lead => (
                    <tr key={lead.id} className="hover:bg-[#F8F9FB] transition-colors">
                      <td className="px-4 py-3 font-semibold text-[#1A202C]">{lead.name}</td>
                      <td className="px-4 py-3 text-[#64748B] text-xs">{lead.address}</td>
                      <td className="px-4 py-3 text-[#64748B] text-xs">{lead.service}</td>
                      <td className="px-4 py-3"><Badge variant="blue">{lead.source}</Badge></td>
                      <td className="px-4 py-3 text-sm text-[#64748B]">{lead.insurance || '—'}</td>
                      <td className="px-4 py-3"><ScoreBadge score={lead.score} /></td>
                      <td className="px-4 py-3"><StatusPill status={lead.status} /></td>
                      <td className="px-4 py-3">
                        <span className="text-xs text-[#2E7D9F] font-medium">AI processing</span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => { setSelectedLead(lead); setDrawerOpen(true); }}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors"
                        >
                          <Eye className="w-3 h-3" /> VIEW DETAILS
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'estimate' && <EstimateBuilder onAddToast={onAddToast} />}
          {activeTab === 'followup' && <FollowUpAutomation />}
          {activeTab === 'contracts' && <SignedContracts />}
        </>
      )}

      <LeadDetailDrawer
        lead={selectedLead}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onAddToast={onAddToast}
      />
    </div>
  );
}
