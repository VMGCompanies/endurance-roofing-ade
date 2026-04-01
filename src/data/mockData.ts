import type { Job, Lead, Notification } from '../types/index.ts';

export const JOBS: Job[] = [
  { id: 'J1042', customer: 'Martinez Residence', address: '1842 Platte River Dr, Brighton CO', type: 'Residential Reroof', material: 'GAF Timberline HDZ', value: 14200, status: 'in-production', insurance: 'State Farm', crew: 'Crew A', lead: 'Marco Sandoval', dayOf: 2, totalDays: 3 },
  { id: 'J1043', customer: 'Thornton Commercial Plaza', address: '9201 Washington St, Thornton CO', type: 'TPO Commercial Reroof', material: 'Johns Manville TPO 60-mil', sqft: 18400, value: 67800, status: 'in-production', insurance: null, crew: 'Crew B', lead: 'Luis Ramirez', dayOf: 3, totalDays: 7 },
  { id: 'J1044', customer: 'Hendricks Residence', address: '511 Iris Ave, Arvada CO', type: 'Hail Damage + James Hardie Siding', value: 22500, status: 'insurance-claim', insurance: 'Allstate', claimNum: 'AL-2024-88821' },
  { id: 'J1045', customer: 'Sunrise Storage Facility', address: '4400 E 72nd Ave, Commerce City CO', type: 'EPDM Flat Roof + Gutters', value: 31400, status: 'in-production', insurance: null },
  { id: 'J1046', customer: 'Kowalski Residence', address: '289 Buckley Rd, Aurora CO', type: 'Shingle Reroof + 6" K-Style Gutters', value: 9800, status: 'upcoming', insurance: null },
  { id: 'J1047', customer: 'Denver Metro Church', address: '1100 Dahlia St, Denver CO', type: 'Standing Seam Metal Reroof', value: 54200, status: 'upcoming', insurance: null },
  { id: 'J1048', customer: 'Patel Residence', address: '3312 Quaker St, Firestone CO', type: 'Storm Inspection → Reroof', value: 14000, status: 'estimate-pending', insurance: 'Travelers' },
  { id: 'J1049', customer: 'Williams Residence', address: '742 Elm Creek Blvd, Thornton CO', type: 'Owens Corning Duration Shingles', value: 11600, status: 'invoiced', insurance: null },
  { id: 'J1050', customer: 'Parker HOA Block', address: '19 units, Parker CO', type: 'GAF Timberline AS II', value: 188000, status: 'upcoming', insurance: null },
  { id: 'J1051', customer: 'Daniels Residence', address: '6714 S Holly St, Littleton CO', type: 'Roof Repair + Skylight', value: 4400, status: 'upcoming', insurance: null },
];

export const LEADS: Lead[] = [
  { id: 'L001', name: 'Marcus Patel', address: '3312 Quaker St, Firestone CO', service: 'Storm Damage Inspection', source: 'Web Form', insurance: 'Travelers', score: 'high', status: 'Inspection Scheduled' },
  { id: 'L002', name: 'Jennifer Kowalski', address: '289 Buckley Rd, Aurora CO', service: 'Shingle Reroof + Gutters', source: 'Referral', insurance: null, score: 'high', status: 'Contract Signed' },
  { id: 'L003', name: 'Robert Daniels', address: '6714 S Holly St, Littleton CO', service: 'Roof Repair + Skylight', source: 'Google Ads', insurance: null, score: 'medium', status: 'Estimate Pending' },
  { id: 'L004', name: 'Sandra Nguyen', address: '4211 Birch St, Westminster CO', service: 'Residential Reroof', source: 'Storm Response', insurance: 'USAA', score: 'high', status: 'New Inquiry' },
  { id: 'L005', name: 'Thomas Reeves', address: '1088 Cedar Ave, Broomfield CO', service: 'Commercial Flat Roof', source: 'Referral', insurance: null, score: 'high', status: 'Proposal Sent' },
  { id: 'L006', name: 'Linda Castillo', address: '772 Maple Dr, Erie CO', service: 'Hail Damage Claim', source: 'Web Form', insurance: 'Nationwide', score: 'high', status: 'Inspection Scheduled' },
  { id: 'L007', name: 'Dave Morrison', address: '319 Oak Blvd, Northglenn CO', service: 'Gutter Installation', source: 'Google Organic', insurance: null, score: 'low', status: 'New Inquiry' },
  { id: 'L008', name: 'Amy Chen', address: '5541 Pine St, Castle Rock CO', service: 'James Hardie Siding', source: 'Facebook Ad', insurance: null, score: 'medium', status: 'Estimate Pending' },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'N001', time: 'Today 10:42am', ade: 'SIERRA', message: 'New lead received — Marcus Patel, Firestone CO — Hail damage inquiry — Inspection draft ready for approval', actions: ['APPROVE', 'REVIEW'], read: false },
  { id: 'N002', time: 'Today 10:18am', ade: 'NOVA', message: 'Invoice #1047 ready to send — Williams Residence — $11,600', actions: ['APPROVE SEND', 'REVIEW'], read: false },
  { id: 'N003', time: 'Today 9:55am', ade: 'APEX', message: 'Purchase Order #2051 ready for release — SRS Distribution — $28,440 — Thornton Plaza Materials', actions: ['APPROVE PO', 'MODIFY'], read: false },
  { id: 'N004', time: 'Today 8:02am', ade: 'APEX', message: 'Morning briefs delivered to all 3 crew teams ✓', actions: [], read: false },
  { id: 'N005', time: 'Yesterday 4:47pm', ade: 'NOVA', message: 'Allstate adjuster responded — Hendricks Claim — Counter-offer received — Human review required', actions: ['REVIEW NOW'], read: false },
  { id: 'N006', time: 'Yesterday 3:10pm', ade: 'SIERRA', message: 'Follow-up sequence paused — Kowalski Residence — Homeowner requested callback — Flagged for sales team', actions: ['CALL NOW', 'LOG OUTCOME'], read: false },
  { id: 'N007', time: 'Yesterday 1:22pm', ade: 'APEX', message: 'Permit approved — Adams County — Thornton Commercial Plaza — Permit #AC-2024-1187', actions: [], read: false },
];

