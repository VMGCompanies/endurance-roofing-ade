import React, { useState } from 'react';
import { Loader2, CheckCircle } from 'lucide-react';

interface ApproveButtonProps {
  label?: string;
  onApprove: () => void;
  size?: 'sm' | 'md';
}

export function ApproveButton({ label = 'APPROVE', onApprove, size = 'sm' }: ApproveButtonProps) {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');

  const handleClick = () => {
    if (state !== 'idle') return;
    setState('loading');
    setTimeout(() => {
      setState('done');
      onApprove();
    }, 800);
  };

  const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm';

  if (state === 'done') {
    return (
      <span className={`inline-flex items-center gap-1.5 ${sizeClass} font-semibold text-[#2D7A4F]`}>
        <CheckCircle className="w-4 h-4" /> Approved ✓
      </span>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={state === 'loading'}
      className={`inline-flex items-center gap-1.5 ${sizeClass} font-semibold rounded bg-[#2D7A4F] text-white hover:bg-green-700 disabled:opacity-70 transition-colors`}
    >
      {state === 'loading' ? (
        <><Loader2 className="w-3.5 h-3.5 spin" /> Processing...</>
      ) : label}
    </button>
  );
}

interface RejectButtonProps {
  label?: string;
  onReject: (reason: string, notes: string) => void;
  size?: 'sm' | 'md';
}

export function RejectButton({ label = 'REJECT', onReject, size = 'sm' }: RejectButtonProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('Not ready');
  const [notes, setNotes] = useState('');

  const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm';

  const handleSubmit = () => {
    onReject(reason, notes);
    setOpen(false);
    setNotes('');
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`inline-flex items-center ${sizeClass} font-semibold rounded bg-[#B83232] text-white hover:bg-red-800 transition-colors`}
      >
        {label}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 fade-in">
            <div className="px-6 py-4 border-b border-[#E2E8F0]">
              <h2 className="text-lg font-semibold text-[#1A202C]">Reason for Rejection</h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1A202C] mb-1">Reason</label>
                <select
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]"
                >
                  <option>Not ready</option>
                  <option>Incorrect amount</option>
                  <option>Wrong timing</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A202C] mb-1">Notes</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Additional context..."
                  className="w-full border border-[#E2E8F0] rounded px-3 py-2 text-sm text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#1A3A5C] resize-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-[#B83232] text-white font-semibold py-2 rounded text-sm hover:bg-red-800 transition-colors"
                >
                  SUBMIT REJECTION
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 border border-[#E2E8F0] text-[#64748B] font-semibold py-2 rounded text-sm hover:bg-gray-50 transition-colors"
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
