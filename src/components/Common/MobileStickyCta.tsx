import React from 'react';
import { Plus, CheckCircle2, PhoneCall } from 'lucide-react';

interface MobileStickyCtaProps {
  onOpenCreate: () => void;
  onGoToFeed: () => void;
  onOpenContact: () => void;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({
  onOpenCreate,
  onGoToFeed,
  onOpenContact,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[1200] p-3 bg-[#0A0E12]/95 backdrop-blur-lg border-t border-zinc-800 shadow-2xl">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <button
          onClick={onOpenCreate}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-950 transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Donate Surplus</span>
        </button>

        <button
          onClick={onGoToFeed}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-zinc-800 active:bg-zinc-700 text-zinc-100 font-bold text-xs border border-zinc-700 transition active:scale-95"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Claim Food</span>
        </button>

        <button
          onClick={onOpenContact}
          title="Support Helpline"
          className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 active:text-emerald-400"
        >
          <PhoneCall className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
