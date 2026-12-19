import React from 'react';
import { X, ShieldCheck, Lock, EyeOff, FileText } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2500] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-zinc-200 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-100">Privacy Policy</h2>
              <p className="text-xs text-zinc-400 font-mono">Last Updated: November 2026</p>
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
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-400" /> 1. Commitment to Data Privacy
            </h3>
            <p>
              Rescue the Plate ("we", "our", or "the platform") is dedicated to protecting the privacy of food donors (restaurants, caterers, supermarkets, households), verified recipient NGOs, and volunteer couriers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1 flex items-center gap-1.5">
              <EyeOff className="w-4 h-4 text-emerald-400" /> 2. Location Obfuscation & Safety
            </h3>
            <p>
              To protect the privacy of donors (especially private households and event venues), exact pickup dock coordinates and contact telephone numbers are obfuscated on the public radar map until an authorized, verified recipient NGO locks in a reservation.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-400" /> 3. Information We Collect
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-zinc-400">
              <li><strong>Donor Records:</strong> Business name, food safety supervisor contact, hygiene permit registration number, and pickup location.</li>
              <li><strong>Surplus Food Logs:</strong> Batch descriptions, portion numbers, packaging type, and temperature verification readings.</li>
              <li><strong>NGO Verification:</strong> Registration certificate, 80G tax status, and authorized receiving supervisor credentials.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">4. No Sale of Personal Data</h3>
            <p>
              We do not sell, rent, or monetize your contact or business information. All data is exclusively used for matching surplus food with charitable community kitchens and compiling anonymous environmental ESG audit reports.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">5. Contact Our Privacy Officer</h3>
            <p className="text-zinc-400">
              For questions or data deletion requests, email: <span className="font-mono text-emerald-400">privacy@rescuetheplate.org</span>
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
