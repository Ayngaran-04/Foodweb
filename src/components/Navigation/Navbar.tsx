import React from 'react';
import { 
  Plus, 
  Leaf, 
  Users, 
  Scale, 
  Truck, 
  Radar,
  Compass,
  FileText,
  CheckCircle2
} from 'lucide-react';
import { SystemStats } from '../../types';

interface NavbarProps {
  stats: SystemStats;
  currentRole: 'ALL' | 'DONOR' | 'RECEIVER' | 'VOLUNTEER';
  onChangeRole: (role: 'ALL' | 'DONOR' | 'RECEIVER' | 'VOLUNTEER') => void;
  onOpenCreateModal: () => void;
  activeTab: 'JOURNEY' | 'DISPATCH' | 'MAP' | 'VOLUNTEER' | 'ANALYTICS';
  onSelectTab: (tab: 'JOURNEY' | 'DISPATCH' | 'MAP' | 'VOLUNTEER' | 'ANALYTICS') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  stats,
  currentRole,
  onChangeRole,
  onOpenCreateModal,
  activeTab,
  onSelectTab,
}) => {
  return (
    <header className="sticky top-0 z-[1100] bg-[#0A0E12]/95 backdrop-blur-md border-b border-zinc-800/80">
      {/* Top Utility Ribbon - Slide 05 "Measure What Matters" */}
      <div className="hidden lg:flex items-center justify-between px-6 py-1.5 bg-zinc-950/70 border-b border-zinc-900 text-[11px] font-mono text-zinc-400">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            NETWORK STATUS: <strong className="text-emerald-400 font-bold">ACTIVE DISPATCH</strong>
          </span>
          <span className="text-zinc-600">|</span>
          <span className="flex items-center gap-1.5">
            <Scale className="w-3 h-3 text-emerald-400" />
            kg Rescued: <strong className="text-zinc-100">{stats.totalKgDiverted.toLocaleString()} kg</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-teal-400" />
            Pickups Completed: <strong className="text-zinc-100">{stats.pickupsCompleted.toLocaleString()}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-orange-400" />
            Partner NGOs: <strong className="text-zinc-100">{stats.partnerOrgsCount}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <Leaf className="w-3 h-3 text-emerald-400" />
            Meals Redirected: <strong className="text-emerald-400">{stats.totalMealsRescued.toLocaleString()}</strong>
          </span>
        </div>

        <div className="flex items-center gap-3 text-zinc-500">
          <span>By Akshaya • Varshini • Ayngaran • Vishwanth</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => onSelectTab('JOURNEY')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-black font-black text-sm tracking-tighter shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform">
              🍽
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-wider text-zinc-100 font-mono">
                  RESCUE <span className="text-emerald-400">THE PLATE</span>
                </span>
                <span className="hidden sm:inline-block text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                  LIVE
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 hidden sm:block truncate">
                Surplus food. Shared with purpose.
              </p>
            </div>
          </button>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800/80 text-xs font-medium">
            <button
              onClick={() => onSelectTab('JOURNEY')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'JOURNEY'
                  ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm text-emerald-400'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              The Journey & Gap
            </button>
            <button
              onClick={() => onSelectTab('DISPATCH')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'DISPATCH'
                  ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Radar className="w-3.5 h-3.5 text-emerald-400" />
              Live Surplus Feed
            </button>
            <button
              onClick={() => onSelectTab('VOLUNTEER')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'VOLUNTEER'
                  ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Truck className="w-3.5 h-3.5 text-blue-400" />
              Volunteer Runs
            </button>
            <button
              onClick={() => onSelectTab('ANALYTICS')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'ANALYTICS'
                  ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              Impact & Tax ESG
            </button>
          </nav>
        </div>

        {/* Right Section: Role Simulator & Action Button */}
        <div className="flex items-center gap-3">
          {/* Stakeholder Role Switcher */}
          <div className="hidden sm:flex items-center gap-1 bg-zinc-950/80 px-2 py-1 rounded-xl border border-zinc-800 text-xs">
            <span className="text-[10px] font-mono text-zinc-500 uppercase mr-1">Role:</span>
            {(['ALL', 'DONOR', 'RECEIVER', 'VOLUNTEER'] as const).map((r) => (
              <button
                key={r}
                onClick={() => onChangeRole(r)}
                className={`px-2 py-0.5 rounded font-mono text-[11px] transition ${
                  currentRole === r
                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800 font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {r === 'ALL' ? 'Commander' : r}
              </button>
            ))}
          </div>

          {/* Quick Publish Surplus Button */}
          <button
            onClick={onOpenCreateModal}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-950 transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Post Surplus</span>
            <span className="sm:hidden">Post</span>
          </button>
        </div>
      </div>
    </header>
  );
};
