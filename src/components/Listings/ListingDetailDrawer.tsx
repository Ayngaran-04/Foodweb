import React from 'react';
import { FoodListing } from '../../types';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Users, 
  Scale, 
  Thermometer, 
  History, 
  CheckCircle2, 
  FileText, 
  QrCode,
  AlertTriangle,
  Building,
  Phone
} from 'lucide-react';

interface ListingDetailDrawerProps {
  listing: FoodListing | null;
  isOpen: boolean;
  onClose: () => void;
  onClaim: (listing: FoodListing) => void;
  onOpenVerification: (listing: FoodListing) => void;
  onOpenReceipt: (listing: FoodListing) => void;
}

export const ListingDetailDrawer: React.FC<ListingDetailDrawerProps> = ({
  listing,
  isOpen,
  onClose,
  onClaim,
  onOpenVerification,
  onOpenReceipt,
}) => {
  if (!isOpen || !listing) return null;

  const diffMs = new Date(listing.expiresAt).getTime() - Date.now();
  const hoursLeft = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60)));
  const minsLeft = Math.max(0, Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60)));

  return (
    <div className="fixed inset-0 z-[2000] flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#0F151B] border-l border-zinc-800 h-full overflow-y-auto text-zinc-100 p-6 flex flex-col justify-between shadow-2xl">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/80">
                {listing.batchCode}
              </span>
              <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
                {listing.status}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Timing */}
          <div className="mt-4 space-y-2">
            <h2 className="text-xl font-bold text-zinc-100 leading-tight">
              {listing.title}
            </h2>

            <div className="flex items-center gap-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                <span>Expires in {hoursLeft}h {minsLeft}m</span>
              </div>
              <div className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                Prepared: {new Date(listing.preparedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>

          {/* Donor Card */}
          <div className="mt-4 p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-500 uppercase font-bold">
                Origin Donor Dock
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" /> Hygiene Verified
              </span>
            </div>
            <div className="font-bold text-sm text-zinc-100 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-zinc-400" />
              {listing.donor.name}
            </div>
            <div className="flex items-start gap-1.5 text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
              <span>{listing.donor.address}</span>
            </div>
            <div className="flex items-center justify-between text-zinc-500 pt-1 border-t border-zinc-900 font-mono text-[11px]">
              <span>Permit: {listing.donor.hygienePermitNo}</span>
              <a href={`tel:${listing.donor.phone}`} className="flex items-center gap-1 text-emerald-400 hover:underline">
                <Phone className="w-3 h-3" /> {listing.donor.phone}
              </a>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
              <div className="text-[10px] font-mono text-zinc-500 flex items-center justify-center gap-1">
                <Users className="w-3 h-3" /> Portions
              </div>
              <div className="text-base font-bold font-mono text-zinc-200 mt-0.5">
                {listing.servingsCount}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
              <div className="text-[10px] font-mono text-zinc-500 flex items-center justify-center gap-1">
                <Scale className="w-3 h-3" /> Net Weight
              </div>
              <div className="text-base font-bold font-mono text-zinc-200 mt-0.5">
                {listing.weightKg} kg
              </div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
              <div className="text-[10px] font-mono text-zinc-500 flex items-center justify-center gap-1">
                <Thermometer className="w-3 h-3 text-orange-400" /> Safe Temp
              </div>
              <div className="text-xs font-bold text-zinc-200 mt-1 truncate">
                {listing.storageRequirement === 'HOT_ABOVE_60C' ? '>60°C Hot' : listing.storageRequirement === 'CHILLED_UNDER_4C' ? '<4°C Cold' : 'Ambient'}
              </div>
            </div>
          </div>

          {/* Dietary, Packaging & Allergens */}
          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              {listing.dietaryTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-950/50 text-emerald-300 border border-emerald-800/50"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/60 text-xs space-y-1.5">
              <div className="flex justify-between text-zinc-400">
                <span>Packaging:</span>
                <span className="font-medium text-zinc-200">{listing.packaging}</span>
              </div>
              {listing.allergens.length > 0 && (
                <div className="flex justify-between text-zinc-400">
                  <span className="flex items-center gap-1 text-amber-400">
                    <AlertTriangle className="w-3 h-3" /> Allergens:
                  </span>
                  <span className="font-medium text-amber-200 truncate max-w-[200px]">
                    {listing.allergens.join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Immutable Chain-of-Custody Audit Trail */}
          <div className="mt-5 space-y-2 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 font-bold">
              <History className="w-3.5 h-3.5 text-emerald-400" /> Chain-of-Custody Audit Log
            </h4>
            <div className="space-y-2 pl-2 border-l border-zinc-800">
              {listing.auditTrail.map((event) => (
                <div key={event.id} className="relative pl-3 text-[11px]">
                  <div className="absolute -left-[17px] top-1 w-2 h-2 rounded-full bg-emerald-500"></div>
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="font-mono font-semibold text-zinc-200">{event.action.replace(/_/g, ' ')}</span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-zinc-500">{event.actor}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Bottom Actions */}
        <div className="pt-6 border-t border-zinc-800 space-y-2 mt-6">
          {listing.status === 'AVAILABLE' && (
            <button
              onClick={() => {
                onClaim(listing);
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg shadow-emerald-950 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              Claim this Batch for Recipient Agency
            </button>
          )}

          {listing.status !== 'AVAILABLE' && (
            <button
              onClick={() => {
                onOpenVerification(listing);
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-semibold text-xs border border-zinc-700 transition"
            >
              <QrCode className="w-4 h-4 text-emerald-400" />
              Open Handshake & QR Code Verification
            </button>
          )}

          <button
            onClick={() => {
              onOpenReceipt(listing);
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-zinc-300 font-medium text-xs border border-zinc-800 transition"
          >
            <FileText className="w-3.5 h-3.5 text-zinc-400" />
            View Official Tax & Impact Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
