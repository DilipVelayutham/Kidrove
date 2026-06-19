import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-aqua/20 bg-ink px-4 py-3 text-white shadow-soft sm:bottom-8"
    >
      <CheckCircle2 className="h-5 w-5 flex-none text-aqua" aria-hidden="true" />
      <p className="flex-1 text-sm font-semibold">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="focus-ring rounded-full p-1 text-white/70 transition hover:text-white"
        aria-label="Close notification"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
