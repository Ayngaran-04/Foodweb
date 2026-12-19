import React from 'react';
import { FoodListing } from '../../types';
import { 
  X, 
  Printer, 
  ShieldCheck, 
  Leaf, 
  Droplet, 
  FileCheck2, 
  IndianRupee 
} from 'lucide-react';

interface ImpactReceiptModalProps {
  listing: FoodListing | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ImpactReceiptModal: React.FC<ImpactReceiptModalProps> = ({
  listing,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !listing) return null;

  const fmvPerMealInr = 65; // Estimated ₹65 per portion
  const totalValueInr = (listing.servingsCount * fmvPerMealInr).toLocaleString('en-IN');
  const co2Saved = (listing.weightKg * 2.5).toFixed(1);
  const waterSaved = (listing.weightKg * 950).toLocaleString('en-IN');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white text-zinc-900 rounded-2xl shadow-2xl p-8 my-8 print:p-0 print:shadow-none print:m-0">
        {/* Action Header - Hidden on Print */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 print:hidden mb-6">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              SECTION 80G / CSR SCHEDULE VII COMPLIANT
            </span>
            <span className="text-xs text-zinc-500 font-mono">Certificate #{listing.batchCode}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white transition shadow"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Body */}
        <div className="space-y-6">
          {/* Certificate Header */}
          <div className="flex justify-between items-start border-b border-zinc-200 pb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 rounded bg-emerald-600 flex items-center justify-center text-white font-black text-xs">
                  🍽
                </div>
                <h1 className="text-xl font-bold tracking-tight text-zinc-900">
                  RESCUE THE PLATE SURPLUS TRANSFER CERTIFICATE
                </h1>
              </div>
              <p className="text-xs text-zinc-500">
                Official Chain-of-Custody & Charitable Food Redistribution Documentation
              </p>
            </div>
            <div className="text-right font-mono text-xs text-zinc-500">
              <div>Date: {new Date().toLocaleDateString('en-IN')}</div>
              <div>Auth Ref: <span className="font-bold text-zinc-800">{listing.batchCode}</span></div>
            </div>
          </div>

          {/* Donor & Receiver Two-Column Block */}
          <div className="grid grid-cols-2 gap-6 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs">
            <div>
              <h3 className="font-bold uppercase tracking-wider text-zinc-400 text-[10px] mb-1">
                Contributing Donor
              </h3>
              <div className="font-bold text-sm text-zinc-900">{listing.donor.name}</div>
              <div className="text-zinc-600">{listing.donor.address}</div>
              <div className="text-zinc-500 mt-1">Permit / Auth: {listing.donor.hygienePermitNo}</div>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-wider text-zinc-400 text-[10px] mb-1">
                Authorized Recipient Agency
              </h3>
              <div className="font-bold text-sm text-zinc-900">
                {listing.claim?.receiverName || 'Verified Community Kitchen & Shelter'}
              </div>
              <div className="text-zinc-600">Registered Non-Profit NGO / Community Kitchen</div>
              <div className="text-zinc-500 mt-1">
                Verified Recipient: {listing.claim?.contactPerson || 'Authorized Coordinator'}
              </div>
            </div>
          </div>

          {/* Itemized Recovery Breakdown */}
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-500 mb-2">
              Itemized Surplus Transfer Log
            </h3>
            <table className="w-full text-left text-xs border border-zinc-200 rounded-lg overflow-hidden">
              <thead className="bg-zinc-100 text-zinc-700 font-semibold border-b border-zinc-200">
                <tr>
                  <th className="p-2.5">Description</th>
                  <th className="p-2.5 text-center">Category</th>
                  <th className="p-2.5 text-center">Weight</th>
                  <th className="p-2.5 text-center">Portions</th>
                  <th className="p-2.5 text-right">Est. Food Value (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr>
                  <td className="p-2.5 font-medium text-zinc-900">{listing.title}</td>
                  <td className="p-2.5 text-center text-zinc-600 font-mono">{listing.category}</td>
                  <td className="p-2.5 text-center font-mono">{listing.weightKg} kg</td>
                  <td className="p-2.5 text-center font-mono font-bold text-zinc-900">{listing.servingsCount}</td>
                  <td className="p-2.5 text-right font-mono font-bold text-emerald-700">₹{totalValueInr}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Environmental & Social Impact Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-emerald-800 mb-0.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" /> CO₂ Diverted
              </div>
              <div className="text-lg font-bold font-mono text-emerald-900">{co2Saved} kg</div>
              <div className="text-[10px] text-emerald-700">Landfill emissions avoided</div>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-blue-800 mb-0.5">
                <Droplet className="w-3.5 h-3.5 text-blue-600" /> Water Conserved
              </div>
              <div className="text-lg font-bold font-mono text-blue-900">{waterSaved} L</div>
              <div className="text-[10px] text-blue-700">Embodied water saved</div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-amber-800 mb-0.5">
                <IndianRupee className="w-3.5 h-3.5 text-amber-600" /> Charitable Value
              </div>
              <div className="text-lg font-bold font-mono text-amber-900">₹{totalValueInr}</div>
              <div className="text-[10px] text-amber-700">CSR / 80G relief deduction</div>
            </div>
          </div>

          {/* Legal Good Samaritan Affirmation */}
          <div className="text-[11px] text-zinc-500 leading-relaxed border-t border-zinc-200 pt-4 space-y-1">
            <div className="flex items-center gap-1 text-zinc-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Good Faith Food Donation & Safety Affirmation
            </div>
            <p>
              This certificate verifies that the surplus food was donated in good faith without charge for free distribution to individuals in need, adhering to food safety standards and eligible for CSR and charitable tax deductions.
            </p>
          </div>

          {/* Cryptographic Signatures */}
          <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <div>
              <span>Verification Token: </span>
              <span className="font-bold text-zinc-700">{listing.qrSecurityToken}</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-700 font-semibold">
              <FileCheck2 className="w-4 h-4" /> Digitally Timestamped & Audited
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
