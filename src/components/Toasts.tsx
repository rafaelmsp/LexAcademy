import { useEad } from '../context/EadContext';
import { CheckCircle2, AlertTriangle, Info, Gavel, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Toasts() {
  const { toasts, removeToast } = useEad();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Info;
          let bgClass = 'bg-slate-900 border-slate-700 text-slate-100';
          let borderLeftGlow = 'border-l-4 border-l-cyan-500';

          if (toast.type === 'success') {
            Icon = CheckCircle2;
            bgClass = 'bg-slate-950 border-emerald-900/40 text-emerald-100';
            borderLeftGlow = 'border-l-4 border-l-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)]';
          } else if (toast.type === 'error') {
            Icon = AlertTriangle;
            bgClass = 'bg-slate-950 border-rose-900/40 text-rose-100';
            borderLeftGlow = 'border-l-4 border-l-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.15)]';
          } else if (toast.type === 'legal') {
            Icon = Gavel;
            bgClass = 'bg-slate-950 border-amber-900/40 text-amber-100';
            borderLeftGlow = 'border-l-4 border-l-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.15)]';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, x: 50 }}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border ${bgClass} ${borderLeftGlow} shadow-xl`}
            >
              <div className="flex-shrink-0 mt-0.5">
                <Icon className="h-5 w-5 text-current" />
              </div>
              <div className="flex-1 text-xs font-semibold leading-relaxed">
                {toast.message}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
