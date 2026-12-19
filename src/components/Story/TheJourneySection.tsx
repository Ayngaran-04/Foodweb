import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Heart, 
  UtensilsCrossed, 
  Building2, 
  Store, 
  Home, 
  CalendarDays, 
  Users, 
  Zap,
  ChevronDown,
  Quote,
  Flame,
  Truck,
  IndianRupee,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { FoodListing, SystemStats } from '../../types';
import { FadeUp } from '../Common/FadeUp';

interface TheJourneySectionProps {
  stats: SystemStats;
  recentListings: FoodListing[];
  onOpenCreateModal: () => void;
  onGoToLiveFeed: () => void;
  onSelectListing: (listing: FoodListing) => void;
  onOpenContact: () => void;
}

export const TheJourneySection: React.FC<TheJourneySectionProps> = ({
  stats,
  recentListings,
  onOpenCreateModal,
  onGoToLiveFeed,
  onSelectListing,
  onOpenContact,
}) => {
  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'Is donating surplus food legally protected from liability?',
      a: 'Yes. Donors offering edible surplus in good faith to charitable NGOs are protected from civil and criminal liability under statutory Good Samaritan food donation frameworks. Rescue the Plate reinforces this with mandatory hygiene declarations and temperature verification logs.'
    },
    {
      q: 'What types of food are accepted for rescue?',
      a: 'We accept prepared banquet buffets, cooked meals held at safe temperatures (>60°C), bakery surpluses, fresh fruits and produce crates, sealed dairy products (<4°C), and unopened packaged pantry goods. Spoiled, compromised, or alcohol-containing items are strictly prohibited.'
    },
    {
      q: 'How does pickup logistics work if our kitchen cannot deliver?',
      a: 'When an NGO claims a food batch, they can choose between picking it up with their own agency van or requesting a verified FoodWeb Volunteer Courier. When requested, nearby volunteer drivers are dispatched with turn-by-turn route directions and thermal storage boxes.'
    },
    {
      q: 'Can corporate donors claim tax deductions for donated food?',
      a: 'Yes. Each verified transfer automatically generates an official Section 80G / CSR Schedule VII compliant Surplus Transfer Certificate with itemized weights, fair market valuations (₹65/meal standard), and carbon avoidance metrics for corporate ESG filing.'
    }
  ];

  return (
    <div className="space-y-20 py-4">
      {/* 1. HERO SECTION: Above the Fold Powerhouse */}
      <FadeUp delay={0}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#131B24] via-[#0F151B] to-[#0A0E12] border border-zinc-800 p-8 sm:p-14 shadow-2xl">
          {/* Subtle ambient lighting */}
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-xs font-mono text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-bold">A SMARTER FOOD-SHARING IDEA</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400">FOOD WASTE × FOOD SECURITY</span>
            </div>

            <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              RESCUE <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">THE PLATE</span>
            </h1>

            <p className="text-xl sm:text-2xl text-zinc-200 font-semibold leading-relaxed">
              Surplus food. Shared with purpose.
            </p>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
              Connecting commercial donors, caterers, and households with verified local NGOs to turn edible surplus into nutritious meals, not waste. Faster, clearer, and safer before food spoils.
            </p>

            {/* CTAs Above the Fold */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenCreateModal}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/80 transition active:scale-95 hover:-translate-y-0.5 duration-200"
              >
                <UtensilsCrossed className="w-4 h-4" />
                Donate Surplus Food
              </button>
              <button
                onClick={onGoToLiveFeed}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-700/80 font-bold text-sm transition hover:-translate-y-0.5 duration-200"
              >
                Claim as an NGO / Kitchen <ArrowRight className="w-4 h-4 text-emerald-400" />
              </button>
              <button
                onClick={onOpenContact}
                className="px-5 py-3.5 rounded-xl text-zinc-400 hover:text-zinc-200 text-xs font-semibold underline underline-offset-4 transition"
              >
                Become a Partner
              </button>
            </div>

            {/* Live Trust Metrics Ribbon (Above the Fold) */}
            <div className="pt-8 border-t border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div>
                <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400">
                  {stats.totalMealsRescued.toLocaleString('en-IN')}+
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">Meals Nourished</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black font-mono text-teal-400">
                  {stats.totalKgDiverted.toLocaleString('en-IN')} kg
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">Diverted from Landfills</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black font-mono text-orange-400">
                  {stats.pickupsCompleted.toLocaleString('en-IN')}+
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">Pickups Completed</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black font-mono text-amber-400">
                  ₹{((stats.totalMealsRescued * 65) / 100000).toFixed(1)} Lakhs+
                </div>
                <div className="text-[11px] text-zinc-400 font-medium mt-0.5">Charitable Value (₹)</div>
              </div>
            </div>

            {/* Slide 6 Founding Team Credits */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
              <div>
                Architecture by: <span className="text-zinc-300 font-semibold">Akshaya • Varshini • Ayngaran • Vishwanth</span>
              </div>
              <div className="text-emerald-400 font-bold tracking-wider">
                LET'S MAKE EVERY PLATE COUNT
              </div>
            </div>
          </div>
        </div>
      </FadeUp>

      {/* 2. LIVE SURPLUS TICKER TEASER: Show Real Available Food Right on the Landing Page! */}
      <section className="space-y-4">
        <FadeUp delay={50}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                ACTIVE FOOD RADAR SIGNALS
              </span>
              <h2 className="text-2xl font-bold text-zinc-100 mt-0.5">
                Surplus Food Ready For Rescue Right Now
              </h2>
            </div>
            <button
              onClick={onGoToLiveFeed}
              className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 self-start sm:self-auto"
            >
              View Full Interactive Dispatch Radar ({stats.activeRescues} batches) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {recentListings.slice(0, 3).map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 80} className="h-full">
              <div 
                onClick={() => onSelectListing(item)}
                className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 hover:border-emerald-500/60 transition-all duration-300 h-full flex flex-col justify-between space-y-4 cursor-pointer hover:-translate-y-1 group shadow-lg"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] font-bold text-zinc-400 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
                      {item.batchCode}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-mono text-orange-400 font-semibold bg-orange-950/40 px-2 py-0.5 rounded border border-orange-900/60">
                      <Clock className="w-3 h-3" /> Safe Window Active
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors line-clamp-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-zinc-400 line-clamp-1">
                    {item.donor.name} • {item.donor.address}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                  <div className="text-zinc-300">
                    <strong className="text-emerald-400 font-bold">{item.servingsCount}</strong> portions ({item.weightKg} kg)
                  </div>
                  <span className="text-emerald-400 group-hover:underline text-[11px] flex items-center gap-1">
                    Inspect & Claim <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* 3. 01 / THE GAP: Two Realities. One Broken Connection */}
      <section className="space-y-6">
        <FadeUp delay={50}>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
                01 / THE GAP
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100 mt-0.5">
                Two Realities. One Broken Connection.
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">SURPLUS × NEED</span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 leading-relaxed">
            Edible food is often discarded while people nearby may not have reliable access to nutritious meals. Rescue the Plate provides the missing operational link.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {/* Reality 1: Surplus Food */}
          <FadeUp delay={100} className="h-full">
            <div className="p-6 rounded-2xl bg-[#11171D] border border-orange-900/30 relative space-y-4 h-full flex flex-col justify-between hover:border-orange-500/40 transition-colors duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center font-bold">
                  ↘
                </div>
                <div>
                  <div className="text-xs font-mono font-semibold text-orange-400 uppercase tracking-wider">
                    Reality 01
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 mt-1">SURPLUS FOOD</h3>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Good food can go unused before its safe consumption window closes.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-4">
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <Store className="w-3.5 h-3.5 text-orange-400" /> Restaurants
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-orange-400" /> Supermarkets
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <Home className="w-3.5 h-3.5 text-orange-400" /> Households
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <CalendarDays className="w-3.5 h-3.5 text-orange-400" /> Events
                </div>
              </div>
            </div>
          </FadeUp>

          {/* The Bridge (Rescue the Plate) */}
          <FadeUp delay={200} className="h-full">
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#13201B] to-[#0E1714] border border-emerald-500/40 relative flex flex-col justify-between space-y-4 text-center h-full hover:border-emerald-400 transition-colors duration-300 shadow-xl shadow-emerald-950/30">
              <div className="space-y-3">
                <div className="w-11 h-11 mx-auto rounded-full bg-emerald-500 text-black flex items-center justify-center font-black text-sm shadow-lg shadow-emerald-950">
                  ⚡
                </div>
                <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  The Missing Link
                </div>
                <h3 className="text-lg font-bold text-zinc-100">RESCUE THE PLATE</h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  A simple digital bridge from extra food to extra care. Real-time matching by location, quantity, and urgency.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-xs font-mono text-emerald-300">
                Goal: Make redistribution faster, clearer and safer — before food is wasted.
              </div>
            </div>
          </FadeUp>

          {/* Reality 2: Community Need */}
          <FadeUp delay={300} className="h-full">
            <div className="p-6 rounded-2xl bg-[#11171D] border border-teal-900/30 relative space-y-4 h-full flex flex-col justify-between hover:border-teal-500/40 transition-colors duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center font-bold">
                  ♡
                </div>
                <div>
                  <div className="text-xs font-mono font-semibold text-teal-400 uppercase tracking-wider">
                    Reality 02
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 mt-1">COMMUNITY NEED</h3>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Nutritious meals are urgently needed by shelters and vulnerable individuals.
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs font-mono pt-4">
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5 text-teal-400" /> Verified NGOs & Shelters
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-teal-400" /> Community Soup Kitchens
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-300 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" /> Vulnerable Communities
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 4. 03 / THE JOURNEY: 4 Practical Steps */}
      <section className="space-y-6 pt-6 border-t border-zinc-800">
        <FadeUp delay={50}>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
                03 / THE JOURNEY
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100 mt-0.5">
                From Listing to Local Impact
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">4 PRACTICAL PHASES</span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 leading-relaxed">
            A clear four-step flow keeps the process practical for busy donors and NGO teams.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {/* Step 1: POST */}
          <FadeUp delay={100} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 hover:border-emerald-500/50 transition-all duration-300 space-y-3 relative group h-full flex flex-col justify-between hover:-translate-y-1">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-emerald-500">01</span>
                  <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                    DONOR
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  POST
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Donor enters food type, quantity, safe expiry window and pickup dock location.
                </p>
              </div>
              <div className="pt-2 text-[11px] font-mono text-emerald-400 flex items-center gap-1 border-t border-zinc-900">
                <Clock className="w-3.5 h-3.5" /> 15-second entry
              </div>
            </div>
          </FadeUp>

          {/* Step 2: MATCH */}
          <FadeUp delay={200} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 hover:border-teal-500/50 transition-all duration-300 space-y-3 relative group h-full flex flex-col justify-between hover:-translate-y-1">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-teal-400">02</span>
                  <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                    PLATFORM
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-100 group-hover:text-teal-400 transition-colors">
                  MATCH
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Nearby verified NGOs receive instant alerts based on need, capacity and proximity.
                </p>
              </div>
              <div className="pt-2 text-[11px] font-mono text-teal-400 flex items-center gap-1 border-t border-zinc-900">
                <Zap className="w-3.5 h-3.5" /> Geo-radar dispatch
              </div>
            </div>
          </FadeUp>

          {/* Step 3: CONFIRM */}
          <FadeUp delay={300} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 hover:border-amber-500/50 transition-all duration-300 space-y-3 relative group h-full flex flex-col justify-between hover:-translate-y-1">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-amber-400">03</span>
                  <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                    NGO / COURIER
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                  CONFIRM
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  An NGO accepts the offer and confirms collection within the strict safe window.
                </p>
              </div>
              <div className="pt-2 text-[11px] font-mono text-amber-400 flex items-center gap-1 border-t border-zinc-900">
                <CheckCircle2 className="w-3.5 h-3.5" /> Locked reservation
              </div>
            </div>
          </FadeUp>

          {/* Step 4: REDISTRIBUTE */}
          <FadeUp delay={400} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 hover:border-indigo-500/50 transition-all duration-300 space-y-3 relative group h-full flex flex-col justify-between hover:-translate-y-1">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-indigo-400">04</span>
                  <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                    COMMUNITY
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-100 group-hover:text-indigo-400 transition-colors">
                  REDISTRIBUTE
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Food is collected and shared with the community; status is marked complete with QR handshake.
                </p>
              </div>
              <div className="pt-2 text-[11px] font-mono text-indigo-400 flex items-center gap-1 border-t border-zinc-900">
                <ShieldCheck className="w-3.5 h-3.5" /> Handshake verified
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Safety First Banner */}
        <FadeUp delay={450}>
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 flex items-center gap-3 text-xs text-zinc-300">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <strong className="text-amber-400 font-semibold">SAFETY FIRST: </strong>
              Only suitable food, clear time limits, and agreed handling rules should be accepted. Certified under Good Samaritan food safety protocols.
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 5. 04 / WHY IT MATTERS: The Impact */}
      <section className="space-y-6 pt-6 border-t border-zinc-800">
        <FadeUp delay={50}>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
                04 / WHY IT MATTERS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100 mt-0.5">
                Not Just Less Waste. More Connection.
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">MEASURE WHAT MATTERS</span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 leading-relaxed">
            The unique value is coordination: the right food, to the right organisation, at the right time.
          </p>
        </FadeUp>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <FadeUp delay={100} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 space-y-2 h-full hover:border-emerald-500/40 transition-colors">
              <div className="text-xs font-mono font-bold text-emerald-400">01 / DESTINATION</div>
              <h3 className="text-base font-bold text-zinc-100">LESS WASTE</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Edible surplus gets a clear next destination instead of rotting in municipal landfills.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={200} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 space-y-2 h-full hover:border-teal-500/40 transition-colors">
              <div className="text-xs font-mono font-bold text-teal-400">02 / PROXIMITY</div>
              <h3 className="text-base font-bold text-zinc-100">FASTER MATCHING</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Location and live expiry timers help reduce missed pickups and eliminate food spoilage.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={300} className="h-full">
            <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800 space-y-2 h-full hover:border-orange-500/40 transition-colors">
              <div className="text-xs font-mono font-bold text-orange-400">03 / ACCOUNTABILITY</div>
              <h3 className="text-base font-bold text-zinc-100">VISIBLE IMPACT</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Track meals redirected, food rescued, and partner organizations with verifiable audit logs.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 6. REAL COMMUNITY TESTIMONIALS & TRUST PROOF */}
      <section className="space-y-6 pt-6 border-t border-zinc-800">
        <FadeUp delay={50}>
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
              COMMUNITY VOICES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
              Trusted By Kitchens & Shelters
            </h2>
            <p className="text-xs text-zinc-400">
              Real stories of food redirected to nourish real communities.
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <FadeUp delay={100} className="h-full">
            <div className="p-6 rounded-2xl bg-[#11171D] border border-zinc-800/80 space-y-4 h-full flex flex-col justify-between">
              <Quote className="w-6 h-6 text-emerald-500/40" />
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                "After our banquet events, we often had 60 to 80 high-grade cooked meals that would end up in bins. Rescue the Plate allows us to log it in 15 seconds, and an NGO driver collects it before closing time."
              </p>
              <div className="pt-3 border-t border-zinc-800 text-xs">
                <div className="font-bold text-zinc-100">Executive Chef Marco</div>
                <div className="text-[11px] text-zinc-500">Grand Hyatt Executive Catering</div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={200} className="h-full">
            <div className="p-6 rounded-2xl bg-[#11171D] border border-zinc-800/80 space-y-4 h-full flex flex-col justify-between">
              <Quote className="w-6 h-6 text-teal-500/40" />
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                "Our community kitchen serves over 200 vulnerable families every night. Getting alerts for wholesome surplus food from nearby grocers and hotels directly supplements our pantry with zero bureaucracy."
              </p>
              <div className="pt-3 border-t border-zinc-800 text-xs">
                <div className="font-bold text-zinc-100">Director Sarah Jenkins</div>
                <div className="text-[11px] text-zinc-500">St. Vincent de Paul Community Dining Room</div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={300} className="h-full">
            <div className="p-6 rounded-2xl bg-[#11171D] border border-zinc-800/80 space-y-4 h-full flex flex-col justify-between">
              <Quote className="w-6 h-6 text-orange-500/40" />
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                "As a volunteer courier, I can do a 20-minute run on my way home from college, pick up freshly packaged food, verify the temperature, and deliver it straight to the shelter kitchen."
              </p>
              <div className="pt-3 border-t border-zinc-800 text-xs">
                <div className="font-bold text-zinc-100">Alex Thorne</div>
                <div className="text-[11px] text-zinc-500">Verified Volunteer Hero (42 Rescues)</div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="space-y-6 pt-6 border-t border-zinc-800">
        <FadeUp delay={50}>
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" /> FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
              Clear, Safe & Transparent
            </h2>
            <p className="text-xs text-zinc-400">
              Everything you need to know about food safety, tax deductions, and logistics.
            </p>
          </div>
        </FadeUp>

        <div className="max-w-3xl mx-auto space-y-3 pt-2">
          {faqs.map((faq, idx) => (
            <FadeUp key={idx} delay={idx * 60}>
              <div className="rounded-2xl bg-[#11171D] border border-zinc-800/80 overflow-hidden transition-colors hover:border-zinc-700">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-zinc-100 focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ml-2 ${
                      openFaq === idx ? 'rotate-180 text-emerald-400' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs text-zinc-400 leading-relaxed border-t border-zinc-900 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* 8. FINAL HIGH-IMPACT CALL TO ACTION BANNER */}
      <FadeUp delay={100}>
        <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-[#11241B] to-[#0D1814] border border-emerald-500/40 p-8 sm:p-12 text-center space-y-5 shadow-2xl">
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/30">
            JOIN THE FOOD RESCUE MOVEMENT
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Make Every Plate Count.
          </h2>

          <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Whether you operate a restaurant, supermarket, or community kitchen, your surplus can nourish someone in need today.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenCreateModal}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-xl transition active:scale-95"
            >
              <UtensilsCrossed className="w-4 h-4" />
              Post Surplus Food Now
            </button>
            <button
              onClick={onOpenContact}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-bold text-xs sm:text-sm transition"
            >
              Register Your NGO / Shelter
            </button>
          </div>
        </div>
      </FadeUp>
    </div>
  );
};
