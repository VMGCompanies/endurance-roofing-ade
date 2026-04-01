import React, { useState, useEffect } from 'react';
import { ClipboardList, Eye, ChevronUp, ChevronDown } from 'lucide-react';
import { Badge } from '../components/ui/Badge.tsx';
import { Drawer } from '../components/ui/Drawer.tsx';
import { ApproveButton, RejectButton } from '../components/ui/ActionButtons.tsx';
import { JOBS } from '../data/mockData.ts';
import type { Job, AdeStatus } from '../types/index.ts';

interface NovaProps {
  status: AdeStatus;
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

type NovaTab = 'jobs' | 'invoicing' | 'claims' | 'permits' | 'vendors';

const tabs: { id: NovaTab; label: string }[] = [
  { id: 'jobs', label: 'Job Files' },
  { id: 'invoicing', label: 'Invoicing & AR' },
  { id: 'claims', label: 'Insurance Claims' },
  { id: 'permits', label: 'Permits & Compliance' },
  { id: 'vendors', label: 'Vendor & POs' },
];

function jobStatusColor(status: string): string {
  const map: Record<string, string> = {
    'in-production': 'border-l-[#2E7D9F]',
    'invoiced': 'border-l-[#2D7A4F]',
    'insurance-claim': 'border-l-[#C68B1A]',
    'upcoming': 'border-l-[#1A3A5C]',
    'estimate-pending': 'border-l-purple-500',
    'overdue': 'border-l-[#B83232]',
  };
  return map[status] || 'border-l-gray-300';
}

function jobStatusBadge(status: string) {
  const map: Record<string, { variant: 'green' | 'blue' | 'amber' | 'navy' | 'gray' | 'red'; label: string }> = {
    'in-production': { variant: 'blue', label: 'In Production' },
    'invoiced': { variant: 'green', label: 'Invoiced' },
    'insurance-claim': { variant: 'amber', label: 'Insurance Claim' },
    'upcoming': { variant: 'navy', label: 'Upcoming' },
    'estimate-pending': { variant: 'gray', label: 'Estimate Pending' },
  };
  const cfg = map[status] || { variant: 'gray' as const, label: status };
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}

function JobCard({ job, onView }: { job: Job; onView: (job: Job) => void }) {
  return (
    <div className={`bg-white rounded-lg border border-[#E2E8F0] border-l-4 ${jobStatusColor(job.status)} p-4`}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <span className="text-xs font-mono text-[#64748B]">{job.id}</span>
          <h4 className="text-sm font-bold text-[#1A202C]">{job.customer}</h4>
          <p className="text-xs text-[#64748B] mt-0.5">{job.type}</p>
        </div>
        {jobStatusBadge(job.status)}
      </div>
      <p className="text-xs text-[#64748B] mb-3">{job.address}</p>
      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-[#1A3A5C]">${job.value.toLocaleString()}</span>
        <button
          onClick={() => onView(job)}
          className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors"
        >
          <Eye className="w-3 h-3" /> VIEW
        </button>
      </div>
    </div>
  );
}

function JobFileDrawer({ job, open, onClose, onAddToast }: {
  job: Job | null;
  open: boolean;
  onClose: () => void;
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}) {
  const [subTab, setSubTab] = useState<'overview' | 'insurance' | 'financials' | 'documents' | 'nova'>('overview');

  if (!job) return null;

  return (
    <Drawer open={open} onClose={onClose} title={`Job File: ${job.id} — ${job.customer}`} width="w-[700px]">
      <div className="space-y-5">
        <div className="flex gap-1 border-b border-[#E2E8F0] pb-0">
          {(['overview', 'insurance', 'financials', 'documents', 'nova'] as const).map(t => (
            <button
              key={t}
              onClick={() => setSubTab(t)}
              className={`px-4 py-2 text-xs font-semibold capitalize border-b-2 transition-colors ${subTab === t ? 'border-[#1A3A5C] text-[#1A3A5C]' : 'border-transparent text-[#64748B]'}`}
            >
              {t === 'nova' ? 'NOVA Queue' : t}
            </button>
          ))}
        </div>

        {subTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Job ID', job.id],
                ['Customer', job.customer],
                ['Address', job.address],
                ['Type', job.type],
                ['Status', job.status],
                ['Value', `$${job.value.toLocaleString()}`],
                ['Crew', job.crew || '—'],
                ['Lead', job.lead || '—'],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#F8F9FB] rounded p-2.5">
                  <p className="text-[10px] text-[#64748B] font-semibold uppercase">{label}</p>
                  <p className="text-sm text-[#1A202C] font-medium mt-0.5">{value}</p>
                </div>
              ))}
            </div>
            {job.dayOf && job.totalDays && (
              <div>
                <p className="text-xs font-semibold text-[#64748B] mb-1">Production Progress</p>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-[#2E7D9F] h-2 rounded-full transition-all"
                    style={{ width: `${(job.dayOf / job.totalDays) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-[#64748B] mt-1">Day {job.dayOf} of {job.totalDays}</p>
              </div>
            )}
          </div>
        )}

        {subTab === 'insurance' && (
          <div className="space-y-4">
            {job.insurance ? (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm font-bold text-amber-900">Insurance Claim Active</p>
                  <p className="text-sm text-amber-800 mt-1">Carrier: {job.insurance}</p>
                  {job.claimNum && <p className="text-sm text-amber-800">Claim #: {job.claimNum}</p>}
                </div>
                <div className="space-y-2">
                  {[
                    { item: 'RCV', value: '$22,500', status: 'Confirmed' },
                    { item: 'ACV', value: '$16,800', status: 'Confirmed' },
                    { item: 'Depreciation', value: '$5,700', status: 'Withheld' },
                    { item: 'Deductible', value: '$2,000', status: 'Homeowner Owes' },
                    { item: 'Supplement Items', value: '$3,200', status: 'Pending' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded border border-[#E2E8F0]">
                      <span className="text-sm font-medium text-[#1A202C]">{row.item}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#1A3A5C]">{row.value}</span>
                        <Badge variant={row.status === 'Confirmed' ? 'green' : row.status === 'Pending' ? 'amber' : 'gray'}>{row.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-[#64748B]">No insurance claim on this job.</p>
            )}
          </div>
        )}

        {subTab === 'financials' && (
          <div className="space-y-3">
            {[
              { label: 'Contract Value', amount: job.value },
              { label: 'Materials Cost', amount: Math.round(job.value * 0.42) },
              { label: 'Labor Cost', amount: Math.round(job.value * 0.28) },
              { label: 'Gross Margin', amount: Math.round(job.value * 0.30) },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded border border-[#E2E8F0]">
                <span className="text-sm font-medium text-[#1A202C]">{row.label}</span>
                <span className="text-sm font-bold text-[#1A3A5C]">${row.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}

        {subTab === 'documents' && (
          <div className="space-y-2">
            {['Contract (Signed)', 'Insurance Scope of Work', 'Permit Application', 'Material Order', 'Certificate of Completion'].map((doc, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded border border-[#E2E8F0]">
                <span className="text-sm text-[#1A202C]">{doc}</span>
                <button className="text-xs px-3 py-1 rounded border border-[#E2E8F0] text-[#2E7D9F] hover:bg-white transition-colors">VIEW</button>
              </div>
            ))}
          </div>
        )}

        {subTab === 'nova' && (
          <div className="space-y-3">
            <p className="text-xs font-bold text-[#64748B] uppercase">NOVA Action Queue</p>
            {[
              'Generate and send final invoice to homeowner',
              'Request certificate of completion signature',
              'File completion notice with Adams County',
            ].map((action, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#F8F9FB] rounded-lg border border-[#E2E8F0]">
                <p className="text-xs text-[#1A202C] flex-1 mr-3">{action}</p>
                <div className="flex gap-1.5">
                  <ApproveButton onApprove={() => onAddToast('success', 'Action approved — NOVA processing')} />
                  <RejectButton onReject={(reason) => onAddToast('warning', `NOVA: Rejected — ${reason}`)} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}

function InvoicingTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const invoices = [
    { id: 'INV-1047', customer: 'Williams Residence', amount: 11600, issued: 'Apr 1', due: 'Apr 15', age: 0, status: 'Pending Send' },
    { id: 'INV-1039', customer: 'Carter Residence', amount: 8400, issued: 'Mar 22', due: 'Apr 5', age: 10, status: 'Sent' },
    { id: 'INV-1031', customer: 'Alvarez Commercial', amount: 34200, issued: 'Mar 1', due: 'Mar 31', age: 31, status: 'Overdue' },
    { id: 'INV-1018', customer: 'Thompson Residence', amount: 9200, issued: 'Feb 10', due: 'Feb 28', age: 51, status: 'Collections' },
  ];

  const rowColor = (age: number) => {
    if (age === 0) return 'bg-green-50/30';
    if (age <= 30) return '';
    if (age <= 60) return 'bg-amber-50/40';
    return 'bg-red-50/40';
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
            <tr>
              {['Invoice #', 'Customer', 'Amount', 'Issued', 'Due', 'Days Open', 'Status', 'NOVA Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {invoices.map((inv, i) => (
              <tr key={i} className={`${rowColor(inv.age)} hover:opacity-90 transition-opacity`}>
                <td className="px-4 py-3 font-mono text-xs text-[#1A202C]">{inv.id}</td>
                <td className="px-4 py-3 font-medium text-[#1A202C]">{inv.customer}</td>
                <td className="px-4 py-3 font-bold text-[#1A3A5C]">${inv.amount.toLocaleString()}</td>
                <td className="px-4 py-3 text-[#64748B]">{inv.issued}</td>
                <td className="px-4 py-3 text-[#64748B]">{inv.due}</td>
                <td className="px-4 py-3">
                  <Badge variant={inv.age === 0 ? 'green' : inv.age <= 30 ? 'blue' : inv.age <= 60 ? 'amber' : 'red'}>
                    {inv.age === 0 ? 'New' : `${inv.age} days`}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={inv.status === 'Overdue' || inv.status === 'Collections' ? 'red' : inv.status === 'Sent' ? 'blue' : 'amber'}>
                    {inv.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    <ApproveButton label="APPROVE SEND" onApprove={() => onAddToast('success', `Invoice ${inv.id} approved for send`)} />
                    <button className="text-xs px-2 py-1 rounded border border-[#E2E8F0] text-[#64748B] hover:bg-gray-50">EDIT</button>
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

function ClaimsTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  return (
    <div className="space-y-5">
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-4">
        <p className="text-sm font-bold text-amber-900">Hendricks Claim — Action Required</p>
        <p className="text-sm text-amber-800 mt-1">Allstate adjuster responded with counter-offer. Human review required before NOVA files supplement.</p>
        <p className="text-xs text-amber-700 mt-1">Claim #: AL-2024-88821 | Adjuster: Mike Torres | Counter: $18,200 (Original Scope: $22,500)</p>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 space-y-4">
        <h4 className="text-sm font-bold text-[#1A202C]">NOVA Identified Supplement Items — Hendricks Residence</h4>
        <div className="space-y-2">
          {[
            { item: 'Ice & Water Shield (Full Coverage)', amount: '$840', reason: 'Code required in Adams County — omitted from original scope' },
            { item: 'Drip Edge Replacement (3 sides)', amount: '$320', reason: 'Visible in CompanyCam photos — not in adjuster estimate' },
            { item: 'Pipe Boot Replacements (4 total)', amount: '$280', reason: 'Age/condition requires replacement per GAF warranty terms' },
            { item: 'Satellite Dish Detach/Reset', amount: '$185', reason: 'Standard line item — overlooked by adjuster' },
            { item: 'Additional Tear-Off Layer', amount: '$480', reason: 'Photo evidence shows 2 layers — estimated for 1' },
          ].map((row, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-[#F8F9FB] rounded border border-[#E2E8F0]">
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#1A202C]">{row.item} <span className="text-[#2D7A4F] font-bold">{row.amount}</span></p>
                <p className="text-xs text-[#64748B] mt-0.5">{row.reason}</p>
              </div>
              <Badge variant="amber">SUPPLEMENT</Badge>
            </div>
          ))}
        </div>
        <div className="flex gap-3 pt-2 border-t border-[#E2E8F0]">
          <ApproveButton label="APPROVE SUPPLEMENT FILING" size="md" onApprove={() => onAddToast('success', 'Supplement filing approved — NOVA processing')} />
          <button onClick={() => onAddToast('info', 'Opening claim detail')} className="px-4 py-2 text-sm font-semibold rounded border border-[#E2E8F0] text-[#1A3A5C] hover:bg-[#F8F9FB] transition-colors">
            VIEW DETAIL
          </button>
        </div>
      </div>
    </div>
  );
}

function PermitsTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const permits = [
    { job: 'J1043', customer: 'Thornton Commercial Plaza', county: 'Adams County', num: 'AC-2024-1187', status: 'Approved', expiry: 'Oct 15, 2026', daysLeft: 197 },
    { job: 'J1046', customer: 'Kowalski Residence', county: 'Arapahoe County', num: 'Pending', status: 'Submitted', expiry: '—', daysLeft: null },
    { job: 'J1047', customer: 'Denver Metro Church', county: 'Denver County', num: 'Pending', status: 'Draft', expiry: '—', daysLeft: null },
    { job: 'J1050', customer: 'Parker HOA Block', county: 'Douglas County', num: 'DC-2024-552', status: 'Approved', expiry: 'Jun 30, 2026', daysLeft: 90 },
  ];

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
          <tr>
            {['Job', 'Customer', 'County', 'Permit #', 'Status', 'Expiry', 'NOVA Reminder'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {permits.map((p, i) => (
            <tr key={i} className="hover:bg-[#F8F9FB] transition-colors">
              <td className="px-4 py-3 font-mono text-xs text-[#1A202C]">{p.job}</td>
              <td className="px-4 py-3 font-medium text-[#1A202C]">{p.customer}</td>
              <td className="px-4 py-3 text-[#64748B]">{p.county}</td>
              <td className="px-4 py-3 font-mono text-xs text-[#64748B]">{p.num}</td>
              <td className="px-4 py-3">
                <Badge variant={p.status === 'Approved' ? 'green' : p.status === 'Submitted' ? 'blue' : 'amber'}>{p.status}</Badge>
              </td>
              <td className="px-4 py-3 text-sm text-[#64748B]">
                {p.expiry}
                {p.daysLeft && p.daysLeft < 120 && (
                  <span className="ml-2 text-xs text-amber-600 font-medium">{p.daysLeft}d left</span>
                )}
              </td>
              <td className="px-4 py-3">
                {p.status === 'Approved' && (
                  <ApproveButton label="SET REMINDER" onApprove={() => onAddToast('info', `Permit reminder set for ${p.customer}`)} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function VendorTab({ onAddToast }: { onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void }) {
  const pos = [
    { po: 'PO-2051', vendor: 'SRS Distribution', job: 'Thornton Commercial Plaza', items: 'TPO 60-mil, 18,400 sq ft', amount: 28440, status: 'Pending Approval', delivery: 'Apr 7, 7:00am' },
    { po: 'PO-2048', vendor: 'ABC Supply', job: 'Kowalski Residence', items: 'GAF HDZ Shingles + Accessories', amount: 4200, status: 'Released', delivery: 'Apr 8, 7:00am' },
    { po: 'PO-2042', vendor: 'SRS Distribution', job: 'Martinez Residence', items: 'GAF HDZ, Ice Shield, Drip Edge', amount: 6840, status: 'Delivered ✓', delivery: 'Apr 5' },
    { po: 'PO-2039', vendor: 'Western Slopes Supply', job: 'Sunrise Storage', items: 'EPDM 60-mil + Adhesive', amount: 12800, status: 'Released', delivery: 'Apr 6, 8:00am' },
  ];

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-[#F8F9FB] border-b border-[#E2E8F0]">
          <tr>
            {['PO #', 'Vendor', 'Job', 'Items', 'Amount', 'Status', 'Delivery', 'Action'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {pos.map((po, i) => (
            <tr key={i} className="hover:bg-[#F8F9FB] transition-colors">
              <td className="px-4 py-3 font-mono text-xs text-[#1A202C]">{po.po}</td>
              <td className="px-4 py-3 font-medium text-[#1A202C]">{po.vendor}</td>
              <td className="px-4 py-3 text-[#64748B] text-xs">{po.job}</td>
              <td className="px-4 py-3 text-[#64748B] text-xs">{po.items}</td>
              <td className="px-4 py-3 font-bold text-[#1A3A5C]">${po.amount.toLocaleString()}</td>
              <td className="px-4 py-3">
                <Badge variant={po.status === 'Delivered ✓' ? 'green' : po.status === 'Released' ? 'blue' : 'amber'}>{po.status}</Badge>
              </td>
              <td className="px-4 py-3 text-xs text-[#64748B]">{po.delivery}</td>
              <td className="px-4 py-3">
                {po.status === 'Pending Approval' && (
                  <ApproveButton label="RELEASE PO" onApprove={() => onAddToast('success', `PO ${po.po} released — NOVA processing`)} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Nova({ status, onAddToast }: NovaProps) {
  const [activeTab, setActiveTab] = useState<NovaTab>('jobs');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* ADE Profile Card */}
      <div className="bg-[#2E7D9F] rounded-xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
              <ClipboardList className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">NOVA</h2>
              <p className="text-white/80 text-sm mt-0.5">Office Manager ADE — Job files, invoicing, insurance claims & compliance</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-amber-500/20 text-amber-300'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status === 'active' ? 'bg-green-400 pulse-dot' : 'bg-amber-400'}`} />
                  {status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[['10', 'Active Job Files'], ['$187K', 'MTD Collected'], ['6', 'Open Claims']].map(([val, label]) => (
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
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#2E7D9F] text-[#2E7D9F]' : 'border-transparent text-[#64748B] hover:text-[#1A202C]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="animate-pulse grid grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-lg" />)}
        </div>
      ) : (
        <>
          {activeTab === 'jobs' && (
            <div className="grid grid-cols-3 gap-4">
              {JOBS.map(job => (
                <JobCard key={job.id} job={job} onView={(j) => { setSelectedJob(j); setDrawerOpen(true); }} />
              ))}
            </div>
          )}
          {activeTab === 'invoicing' && <InvoicingTab onAddToast={onAddToast} />}
          {activeTab === 'claims' && <ClaimsTab onAddToast={onAddToast} />}
          {activeTab === 'permits' && <PermitsTab onAddToast={onAddToast} />}
          {activeTab === 'vendors' && <VendorTab onAddToast={onAddToast} />}
        </>
      )}

      <JobFileDrawer
        job={selectedJob}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onAddToast={onAddToast}
      />
    </div>
  );
}
