'use client';

import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { X } from 'lucide-react';

interface ToastOptions {
  title: string;
  message?: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
  variant?: 'default' | 'banner';
}

export const toast = ({ title, message, type = 'info', duration = 3000, variant = 'default' }: ToastOptions) => {
  if (typeof document === 'undefined') return;

  const containerId = 'toast-container';
  let container = document.getElementById(containerId);
  
  if (!container) {
    container = document.createElement('div');
    container.id = containerId;
    container.className = 'fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }

  const toastEl = document.createElement('div');
  container.appendChild(toastEl);
  
  const root = createRoot(toastEl);

  const bgColor = type === 'error' ? 'bg-red-500/10 border-red-500/30' : type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-800/80 border-white/10';

  const ToastComponent = () => {
    const [visible, setVisible] = React.useState(true);

    React.useEffect(() => {
      const timer = setTimeout(() => {
        setVisible(false);
      }, duration);
      return () => clearTimeout(timer);
    }, [duration]);

    if (!visible) return null;

    if (variant === 'banner') {
      return (
        <div className={`pointer-events-auto w-full max-w-md animate-in slide-in-from-right-8 fade-in slide-out-to-right-8 fade-out duration-500 rounded-2xl border p-6 shadow-2xl ${bgColor}`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h3 className="font-bold text-base text-white uppercase tracking-widest">{title}</h3>
              {message && <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{message}</p>}
            </div>
            <button onClick={() => setVisible(false)} className="text-zinc-500 hover:text-white shrink-0 mt-1">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="pointer-events-auto flex w-full max-w-sm items-start gap-4 rounded-lg bg-surface border border-border p-4 shadow-lg animate-in slide-in-from-right-8 fade-in slide-out-to-right-8 fade-out duration-300">
        <div className="flex-1">
          <h3 className="font-medium text-sm text-white">{title}</h3>
          {message && <p className="mt-1 text-sm text-zinc-400">{message}</p>}
        </div>
        <button onClick={() => setVisible(false)} className="text-zinc-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  };

  root.render(<ToastComponent />);
  
  setTimeout(() => {
    if (toastEl.parentNode) {
      root.unmount();
      toastEl.parentNode.removeChild(toastEl);
    }
  }, duration + 500);
};
