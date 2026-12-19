import React, { useState, useEffect } from 'react';
import { FoodListing, FoodCategory, SystemStats, VolunteerStep } from './types';
import { INITIAL_LISTINGS } from './data/mockData';
import { Navbar } from './components/Navigation/Navbar';
import { TheJourneySection } from './components/Story/TheJourneySection';
import { RescueRadarMap } from './components/Map/RescueRadarMap';
import { ListingCard } from './components/Listings/ListingCard';
import { CreateListingModal } from './components/Listings/CreateListingModal';
import { ClaimModal } from './components/Claim/ClaimModal';
import { HandshakeModal } from './components/Verification/HandshakeModal';
import { ImpactReceiptModal } from './components/Impact/ImpactReceiptModal';
import { ListingDetailDrawer } from './components/Listings/ListingDetailDrawer';
import { MissionBoard } from './components/Volunteer/MissionBoard';
import { ImpactDashboard } from './components/Analytics/ImpactDashboard';
import { FadeUp } from './components/Common/FadeUp';
import { CookieConsentBanner } from './components/Common/CookieConsentBanner';
import { MobileStickyCta } from './components/Common/MobileStickyCta';
import { PrivacyPolicyModal } from './components/Legal/PrivacyPolicyModal';
import { TermsModal } from './components/Legal/TermsModal';
import { ContactModal } from './components/Contact/ContactModal';
import { NotFoundModal } from './components/Common/NotFoundModal';
import { 
  Search, 
  Flame, 
  Radar, 
  RotateCcw,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Heart
} from 'lucide-react';

