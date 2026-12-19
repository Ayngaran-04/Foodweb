import React from 'react';
import { Compass, ArrowLeft, Home } from 'lucide-react';

interface NotFoundModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoHome: () => void;
}

export const NotFoundModal: React.FC<NotFoundModalProps> = ({ isOpen, onClose, onGoHome }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2600] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-center text-zinc-200">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center text-2xl font-black mb-4">
          404
        </div>

        <h3 className="text-xl font-bold text-zinc-100">Batch Signal Not Found</h3>
        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
          The requested surplus allocation or page route does not exist or has already been redistributed into the community.
        </p>

        <div className="pt-6 flex items-center justify-center gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <button
            onClick={() => {
              onGoHome();
              onClose();
            }}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
          >
            <Home className="w-3.5 h-3.5" /> Return to Radar
          </button>
        </div>
      </div>
    </div>
  );
};
