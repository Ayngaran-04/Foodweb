import React, { useState } from 'react';
import { FoodListing, FoodCategory, StorageRequirement, DonorType } from '../../types';
import { X, Plus, ShieldCheck, Thermometer, Clock, Sparkles, Store, Building2, Home, CalendarDays } from 'lucide-react';

interface CreateListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newListing: FoodListing) => void;
}

export const CreateListingModal: React.FC<CreateListingModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [donorName, setDonorName] = useState('Grand Palm Hotel & Banquets');
  const [donorType, setDonorType] = useState<DonorType>('EVENT');
  const [address, setAddress] = useState('333 O\'Farrell St, Union Square, San Francisco');
  const [category, setCategory] = useState<FoodCategory>('COOKED_MEALS');
  const [servings, setServings] = useState(40);
  const [weightKg, setWeightKg] = useState(15);
  const [storageReq, setStorageReq] = useState<StorageRequirement>('HOT_ABOVE_60C');
  const [expiryHours, setExpiryHours] = useState(2);
  const [dietary, setDietary] = useState<string[]>(['Halal Certified']);
  const [allergens, setAllergens] = useState('Contains Gluten, Dairy');
  const [packaging, setPackaging] = useState('Commercial Thermal Heated Trays');
  const [goodSamaritan, setGoodSamaritan] = useState(true);

  if (!isOpen) return null;

  // Presets directly mapped from Slide 1: Restaurants • Supermarkets • Households • Events
  const handlePreset = (type: 'EVENT' | 'RESTAURANT' | 'SUPERMARKET' | 'HOUSEHOLD') => {
    if (type === 'EVENT') {
      setTitle('Wedding Reception: Roasted Chicken Pilaf, Biryani & Vegetables');
      setDonorName('Grand Palace Banquet Hall');
      setDonorType('EVENT');
      setCategory('COOKED_MEALS');
      setServings(75);
      setWeightKg(32);
      setStorageReq('HOT_ABOVE_60C');
      setExpiryHours(2);
      setDietary(['Halal Certified', 'Nut-Free']);
      setPackaging('Insulated stainless gastro pans & foil trays');
    } else if (type === 'RESTAURANT') {
      setTitle('Dinner Service Leftover: Grilled Salmon, Quinoa & Asparagus');
      setDonorName('Bistro Del Mar');
      setDonorType('RESTAURANT');
      setCategory('COOKED_MEALS');
      setServings(30);
      setWeightKg(14);
      setStorageReq('HOT_ABOVE_60C');
      setExpiryHours(2);
      setDietary(['Pescatarian', 'Gluten-Free']);
      setPackaging('Eco food-grade takeout containers');
    } else if (type === 'SUPERMARKET') {
      setTitle('Surplus Fresh Produce: Apples, Greens, Carrots & Melons');
      setDonorName('Organic Supermarket Co.');
      setDonorType('SUPERMARKET');
      setCategory('PRODUCE');
      setServings(90);
      setWeightKg(40);
      setStorageReq('CHILLED_UNDER_4C');
      setExpiryHours(6);
      setDietary(['Vegan', 'Organic']);
      setPackaging('Ventilated produce plastic crates');
    } else {
      setTitle('Home Cooked: Homemade Vegetable Lasagna & Sourdough Rolls');
      setDonorName('Ayngaran & Neighbors (Community Cook)');
      setDonorType('HOUSEHOLD');
      setCategory('COOKED_MEALS');
      setServings(18);
      setWeightKg(7);
      setStorageReq('HOT_ABOVE_60C');
      setExpiryHours(3);
      setDietary(['Vegetarian']);
      setPackaging('Sealed aluminum baking dish with thermal wrap');
    }
  };

  const toggleDietaryTag = (tag: string) => {
    if (dietary.includes(tag)) {
      setDietary(dietary.filter((t) => t !== tag));
    } else {
      setDietary([...dietary, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !goodSamaritan) return;

    const randomBatchNum = Math.floor(1000 + Math.random() * 9000);
    const batchCode = `RTP-${randomBatchNum}`;
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    const newListing: FoodListing = {
      id: batchCode,
      batchCode,
      title,
      donor: {
        id: `d-${Date.now()}`,
        name: donorName,
        type: donorType,
        phone: '+1 (555) 720-4100',
        address,
        lat: 37.7858 + (Math.random() - 0.5) * 0.03,
        lng: -122.4065 + (Math.random() - 0.5) * 0.03,
        rating: 4.95,
        verified: true,
        hygienePermitNo: donorType === 'HOUSEHOLD' ? 'COMMUNITY-CERT-2026' : 'CA-DPH-91022',
      },
      category,
      servingsCount: Number(servings),
      weightKg: Number(weightKg),
      preparedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() + expiryHours * 60 * 60 * 1000).toISOString(),
      storageRequirement: storageReq,
      dietaryTags: dietary,
      allergens: allergens ? allergens.split(',').map((s) => s.trim()) : [],
      packaging,
      goodSamaritanCertified: true,
      status: 'AVAILABLE',
      qrSecurityToken: `RTP-SEC-${batchCode}-${Date.now()}`,
      handshakeOtp: otp,
      auditTrail: [
        {
          id: `aud-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: 'LISTING_POSTED',
          actor: donorName,
          verified: true,
        },
      ],
    };

    onSubmit(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 text-zinc-100 my-8">
        {/* Header - Slide 3: 01 / POST */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800">
                01 / POST
              </span>
              <h2 className="text-base font-bold text-zinc-100">
                List Safe Surplus Food
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Rapid donor entry: food type, quantity, safe window and pickup dock
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Speed Fill Presets from Slide 1 */}
        <div className="py-3 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-zinc-500 font-mono text-[11px] shrink-0 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Presets:
          </span>
          <button
            type="button"
            onClick={() => handlePreset('EVENT')}
            className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition shrink-0 flex items-center gap-1"
          >
            <CalendarDays className="w-3 h-3 text-orange-400" /> Event / Banquet
          </button>
          <button
            type="button"
            onClick={() => handlePreset('RESTAURANT')}
            className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition shrink-0 flex items-center gap-1"
          >
            <Store className="w-3 h-3 text-emerald-400" /> Restaurant
          </button>
          <button
            type="button"
            onClick={() => handlePreset('SUPERMARKET')}
            className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition shrink-0 flex items-center gap-1"
          >
            <Building2 className="w-3 h-3 text-teal-400" /> Supermarket
          </button>
          <button
            type="button"
            onClick={() => handlePreset('HOUSEHOLD')}
            className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition shrink-0 flex items-center gap-1"
          >
            <Home className="w-3 h-3 text-amber-400" /> Household
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Title */}
          <div>
            <label className="block text-zinc-300 font-medium mb-1">
              Food Item Description <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 50 Portions Roasted Chicken Pilaf & Vegetables"
              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-emerald-500 focus:outline-none text-zinc-100 text-sm"
            />
          </div>

          {/* Donor Type & Name */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-zinc-400 font-medium mb-1">Donor Category</label>
              <select
                value={donorType}
                onChange={(e) => setDonorType(e.target.value as DonorType)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200"
              >
                <option value="EVENT">Event / Wedding</option>
                <option value="RESTAURANT">Restaurant / Cafe</option>
                <option value="SUPERMARKET">Supermarket / Grocer</option>
                <option value="HOUSEHOLD">Household / Neighbor</option>
                <option value="BAKERY">Bakery</option>
                <option value="CATERER">Catering Facility</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-zinc-400 font-medium mb-1">Donor Name / Organization</label>
              <input
                type="text"
                required
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200"
              />
            </div>
          </div>

          {/* Pickup Address */}
          <div>
            <label className="block text-zinc-400 font-medium mb-1">Pickup Address & Dock Location</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200"
            />
          </div>

          {/* Category, Servings, Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-zinc-400 font-medium mb-1">Food Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FoodCategory)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200"
              >
                <option value="COOKED_MEALS">Cooked Meals</option>
                <option value="BAKERY_BREAD">Bakery & Breads</option>
                <option value="PRODUCE">Fresh Produce</option>
                <option value="DAIRY_PERISHABLE">Chilled Dairy</option>
                <option value="PACKAGED_PANTRY">Packaged Pantry</option>
              </select>
            </div>
            <div>
              <label className="block text-zinc-400 font-medium mb-1">Portions (Meals)</label>
              <input
                type="number"
                min="1"
                required
                value={servings}
                onChange={(e) => setServings(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 font-mono"
              />
            </div>
            <div>
              <label className="block text-zinc-400 font-medium mb-1">Approx. Weight (kg)</label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                required
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 font-mono"
              />
            </div>
          </div>

          {/* Storage & Expiry Window */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/80">
            <div>
              <label className="block text-zinc-300 font-medium mb-1 flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-orange-400" />
                Storage Temp Requirement
              </label>
              <select
                value={storageReq}
                onChange={(e) => setStorageReq(e.target.value as StorageRequirement)}
                className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200"
              >
                <option value="HOT_ABOVE_60C">Hot Holding (&gt;60°C / 140°F)</option>
                <option value="CHILLED_UNDER_4C">Refrigerated / Chilled (&lt;4°C / 40°F)</option>
                <option value="ROOM_TEMP">Ambient / Room Temperature</option>
                <option value="FROZEN">Frozen (&lt;-18°C)</option>
              </select>
            </div>
            <div>
              <label className="block text-zinc-300 font-medium mb-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-red-400" />
                Safe Collection Window
              </label>
              <div className="flex gap-2">
                {[1, 2, 4, 8].map((hrs) => (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => setExpiryHours(hrs)}
                    className={`flex-1 py-1.5 rounded-lg font-mono text-xs border transition ${
                      expiryHours === hrs
                        ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    {hrs}h
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dietary Tags */}
          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Dietary & Suitability Tags</label>
            <div className="flex flex-wrap gap-1.5">
              {['Halal Certified', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Nut-Free', 'Kosher'].map((tag) => {
                const active = dietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleDietaryTag(tag)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition ${
                      active
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                        : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:text-zinc-300'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}{tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Safety First Commitment */}
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={goodSamaritan}
                onChange={(e) => setGoodSamaritan(e.target.checked)}
                className="mt-0.5 rounded border-zinc-700 text-emerald-600 focus:ring-0"
              />
              <div className="text-[11px] text-zinc-300 leading-relaxed">
                <span className="font-semibold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Safety First & Good Samaritan Declaration
                </span>
                I certify that this food was prepared under suitable hygiene rules, kept at safe temperatures, and is offered in good faith to turn edible surplus into meals, not waste.
              </div>
            </label>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !goodSamaritan}
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold shadow-lg shadow-emerald-950"
            >
              <Plus className="w-4 h-4" />
              Publish Offer ({servings} Meals)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
