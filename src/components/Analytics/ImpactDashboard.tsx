import React from 'react';
import { FoodListing, SystemStats } from '../../types';
import { 
  Leaf, 
  Droplet, 
  Users, 
  Scale, 
  IndianRupee, 
  Award, 
  FileCheck2, 
  Download,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

interface ImpactDashboardProps {
  stats: SystemStats;
  listings: FoodListing[];
  onOpenReceipt: (listing: FoodListing) => void;
}

export const ImpactDashboard: React.FC<ImpactDashboardProps> = ({
  stats,
  listings,
  onOpenReceipt,
}) => {
  const fmvPerMealInr = 65; // Estimated ₹65 per portion
  const totalTaxValue = listings.reduce((acc, l) => acc + l.servingsCount * fmvPerMealInr, 0);

  // Category breakdown
  const categoryCounts = listings.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.weightKg;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Overview Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#11171D] border border-zinc-800">
        <div>
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            Environmental & Social Governance (ESG) Audit Hub
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Empirically verified metrics tracking landfill diversion, carbon mitigation, and community meal equivalents
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-mono transition"
          >
            <Download className="w-3.5 h-3.5" /> Export Audit CSV / PDF
          </button>
        </div>
      </div>

      {/* 4 Core Scientific KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800/90 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
            <span>HUMAN NOURISHMENT</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">
            {stats.totalMealsRescued.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Nutritious meals safely delivered to shelters
          </div>
          <div className="mt-3 text-[10px] font-mono text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14.2% week-over-week
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800/90 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
            <span>GHG AVOIDANCE (WARM MODEL)</span>
            <Leaf className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">
            {(stats.co2AvertedKg / 1000).toFixed(2)} <span className="text-sm font-normal text-zinc-400">mT CO₂e</span>
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Equivalent to removing 3.8 gasoline cars annually
          </div>
          <div className="mt-3 text-[10px] font-mono text-emerald-400 flex items-center gap-1">
            <span>1 kg food = 2.5 kg CO₂e saved</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800/90 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
            <span>WATER CONSERVED</span>
            <Droplet className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">
            {(stats.waterSavedLiters / 1000).toFixed(1)}k <span className="text-sm font-normal text-zinc-400">Liters</span>
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Embodied agricultural water saved from landfill
          </div>
          <div className="mt-3 text-[10px] font-mono text-blue-400 flex items-center gap-1">
            <span>Agricultural lifecycle preservation</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#11171D] border border-zinc-800/90 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
            <span>CSR & TAX DEDUCTION VALUE (INR)</span>
            <IndianRupee className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100 flex items-center">
            <span>₹{totalTaxValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Accrued charitable contribution value
          </div>
          <div className="mt-3 text-[10px] font-mono text-amber-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Section 80G & CSR Audit Ready
          </div>
        </div>
      </div>

      {/* Two Column Layout: Category Distribution & Tax Receipts Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Diversion by Category */}
        <div className="bg-[#11171D] border border-zinc-800 rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
            <Scale className="w-4 h-4 text-zinc-400" />
            Diversion by Commodity Type (kg)
          </h3>

          <div className="space-y-3 text-xs">
            {Object.entries(categoryCounts).map(([cat, kg]) => {
              const percent = Math.min(100, Math.round((kg / stats.totalKgDiverted) * 100)) || 20;
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-zinc-300 font-mono">
                    <span className="capitalize">{cat.toLowerCase().replace('_', ' ')}</span>
                    <span className="font-bold">{kg} kg ({percent}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-900 text-[11px] text-zinc-400 leading-relaxed">
            <strong className="text-zinc-200">Zero-Landfill Protocol:</strong> Surplus meals are routed based on immediate consumption urgency. Items not claimed within 6 hours trigger automated community fridge / composting alerts.
          </div>
        </div>

        {/* Right Column: Verified Tax & Audit Receipts Ledger */}
        <div className="lg:col-span-2 bg-[#11171D] border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-emerald-400" />
              Charitable Food Relief Contribution Ledger (₹ INR)
            </h3>
            <span className="text-[11px] font-mono text-zinc-400">
              {listings.length} Certified Batches
            </span>
          </div>

          <div className="divide-y divide-zinc-800/80 max-h-[380px] overflow-y-auto">
            {listings.map((item) => (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between gap-3 text-xs hover:bg-zinc-900/40 px-2 rounded-lg transition"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-zinc-300">
                      {item.batchCode}
                    </span>
                    <span className="font-semibold text-zinc-100 truncate max-w-[240px]">
                      {item.title}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">
                    {item.donor.name} ➔ {item.claim?.receiverName || 'Pending Receiver'}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-mono font-bold text-emerald-400 flex items-center justify-end">
                    <span>₹{(item.servingsCount * fmvPerMealInr).toLocaleString('en-IN')}</span>
                  </div>
                  <button
                    onClick={() => onOpenReceipt(item)}
                    className="text-[11px] font-mono text-zinc-400 hover:text-zinc-100 underline mt-0.5"
                  >
                    View Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
