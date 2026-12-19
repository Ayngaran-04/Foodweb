import React from 'react';
import { X, ShieldAlert, CheckCircle2, HeartHandshake, Scale } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2500] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-zinc-200 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-100">Terms of Service & Food Safety Charter</h2>
              <p className="text-xs text-zinc-400 font-mono">Rescue the Plate Protocol v2.4</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-4 text-xs leading-relaxed text-zinc-300 max-h-[60vh] overflow-y-auto pr-2">
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-emerald-300">
            <div className="font-bold flex items-center gap-1.5 mb-1">
              <ShieldAlert className="w-4 h-4 text-emerald-400" /> Statutory Good Faith Protection
            </div>
            Food donations listed on Rescue the Plate are conducted in good faith. Donors donating edible, wholesome food free of charge to registered charitable organizations are protected under statutory Good Samaritan food protection acts.
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1. Food Suitability & Safe Standards
            </h3>
            <p>
              Only edible, wholesome surplus food may be listed. Donors must not donate expired, unhygienic, unsealed, or compromised items. All cooked items must adhere to hot-holding (&gt;60°C) or chilled refrigeration (&lt;4°C) safe handling limits.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1 flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-emerald-400" /> 2. Strict Prohibition on Reselling
            </h3>
            <p>
              Food received through Rescue the Plate is exclusively for free distribution to individuals experiencing food insecurity, shelter residents, and community kitchens. Under no circumstance may any claimed item be sold, bartered, or commercially redistributed.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">3. Chain-of-Custody Verification</h3>
            <p>
              Transfer of custody occurs upon scanning the donor's cryptographic QR code or entering the 4-digit verification PIN. The recipient or volunteer driver must verify packaging integrity and log temperature before confirming the transfer.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">4. Volunteer Courier Conduct</h3>
            <p>
              Volunteers agree to operate transport vehicles safely, maintain clean thermal carrier containers, and deliver surplus batches directly from the origin donor dock to the designated community kitchen without detour.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
          >
            Accept Terms & Guidelines
          </button>
        </div>
      </div>
    </div>
  );
};