export const App: React.FC = () => {
  // Load listings from localStorage or fallback to INITIAL_LISTINGS
  const [listings, setListings] = useState<FoodListing[]>(() => {
    const saved = localStorage.getItem('foodweb_listings_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved listings', e);
      }
    }
    return INITIAL_LISTINGS;
  });

  // Sync back to localStorage
  useEffect(() => {
    localStorage.setItem('foodweb_listings_v1', JSON.stringify(listings));
  }, [listings]);

  // Tab & Role State
  const [activeTab, setActiveTab] = useState<'JOURNEY' | 'DISPATCH' | 'MAP' | 'VOLUNTEER' | 'ANALYTICS'>('JOURNEY');
  const [currentRole, setCurrentRole] = useState<'ALL' | 'DONOR' | 'RECEIVER' | 'VOLUNTEER'>('ALL');

  // Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'ALL'>('ALL');
  const [urgentOnly, setUrgentOnly] = useState(false);

  // Modal & Drawer State
  const [selectedListing, setSelectedListing] = useState<FoodListing | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [claimTarget, setClaimTarget] = useState<FoodListing | null>(null);
  const [handshakeTarget, setHandshakeTarget] = useState<FoodListing | null>(null);
  const [receiptTarget, setReceiptTarget] = useState<FoodListing | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Essential Checklist Modals
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isNotFoundOpen, setIsNotFoundOpen] = useState(false);

  // Dynamic Metrics Calculation - Aligned with Slide 5 "Measure What Matters"
  const completedCount = listings.filter((l) => l.status === 'DELIVERED').length;
  const inProgressCount = listings.filter((l) => l.status === 'CLAIMED' || l.status === 'DISPATCHED').length;

  const totalRescuedMeals = listings
    .filter((l) => l.status === 'DELIVERED' || l.status === 'DISPATCHED' || l.status === 'CLAIMED')
    .reduce((acc, l) => acc + l.servingsCount, 14200);

  const totalKg = listings
    .filter((l) => l.status === 'DELIVERED' || l.status === 'DISPATCHED' || l.status === 'CLAIMED')
    .reduce((acc, l) => acc + l.weightKg, 6100);

  const stats: SystemStats = {
    totalMealsRescued: totalRescuedMeals,
    totalKgDiverted: totalKg,
    pickupsCompleted: 428 + completedCount,
    partnerOrgsCount: 36,
    co2AvertedKg: totalKg * 2.5,
    waterSavedLiters: totalKg * 950,
    activeRescues: inProgressCount + listings.filter((l) => l.status === 'AVAILABLE').length,
  };

  // Handlers
  const handleCreateListing = (newListing: FoodListing) => {
    setListings((prev) => [newListing, ...prev]);
    setSelectedListing(newListing);
    setActiveTab('DISPATCH');
  };

  const handleConfirmClaim = (
    listingId: string,
    receiverName: string,
    contactPerson: string,
    needsVolunteer: boolean
  ) => {
    setListings((prev) =>
      prev.map((item) => {
        if (item.id === listingId) {
          const updated: FoodListing = {
            ...item,
            status: 'CLAIMED',
            claim: {
              id: `claim-${Date.now()}`,
              receiverName,
              receiverType: 'COMMUNITY_KITCHEN',
              claimedAt: new Date().toISOString(),
              contactPerson,
              deliveryNeeded: needsVolunteer,
            },
            auditTrail: [
              ...item.auditTrail,
              {
                id: `aud-${Date.now()}`,
                timestamp: new Date().toISOString(),
                action: 'CLAIMED_BY_RECEIVER',
                actor: receiverName,
                verified: true,
              },
            ],
          };

          if (!needsVolunteer) {
            updated.volunteerDispatch = {
              missionId: `DIRECT-${item.batchCode}`,
              volunteerId: 'agency-driver',
              volunteerName: `${receiverName} (Agency Fleet)`,
              volunteerPhone: contactPerson,
              vehicleType: 'VAN_REFRIGERATED',
              currentStep: 'IN_TRANSIT',
            };
          }
          return updated;
        }
        return item;
      })
    );
  };

  const handleUpdateMissionStep = (listingId: string, nextStep: VolunteerStep) => {
    setListings((prev) =>
      prev.map((item) => {
        if (item.id === listingId) {
          const updatedDispatch = item.volunteerDispatch
            ? { ...item.volunteerDispatch, currentStep: nextStep }
            : {
                missionId: `RUN-${item.batchCode}`,
                volunteerId: 'vol-you',
                volunteerName: 'You (Verified Volunteer Hero)',
                volunteerPhone: '+1 (555) 700-1122',
                vehicleType: 'CAR' as const,
                currentStep: nextStep,
              };

          return {
            ...item,
            status: nextStep === 'COMPLETED' ? 'DELIVERED' : 'DISPATCHED',
            volunteerDispatch: updatedDispatch,
            auditTrail: [
              ...item.auditTrail,
              {
                id: `aud-${Date.now()}`,
                timestamp: new Date().toISOString(),
                action: `VOLUNTEER_${nextStep}`,
                actor: updatedDispatch.volunteerName,
                verified: true,
              },
            ],
          };
        }
        return item;
      })
    );
  };

  const handleCompleteHandshake = (
    listingId: string,
    loggedTemp: number,
    receiverNotes: string
  ) => {
    setListings((prev) =>
      prev.map((item) => {
        if (item.id === listingId) {
          return {
            ...item,
            status: 'DELIVERED',
            volunteerDispatch: item.volunteerDispatch
              ? {
                  ...item.volunteerDispatch,
                  currentStep: 'COMPLETED',
                  deliveredAt: new Date().toISOString(),
                  tempVerifiedAtPickup: loggedTemp,
                }
              : undefined,
            auditTrail: [
              ...item.auditTrail,
              {
                id: `aud-${Date.now()}`,
                timestamp: new Date().toISOString(),
                action: 'FOOD_TRANSFERRED_VERIFIED',
                actor: `Verified Handshake (Temp: ${loggedTemp}°C logged. Note: ${receiverNotes})`,
                verified: true,
              },
            ],
          };
        }
        return item;
      })
    );
  };

  const handleResetData = () => {
    localStorage.removeItem('foodweb_listings_v1');
    setListings(INITIAL_LISTINGS);
    setSelectedListing(null);
  };

  // Filter listings
  const filteredListings = listings.filter((item) => {
    if (currentRole === 'DONOR' && item.status !== 'AVAILABLE') return false;
    if (currentRole === 'VOLUNTEER' && item.status !== 'CLAIMED' && item.status !== 'DISPATCHED')
      return false;

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDonor = item.donor.name.toLowerCase().includes(q);
      const matchBatch = item.batchCode.toLowerCase().includes(q);
      if (!matchTitle && !matchDonor && !matchBatch) return false;
    }

    if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;

    if (urgentOnly) {
      const diffMs = new Date(item.expiresAt).getTime() - Date.now();
      if (diffMs > 90 * 60 * 1000 || diffMs <= 0) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-[#0B0F12] text-zinc-100 flex flex-col font-sans pb-16 md:pb-0">
      {/* Navbar */}
      <Navbar
        stats={stats}
        currentRole={currentRole}
        onChangeRole={setCurrentRole}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* TAB 0: LANDING PAGE & THE JOURNEY */}
        {activeTab === 'JOURNEY' && (
          <TheJourneySection
            stats={stats}
            recentListings={listings.filter((l) => l.status === 'AVAILABLE')}
            onOpenCreateModal={() => setIsCreateModalOpen(true)}
            onGoToLiveFeed={() => setActiveTab('DISPATCH')}
            onSelectListing={(l) => {
              setSelectedListing(l);
              setIsDetailOpen(true);
            }}
            onOpenContact={() => setIsContactOpen(true)}
          />
        )}

        {/* TAB 1: SURPLUS LIVE FEED & RADAR SPLIT VIEW */}
        {activeTab === 'DISPATCH' && (
          <div className="space-y-5">
            {/* Control & Search Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 rounded-2xl bg-[#11171D] border border-zinc-800">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by food item, batch code, or donor..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs py-1">
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition ${
                    selectedCategory === 'ALL'
                      ? 'bg-zinc-800 text-zinc-100 font-bold border border-zinc-700'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  All Food ({listings.length})
                </button>
                <button
                  onClick={() => setSelectedCategory('COOKED_MEALS')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition ${
                    selectedCategory === 'COOKED_MEALS'
                      ? 'bg-orange-950 text-orange-400 font-bold border border-orange-800'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  🍱 Cooked Meals
                </button>
                <button
                  onClick={() => setSelectedCategory('BAKERY_BREAD')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition ${
                    selectedCategory === 'BAKERY_BREAD'
                      ? 'bg-amber-950 text-amber-400 font-bold border border-amber-800'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  🥖 Bakery
                </button>
                <button
                  onClick={() => setSelectedCategory('PRODUCE')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition ${
                    selectedCategory === 'PRODUCE'
                      ? 'bg-emerald-950 text-emerald-400 font-bold border border-emerald-800'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  🥬 Produce
                </button>
                <button
                  onClick={() => setSelectedCategory('DAIRY_PERISHABLE')}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition ${
                    selectedCategory === 'DAIRY_PERISHABLE'
                      ? 'bg-cyan-950 text-cyan-400 font-bold border border-cyan-800'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  🥛 Dairy
                </button>
              </div>

              {/* Fast Urgency Toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUrgentOnly(!urgentOnly)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono border transition ${
                    urgentOnly
                      ? 'bg-red-950/80 text-red-300 border-red-700 font-bold'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 text-red-400" />
                  Urgent (&lt;90m)
                </button>

                <button
                  onClick={handleResetData}
                  title="Reset Demo Data"
                  className="p-1.5 rounded-lg bg-zinc-950 text-zinc-500 hover:text-zinc-300 border border-zinc-800"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Split Screen Layout: Listings Grid on Left, Sticky Radar Map on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Listings Feed (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between text-xs text-zinc-400 font-mono px-1">
                  <span>Displaying {filteredListings.length} Active Surplus Allocations</span>
                  <span>Sorted by Urgency & Distance</span>
                </div>

                {filteredListings.length === 0 ? (
                  <div className="p-12 text-center rounded-2xl bg-[#11171D] border border-zinc-800 text-zinc-400 space-y-3">
                    <p className="text-sm text-zinc-300">No surplus items match your current filter.</p>
                    <button
                      onClick={() => {
                        setSelectedCategory('ALL');
                        setSearchTerm('');
                        setUrgentOnly(false);
                      }}
                      className="px-4 py-1.5 rounded-lg bg-zinc-800 text-zinc-200 text-xs font-mono"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredListings.map((item, index) => (
                      <FadeUp key={item.id} delay={index * 50}>
                        <ListingCard
                          listing={item}
                          onSelect={(l) => {
                            setSelectedListing(l);
                            setIsDetailOpen(true);
                          }}
                          onClaim={(l) => setClaimTarget(l)}
                          onOpenVerification={(l) => setHandshakeTarget(l)}
                          userRole={currentRole}
                        />
                      </FadeUp>
                    ))}
                  </div>
                )}
              </div>

              {/* Interactive Radar Map (5 cols) */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
                <div className="flex items-center justify-between text-xs text-zinc-400 font-mono px-1">
                  <span className="flex items-center gap-1.5 text-zinc-200 font-semibold">
                    <Radar className="w-3.5 h-3.5 text-emerald-400" /> Live Geo Radar
                  </span>
                  <span>Metropolitan Area</span>
                </div>

                <div className="h-[560px]">
                  <RescueRadarMap
                    listings={filteredListings}
                    selectedListing={selectedListing}
                    onSelectListing={(l) => {
                      setSelectedListing(l);
                      setIsDetailOpen(true);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FULL RADAR MAP VIEW */}
        {activeTab === 'MAP' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#11171D] border border-zinc-800">
              <div>
                <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <Radar className="w-5 h-5 text-emerald-400" /> Full-Screen Dispatch Radar
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Visualizing active surplus nodes, carrier routes, and receiving soup kitchens across the metropolitan area
                </p>
              </div>
            </div>
            <div className="h-[700px]">
              <RescueRadarMap
                listings={listings}
                selectedListing={selectedListing}
                onSelectListing={(l) => {
                  setSelectedListing(l);
                  setIsDetailOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {/* TAB 3: VOLUNTEER MISSION CONTROL */}
        {activeTab === 'VOLUNTEER' && (
          <MissionBoard
            listings={listings}
            onUpdateMissionStep={handleUpdateMissionStep}
            onSelectListing={(l) => {
              setSelectedListing(l);
              setIsDetailOpen(true);
            }}
            onOpenVerification={(l) => setHandshakeTarget(l)}
          />
        )}

        {/* TAB 4: IMPACT & TAX ESG */}
        {activeTab === 'ANALYTICS' && (
          <ImpactDashboard
            stats={stats}
            listings={listings}
            onOpenReceipt={(l) => setReceiptTarget(l)}
          />
        )}
      </main>

      {/* Production 4-Column Footer */}
      <footer className="mt-20 border-t border-zinc-800/80 bg-zinc-950/90 py-12 px-6 text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-black font-black text-xs">
                🍽
              </div>
              <span className="font-extrabold text-base tracking-wider text-zinc-100 font-mono">
                RESCUE <span className="text-emerald-400">THE PLATE</span>
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Surplus food. Shared with purpose. Connecting food donors with verified NGOs to turn edible surplus into warm meals, not waste.
            </p>
            <div className="text-[11px] font-mono text-emerald-400 font-bold">
              LET'S MAKE EVERY PLATE COUNT
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-bold">
              Platform Modules
            </h4>
            <ul className="space-y-1.5 text-zinc-400 text-[11px]">
              <li>
                <button onClick={() => setActiveTab('JOURNEY')} className="hover:text-emerald-400 transition">
                  The Journey & The Gap
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('DISPATCH')} className="hover:text-emerald-400 transition">
                  Surplus Live Feed
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('MAP')} className="hover:text-emerald-400 transition">
                  Geo Dispatch Radar Map
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('VOLUNTEER')} className="hover:text-emerald-400 transition">
                  Volunteer Rescue Runs
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ANALYTICS')} className="hover:text-emerald-400 transition">
                  Impact & CSR Tax Hub (₹)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Trust & Legal Standards */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-bold">
              Trust & Legal Framework
            </h4>
            <ul className="space-y-1.5 text-zinc-400 text-[11px]">
              <li>
                <button onClick={() => setIsPrivacyOpen(true)} className="hover:text-emerald-400 transition flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => setIsTermsOpen(true)} className="hover:text-emerald-400 transition">
                  Terms of Service & Food Charter
                </button>
              </li>
              <li>
                <span className="text-zinc-500">Good Samaritan Statutory Immunity</span>
              </li>
              <li>
                <span className="text-zinc-500">Section 80G & CSR Schedule VII</span>
              </li>
              <li>
                <button onClick={() => setIsNotFoundOpen(true)} className="hover:text-zinc-300 transition text-zinc-500">
                  System 404 Route Test
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Team Credits */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-bold">
              Contact & Support
            </h4>
            <div className="space-y-1.5 text-zinc-400 text-[11px]">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Indiranagar Community Food Hub</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+91 (080) 4920-1100 (24/7 Helpline)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>contact@rescuetheplate.org</span>
              </div>
              <button
                onClick={() => setIsContactOpen(true)}
                className="mt-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-zinc-800 font-mono text-[11px] font-semibold transition"
              >
                Inquire / Partner Onboarding
              </button>
            </div>

            <div className="pt-2 text-[10px] text-zinc-500 border-t border-zinc-900 mt-2">
              Built by: <strong className="text-zinc-300">Akshaya • Varshini • Ayngaran • Vishwanth</strong>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA Bar */}
      <MobileStickyCta
        onOpenCreate={() => setIsCreateModalOpen(true)}
        onGoToFeed={() => setActiveTab('DISPATCH')}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Cookie Consent Banner */}
      <CookieConsentBanner />

      {/* MODALS & DRAWERS */}
      <CreateListingModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateListing}
      />

      <ClaimModal
        listing={claimTarget}
        isOpen={!!claimTarget}
        onClose={() => setClaimTarget(null)}
        onConfirmClaim={handleConfirmClaim}
      />

      <HandshakeModal
        listing={handshakeTarget}
        isOpen={!!handshakeTarget}
        onClose={() => setHandshakeTarget(null)}
        onCompleteHandshake={handleCompleteHandshake}
        onOpenReceipt={(l) => {
          setHandshakeTarget(null);
          setReceiptTarget(l);
        }}
      />

      <ImpactReceiptModal
        listing={receiptTarget}
        isOpen={!!receiptTarget}
        onClose={() => setReceiptTarget(null)}
      />

      <ListingDetailDrawer
        listing={selectedListing}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onClaim={(l) => setClaimTarget(l)}
        onOpenVerification={(l) => setHandshakeTarget(l)}
        onOpenReceipt={(l) => setReceiptTarget(l)}
      />

      {/* Checklist Modals */}
      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <NotFoundModal
        isOpen={isNotFoundOpen}
        onClose={() => setIsNotFoundOpen(false)}
        onGoHome={() => setActiveTab('JOURNEY')}
      />
    </div>
  );
};
