import React from 'react';
import { FoodListing, VolunteerStep } from '../../types';
import { FadeUp } from '../Common/FadeUp';
import { 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Navigation, 
  PhoneCall,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

interface MissionBoardProps {
  listings: FoodListing[];
  onUpdateMissionStep: (listingId: string, nextStep: VolunteerStep) => void;
  onSelectListing: (listing: FoodListing) => void;
  onOpenVerification: (listing: FoodListing) => void;
}

export const MissionBoard: React.FC<MissionBoardProps> = ({
  listings,
  onUpdateMissionStep,
  onSelectListing,
  onOpenVerification,
}) => {
  // Listings that need rescue delivery (either CLAIMED with delivery needed or DISPATCHED)
  const activeMissions = listings.filter(
    (l) => (l.status === 'CLAIMED' && l.claim?.deliveryNeeded) || l.status === 'DISPATCHED'
  );

  const getStepProgress = (step?: VolunteerStep) => {
    switch (step) {
      case 'ACCEPTED':
        return 25;
      case 'AT_DONOR':
        return 50;
      case 'IN_TRANSIT':
        return 75;
      case 'ARRIVED_RECIPIENT':
      case 'COMPLETED':
        return 100;
      default:
        return 0;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#11171D] border border-zinc-800">
        <div>
          <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
            <Truck className="w-5 h-5 text-emerald-400" />
            Volunteer Rescue Dispatch Command
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Real-time transport missions connecting donor kitchens directly to homeless shelters and food banks
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
            Active Runs: <strong className="text-emerald-400">{activeMissions.length}</strong>
          </span>
          <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
            Average Run Time: <strong className="text-zinc-100">22 mins</strong>
          </span>
        </div>
      </div>

      {/* Missions Grid */}
      {activeMissions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#11171D] border border-zinc-800 text-zinc-400">
          <Truck className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-zinc-200">No Pending Courier Missions</h3>
          <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
            All current food donations are either picked up directly by shelters or already completed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activeMissions.map((listing, index) => {
            const mission = listing.volunteerDispatch;
            const currentStep = mission?.currentStep;
            const progress = getStepProgress(currentStep);

            return (
              <FadeUp key={listing.id} delay={index * 80} className="h-full">
                <div className="bg-[#11171D] border border-zinc-800/90 rounded-xl p-5 shadow-xl space-y-4 h-full flex flex-col justify-between hover:border-zinc-700 transition-colors">
                  {/* Mission Header */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-zinc-300 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
                      {mission?.missionId || `RUN-${listing.batchCode}`}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-400 font-mono">
                      {listing.servingsCount} Meals ({listing.weightKg} kg)
                    </span>
                  </div>

                  <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-blue-950/70 text-blue-400 border border-blue-800/60">
                    {currentStep ? currentStep.replace('_', ' ') : 'NEEDS VOLUNTEER'}
                  </span>
                </div>

                {/* Listing Title */}
                <div>
                  <h3 className="text-sm font-bold text-zinc-100 mb-1 line-clamp-1">
                    {listing.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono text-[11px] text-orange-400">
                      {listing.storageRequirement === 'HOT_ABOVE_60C' ? 'Hot Holding (>60°C)' : 'Chilled (<4°C)'}
                    </span>
                    <span>•</span>
                    <span>{listing.packaging}</span>
                  </div>
                </div>

                {/* Route Waypoints: Pickup -> Dropoff */}
                <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-900 space-y-3 text-xs">
                  {/* Waypoint 1: Donor */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                      A
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400 font-medium">Pickup (Donor)</span>
                        <a
                          href={`tel:${listing.donor.phone}`}
                          className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-emerald-400"
                        >
                          <PhoneCall className="w-3 h-3" /> Call Dock
                        </a>
                      </div>
                      <div className="font-semibold text-zinc-200 truncate">{listing.donor.name}</div>
                      <div className="text-[11px] text-zinc-500 truncate">{listing.donor.address}</div>
                    </div>
                  </div>

                  {/* Route Line */}
                  <div className="border-l border-dashed border-zinc-700 ml-2.5 h-3"></div>

                  {/* Waypoint 2: Receiver */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                      B
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400 font-medium">Dropoff (Shelter)</span>
                        <span className="text-[11px] text-zinc-500 font-mono">Dock B / Kitchen</span>
                      </div>
                      <div className="font-semibold text-zinc-200 truncate">
                        {listing.claim?.receiverName || 'Community Shelter'}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        Contact: {listing.claim?.contactPerson || 'Shift Supervisor'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                {mission && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>Dispatch Progress</span>
                      <span className="text-emerald-400 font-bold">{progress}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Action Button Workflow */}
                <div className="pt-2 flex items-center gap-2">
                  {!mission ? (
                    <button
                      onClick={() => onUpdateMissionStep(listing.id, 'ACCEPTED')}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Accept Rescue Mission (Start Transport)
                    </button>
                  ) : currentStep === 'ACCEPTED' ? (
                    <button
                      onClick={() => onUpdateMissionStep(listing.id, 'AT_DONOR')}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Mark Arrived at Donor Dock
                    </button>
                  ) : currentStep === 'AT_DONOR' ? (
                    <button
                      onClick={() => onOpenVerification(listing)}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold transition"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verify Temperature & Scan Donor QR
                    </button>
                  ) : currentStep === 'IN_TRANSIT' ? (
                    <button
                      onClick={() => onUpdateMissionStep(listing.id, 'ARRIVED_RECIPIENT')}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Mark Arrived at Shelter Kitchen
                    </button>
                  ) : (
                    <button
                      onClick={() => onOpenVerification(listing)}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Execute Recipient Handshake (PIN / QR)
                    </button>
                  )}
                </div>
              </div>
            </FadeUp>
          );
        })}
        </div>
      )}
    </div>
  );
};
