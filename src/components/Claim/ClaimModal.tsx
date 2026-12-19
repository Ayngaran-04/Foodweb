import React, { useState } from 'react';
import { FoodListing } from '../../types';
import { 
  X, 
  CheckCircle2, 
  Building2, 
  Truck, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  AlertCircle 
} from 'lucide-react';

interface ClaimModalProps {
  listing: FoodListing | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmClaim: (listingId: string, receiverName: string, contact: string, needsVolunteer: boolean) => void;
}

export const ClaimModal: React.FC<ClaimModalProps> = ({
  listing,
  isOpen,
  onClose,
  onConfirmClaim,
}) => {
  const [receiverOrg, setReceiverOrg] = useState('Glide Memorial Community Kitchen');
  const [contactPerson, setContactPerson] = useState('Director Marcus Vance (+1 555-882-1920)');
  const [needsVolunteer, setNeedsVolunteer] = useState(true);

  if (!isOpen || !listing) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmClaim(listing.id, receiverOrg, contactPerson, needsVolunteer);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 text-zinc-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-emerald-400" />
              Claim Surplus Food Allocation
            </h2>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">
              Batch {listing.batchCode} • {listing.servingsCount} Portions
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Food Batch Summary */}
        <div className="my-4 p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs space-y-2">
          <div className="font-semibold text-zinc-100 text-sm">{listing.title}</div>
          <div className="flex items-center gap-2 text-zinc-400">
            <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span>{listing.donor.name} • {listing.donor.address}</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-300 font-mono text-[11px] pt-1 border-t border-zinc-900">
            <span>Servings: <strong className="text-emerald-400">{listing.servingsCount}</strong></span>
            <span>Weight: <strong>{listing.weightKg} kg</strong></span>
            <span className="text-orange-400">{listing.storageRequirement === 'HOT_ABOVE_60C' ? 'Hot Holding' : 'Chilled'}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Recipient Agency Selector */}
          <div>
            <label className="block text-zinc-300 font-medium mb-1">
              Recipient Nonprofit Agency
            </label>
            <select
              value={receiverOrg}
              onChange={(e) => setReceiverOrg(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 focus:border-emerald-500 focus:outline-none"
            >
              <option value="Glide Memorial Community Kitchen">Glide Memorial Community Kitchen (Tenderloin)</option>
              <option value="St. Vincent de Paul Society Dining Room">St. Vincent de Paul Society Dining Room (SOMA)</option>
              <option value="Lighthouse Youth & Family Center">Lighthouse Youth & Family Center (Mission)</option>
              <option value="San Francisco City Impact Rescue Mission">San Francisco City Impact Rescue Mission</option>
              <option value="Bayview Hunters Point Community Fridge">Bayview Hunters Point Community Fridge</option>
            </select>
          </div>

          {/* Contact Person */}
          <div>
            <label className="block text-zinc-300 font-medium mb-1">
              Authorized Receiving Supervisor & Phone
            </label>
            <input
              type="text"
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100"
            />
          </div>

          {/* Logistics Choice: Self-Pickup vs Volunteer Dispatch */}
          <div>
            <label className="block text-zinc-300 font-medium mb-2">
              Logistics & Transportation
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setNeedsVolunteer(true)}
                className={`p-3 rounded-xl border text-left transition ${
                  needsVolunteer
                    ? 'bg-emerald-950/40 border-emerald-500 text-zinc-100'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold mb-1 text-emerald-400">
                  <Truck className="w-4 h-4" /> Request Courier
                </div>
                <div className="text-[11px] text-zinc-400 leading-snug">
                  Dispatch a verified FoodWeb volunteer driver to transport the food.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setNeedsVolunteer(false)}
                className={`p-3 rounded-xl border text-left transition ${
                  !needsVolunteer
                    ? 'bg-emerald-950/40 border-emerald-500 text-zinc-100'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold mb-1 text-zinc-200">
                  <Building2 className="w-4 h-4 text-zinc-400" /> Agency Pickup
                </div>
                <div className="text-[11px] text-zinc-400 leading-snug">
                  Our own staff van will pick up directly from the donor dock.
                </div>
              </button>
            </div>
          </div>

          {/* Confirmation Notice */}
          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-2 text-[11px] text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              By claiming, you agree to safely inspect temperature and packaging upon arrival, and maintain cold/hot chain integrity.
            </span>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-950 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              Lock In Reservation ({listing.servingsCount} Meals)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
