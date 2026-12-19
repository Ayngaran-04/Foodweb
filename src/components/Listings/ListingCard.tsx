import React, { useState, useEffect } from 'react';
import { FoodListing } from '../../types';
import { 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Users, 
  Scale, 
  Thermometer, 
  CheckCircle2, 
  QrCode,
  Truck
} from 'lucide-react';

interface ListingCardProps {
  listing: FoodListing;
  onSelect: (listing: FoodListing) => void;
  onClaim: (listing: FoodListing) => void;
  onOpenVerification: (listing: FoodListing) => void;
  userRole: 'ALL' | 'DONOR' | 'RECEIVER' | 'VOLUNTEER' | 'ADMIN';
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  onSelect,
  onClaim,
  onOpenVerification,
  userRole,
}) => {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isUrgent, setIsUrgent] = useState<boolean>(false);

  useEffect(() => {
    const updateCountdown = () => {
      const diffMs = new Date(listing.expiresAt).getTime() - Date.now();
      if (diffMs <= 0) {
        setTimeLeft('EXPIRED');
        setIsUrgent(true);
        return;
      }
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(`${hours > 0 ? `${hours}h ` : ''}${minutes}m left`);
      setIsUrgent(diffMs < 90 * 60 * 1000); // under 90 minutes
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 30000);
    return () => clearInterval(interval);
  }, [listing.expiresAt]);

  const getStorageBadge = () => {
    switch (listing.storageRequirement) {
      case 'HOT_ABOVE_60C':
        return { label: 'Keep Hot (>60°C)', color: 'text-orange-400 bg-orange-950/40 border-orange-800/60' };
      case 'CHILLED_UNDER_4C':
        return { label: 'Keep Chilled (<4°C)', color: 'text-cyan-400 bg-cyan-950/40 border-cyan-800/60' };
      case 'FROZEN':
        return { label: 'Frozen (-18°C)', color: 'text-blue-400 bg-blue-950/40 border-blue-800/60' };
      default:
        return { label: 'Ambient / Room Temp', color: 'text-zinc-300 bg-zinc-900 border-zinc-800' };
    }
  };

  const storage = getStorageBadge();

  return (
    <div
      onClick={() => onSelect(listing)}
      className="group relative bg-[#11171D] hover:bg-[#151D25] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-4 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl"
    >
      {/* Top Meta Line: Batch Code, Status, Timer */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-zinc-400 px-2 py-0.5 rounded bg-zinc-900/90 border border-zinc-800">
            {listing.batchCode}
          </span>
          <span
            className={`text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${
              listing.status === 'AVAILABLE'
                ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60'
                : listing.status === 'CLAIMED'
                ? 'bg-amber-950/60 text-amber-400 border-amber-800/60'
                : listing.status === 'DISPATCHED'
                ? 'bg-blue-950/60 text-blue-400 border-blue-800/60'
                : 'bg-zinc-800 text-zinc-400 border-zinc-700'
            }`}
          >
            {listing.status}
          </span>
        </div>

        {/* Expiry Countdown Timer */}
        <div
          className={`flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
            isUrgent
              ? 'bg-red-950/80 text-red-300 border-red-800/80 animate-pulse'
              : 'bg-zinc-900 text-zinc-400 border-zinc-800'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{timeLeft}</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors line-clamp-1 mb-1">
        {listing.title}
      </h3>

      {/* Donor Information */}
      <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-3">
        <span className="font-medium text-zinc-300">{listing.donor.name}</span>
        {listing.donor.verified && (
          <span title="Verified Commercial Donor">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </span>
        )}
        <span>•</span>
        <span className="flex items-center gap-1 text-zinc-500 truncate max-w-[200px]">
          <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
          {listing.donor.address}
        </span>
      </div>

      {/* Metrics Row: Servings, Weight, Temp */}
      <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-zinc-950/60 border border-zinc-900 mb-3 text-center">
        <div>
          <div className="flex items-center justify-center gap-1 text-[11px] text-zinc-500 font-mono">
            <Users className="w-3 h-3" />
            Portions
          </div>
          <div className="text-sm font-bold text-zinc-200 font-mono">
            ~{listing.servingsCount}
          </div>
        </div>
        <div className="border-x border-zinc-900">
          <div className="flex items-center justify-center gap-1 text-[11px] text-zinc-500 font-mono">
            <Scale className="w-3 h-3" />
            Weight
          </div>
          <div className="text-sm font-bold text-zinc-200 font-mono">
            {listing.weightKg} kg
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1 text-[11px] text-zinc-500 font-mono">
            <Thermometer className="w-3 h-3" />
            Safe Temp
          </div>
          <div className="text-xs font-semibold truncate text-zinc-300 mt-0.5">
            {listing.storageRequirement === 'HOT_ABOVE_60C' ? '>60°C' : listing.storageRequirement === 'CHILLED_UNDER_4C' ? '<4°C' : 'Ambient'}
          </div>
        </div>
      </div>

      {/* Dietary Tags */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${storage.color}`}>
          {storage.label}
        </span>
        {listing.dietaryTags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900/80 text-zinc-400 border border-zinc-800"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Claimed / Dispatch Status Indicator */}
      {listing.claim && (
        <div className="mb-3 p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs">
          <div className="flex items-center justify-between text-zinc-300 mb-0.5">
            <span className="text-zinc-500">Claimed By:</span>
            <span className="font-semibold text-emerald-400">{listing.claim.receiverName}</span>
          </div>
          {listing.volunteerDispatch && (
            <div className="flex items-center justify-between text-[11px] text-blue-400 pt-1 border-t border-zinc-800">
              <span className="flex items-center gap-1">
                <Truck className="w-3 h-3" />
                {listing.volunteerDispatch.volunteerName}
              </span>
              <span className="font-mono uppercase font-bold text-[10px]">
                {listing.volunteerDispatch.currentStep.replace('_', ' ')}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80" onClick={(e) => e.stopPropagation()}>
        {listing.status === 'AVAILABLE' && (
          <button
            onClick={() => onClaim(listing)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition shadow-sm"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Claim for Shelter
          </button>
        )}

        {listing.status !== 'AVAILABLE' && (
          <button
            onClick={() => onOpenVerification(listing)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition"
          >
            <QrCode className="w-3.5 h-3.5 text-emerald-400" />
            Handshake & OTP
          </button>
        )}

        <button
          onClick={() => onSelect(listing)}
          className="py-2 px-3 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition"
        >
          Inspect
        </button>
      </div>
    </div>
  );
};
