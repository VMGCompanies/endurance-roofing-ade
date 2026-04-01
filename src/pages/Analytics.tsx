import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ReferenceLine
} from 'recharts';
import { BarChart3, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { REVENUE_DATA, LEADS_BY_SOURCE, CLOSE_RATE_DATA, CREW_UTILIZATION } from '../data/mockData.ts';

interface AnalyticsProps {
  onAddToast: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

export function Analytics({ onAddToast }: AnalyticsProps) {
  const [dateRange, setDateRange] = useState('Q1 2026');
  const [selectedMetrics, setSelectedMetrics] = useState(['Revenue', 'Leads', 'Close Rate']);

  const metrics = ['Revenue', 'Leads', 'Close Rate', 'Crew Utilization', 'Avg Job Value', 'Active Pipeline'];

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#1A3A5C] flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-[#1A202C]">Analytics & Reporting</h1>
          <p className="text-sm text-[#64748B]">Endurance Roofing LLC — Performance Intelligence</p>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'MTD Revenue', value: '$187,400', delta: '+8.3%', positive: true, icon: DollarSign, color: 'bg-green-50', iconColor: 'text-[#2D7A4F]' },
          { label: 'YTD Revenue', value: '$658,800', delta: '+14.2%', positive: true, icon: TrendingUp, color: 'bg-blue-50', iconColor: 'text-[#2E7D9F]' },
          { label: 'Close Rate (MTD)', value: '41%', delta: '-4pts vs target', positive: false, icon: BarChart3, color: 'bg-amber-50', iconColor: 'text-[#C68B1A]' },
          { label: 'Hours Automated', value: '847 hrs', delta: 'This month', positive: true, icon: Clock, color: 'bg-purple-50', iconColor: 'text-purple-600' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex items-start gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${kpi.color}`}>
              <kpi.icon className={`w-5 h-5 ${kpi.iconColor}`} />
            </div>
            <div>
              <p className="text-xs text-[#64748B] font-medium">{kpi.label}</p>
              <p className="text-xl font-bold text-[#1A202C] mt-0.5">{kpi.value}</p>
              <span className={`text-xs font-medium px-1.5 py-0.5 rounded mt-1 inline-block ${kpi.positive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {kpi.positive ? '▲' : '▼'} {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-5">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-1">Revenue Collected vs. Target</h3>
          <p className="text-xs text-[#64748B] mb-4">2026 Monthly Performance</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: number) => [`$${v.toLocaleString()}`, '']}
                contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 6 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="actual" name="Actual" stroke="#1A3A5C" strokeWidth={2.5} dot={{ r: 4, fill: '#1A3A5C' }} />
              <Line type="monotone" dataKey="target" name="Target" stroke="#E2E8F0" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Leads by Source */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-1">Leads by Source</h3>
          <p className="text-xs text-[#64748B] mb-4">YTD Lead Origination</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={LEADS_BY_SOURCE} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="source" tick={{ fontSize: 11, fill: '#1A202C' }} axisLine={false} tickLine={false} width={110} />
              <Tooltip
                contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 6 }}
                cursor={{ fill: '#F8F9FB' }}
              />
              <Bar dataKey="count" name="Leads" fill="#2E7D9F" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-5">
        {/* Close Rate */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-1">Estimate-to-Close Rate</h3>
          <p className="text-xs text-[#64748B] mb-4">Target: 45% | Current MTD: 41%</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={CLOSE_RATE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[30, 55]} />
              <Tooltip
                formatter={(v: number) => [`${v}%`, '']}
                contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 6 }}
              />
              <ReferenceLine y={45} stroke="#C68B1A" strokeDasharray="4 4" label={{ value: 'Target 45%', fontSize: 10, fill: '#C68B1A' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="rate" name="Close Rate" stroke="#1A3A5C" strokeWidth={2.5} dot={{ r: 4, fill: '#1A3A5C' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Crew Utilization */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-1">Crew Utilization by Team</h3>
          <p className="text-xs text-[#64748B] mb-4">Current week — billable hours %</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={CREW_UTILIZATION}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
              <XAxis dataKey="crew" tick={{ fontSize: 12, fill: '#1A202C' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[0, 100]} />
              <Tooltip
                formatter={(v: number) => [`${v}%`, 'Utilization']}
                contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 6 }}
                cursor={{ fill: '#F8F9FB' }}
              />
              <ReferenceLine y={80} stroke="#C68B1A" strokeDasharray="4 4" />
              <Bar dataKey="utilization" name="Utilization" fill="#2D7A4F" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ADE Performance + ROI */}
      <div className="grid grid-cols-2 gap-5">
        {/* ADE Performance */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-5">
          <h3 className="text-sm font-bold text-[#1A202C] mb-4">ADE Performance Metrics — April 2026</h3>
          <div className="space-y-4">
            {[
              { name: 'SIERRA', color: '#1A3A5C', metrics: [{ label: 'Leads Processed', value: '47' }, { label: 'Estimates Sent', value: '22' }, { label: 'Close Rate', value: '41%' }, { label: 'Avg Response Time', value: '< 3 min' }] },
              { name: 'NOVA', color: '#2E7D9F', metrics: [{ label: 'Invoices Processed', value: '18' }, { label: 'Claims Managed', value: '6' }, { label: 'Avg Invoice Cycle', value: '2.1 days' }, { label: 'AR Collected', value: '$187K' }] },
              { name: 'APEX', color: '#2D7A4F', metrics: [{ label: 'Jobs Scheduled', value: '10' }, { label: 'Briefs Sent', value: '63' }, { label: 'Weather Alerts', value: '2' }, { label: 'POs Released', value: '8' }] },
            ].map((ade, i) => (
              <div key={i} className="border border-[#E2E8F0] rounded-lg overflow-hidden">
                <div className="px-4 py-2 text-white text-xs font-bold" style={{ backgroundColor: ade.color }}>
                  {ade.name}
                </div>
                <div className="grid grid-cols-4 divide-x divide-[#E2E8F0]">
                  {ade.metrics.map((m, j) => (
                    <div key={j} className="px-3 py-2 text-center">
                      <p className="text-base font-bold text-[#1A202C]">{m.value}</p>
                      <p className="text-[10px] text-[#64748B] mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROI Summary */}
        <div className="space-y-4">
          <div className="bg-[#1A3A5C] rounded-xl p-5 text-white">
            <h3 className="text-sm font-bold mb-4">Platform ROI Summary — April 2026</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Hours Automated', value: '847 hrs', sub: 'vs. manual processing' },
                { label: 'Labor Cost Offset', value: '$21,175', sub: 'Est. at $25/hr admin rate' },
                { label: 'Revenue Attributed', value: '$34,200', sub: 'SIERRA-sourced closes' },
                { label: 'Supplemental Recovery', value: '$6,105', sub: 'NOVA insurance supplements' },
              ].map((item, i) => (
                <div key={i} className="bg-white/10 rounded-lg p-3">
                  <p className="text-lg font-bold text-white">{item.value}</p>
                  <p className="text-xs font-semibold text-white/90">{item.label}</p>
                  <p className="text-[10px] text-white/60 mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
              <div>
                <p className="text-xs text-white/70">Platform Investment</p>
                <p className="text-sm font-bold text-white">$2,400 / month</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/70">Estimated ROI</p>
                <p className="text-2xl font-bold text-green-300">24.8x</p>
              </div>
            </div>
          </div>

          {/* Report Builder */}
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
            <h3 className="text-sm font-bold text-[#1A202C] mb-3">Report Builder</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#64748B] mb-1 block">Date Range</label>
                <select
                  value={dateRange}
                  onChange={e => setDateRange(e.target.value)}
                  className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
                >
                  <option>Q1 2026</option>
                  <option>Q4 2025</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>YTD 2026</option>
                  <option>Custom Range</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#64748B] mb-1 block">Metrics</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {metrics.map(m => (
                    <label key={m} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedMetrics.includes(m)}
                        onChange={e => setSelectedMetrics(prev =>
                          e.target.checked ? [...prev, m] : prev.filter(x => x !== m)
                        )}
                        className="w-3.5 h-3.5 rounded border-gray-300"
                      />
                      <span className="text-xs text-[#1A202C]">{m}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onAddToast('info', 'Generating PDF report...')}
                className="w-full py-2 text-sm font-semibold rounded bg-[#1A3A5C] text-white hover:opacity-90 transition-opacity"
              >
                Generate PDF Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