export const SIERRA_LOG_ENTRIES = [
  '10:42:18 — Inbound form submission received from Patel, 3312 Quaker St',
  '10:42:19 — Initiating CRM record creation...',
  '10:42:21 — Property lookup complete: 2,180 sq ft, 2-story, built 2004',
  '10:42:23 — Hail event confirmed: June 14 storm, Adams County',
  '10:42:24 — Insurance carrier identified: Travelers Insurance',
  '10:42:26 — Draft inspection appointment: Wed Apr 9, 10:00am — awaiting human approval ▶',
];

export const NOVA_LOG_ENTRIES = [
  '10:41:05 — Job #1047 marked complete by crew lead',
  '10:41:07 — Pulling material cost data from supplier log...',
  '10:41:09 — Labor hours reconciled: 14.5 hrs @ $68/hr',
  '10:41:11 — Final invoice drafted: $11,600.00',
  '10:41:12 — Certificate of completion generated',
  '10:41:14 — Awaiting approval to send to homeowner via email & SMS ▶',
];

export const APEX_LOG_ENTRIES = [
  '10:40:33 — Job #1044 permit approved: Adams County',
  '10:40:35 — Crew assigned: Team B (Luis Ramirez, Lead)',
  '10:40:37 — Material spec: Johns Manville TPO 60-mil, 18,400 sq ft',
  '10:40:39 — Supplier check: SRS Distribution Brighton — stock confirmed',
  '10:40:41 — Purchase order drafted: $28,440.00',
  '10:40:43 — Delivery scheduled: Mon Apr 7, 7:00am to job site',
  '10:40:45 — Awaiting approval to release PO ▶',
];

export const PIPELINE_DATA = [
  { stage: 'New Inquiry', count: 34 },
  { stage: 'Inspection Scheduled', count: 14 },
  { stage: 'Estimate Delivered', count: 11 },
  { stage: 'Contract Signed', count: 6 },
  { stage: 'In Production', count: 8 },
  { stage: 'Invoiced/Collected', count: 3 },
];

export const REVENUE_DATA = [
  { month: 'Jan', actual: 142000, target: 150000 },
  { month: 'Feb', actual: 158000, target: 155000 },
  { month: 'Mar', actual: 171000, target: 165000 },
  { month: 'Apr', actual: 187400, target: 180000 },
  { month: 'May', actual: 0, target: 195000 },
  { month: 'Jun', actual: 0, target: 210000 },
];

export const LEADS_BY_SOURCE = [
  { source: 'Storm Response', count: 18 },
  { source: 'Referral', count: 12 },
  { source: 'Google Ads', count: 8 },
  { source: 'Google Organic', count: 6 },
  { source: 'Web Form', count: 5 },
  { source: 'Facebook Ad', count: 3 },
];

export const CLOSE_RATE_DATA = [
  { month: 'Jan', rate: 38, target: 45 },
  { month: 'Feb', rate: 40, target: 45 },
  { month: 'Mar', rate: 43, target: 45 },
  { month: 'Apr', rate: 41, target: 45 },
];

export const CREW_UTILIZATION = [
  { crew: 'Crew A', utilization: 92 },
  { crew: 'Crew B', utilization: 87 },
  { crew: 'Crew C', utilization: 78 },
];
