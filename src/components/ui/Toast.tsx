import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import type { Toast as ToastType } from '../../types/index.ts';

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}

const toastConfig = {
  success: { icon: CheckCircle, bg: 'bg-[#2D7A4F]', border: 'border-green-600' },
  warning: { icon: AlertTriangle, bg: 'bg-[#C68B1A]', border: 'border-amber-600' },
  error: { icon: XCircle, bg: 'bg-[#B83232]', border: 'border-red-700' },
  info: { icon: Info, bg: 'bg-[#1A3A5C]', border: 'border-navy-700' },
};

function ToastItem({ toast, onDismiss }: { toast: ToastType; onDismiss: (id: string) => void }) {
  const config = toastConfig[toast.type];
  const Icon = config.icon;

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div className={`flex items-start gap-3 ${config.bg} text-white rounded-lg px-4 py-3 shadow-lg border ${config.border} fade-in min-w-[300px] max-w-sm`}>
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <p className="text-sm font-medium flex-1">{toast.message}</p>
      <button onClick={() => onDismiss(toast.id)} className="text-white/70 hover:text-white flex-shrink-0">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
