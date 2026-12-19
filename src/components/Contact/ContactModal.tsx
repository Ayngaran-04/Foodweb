import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Building2, 
  Users, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [partnerType, setPartnerType] = useState('NGO_SHELTER');
  const [name, setName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Valid email is required';
    if (!phone.trim() || phone.length < 8) errs.phone = 'Valid phone number is required';
    if (!orgName.trim()) errs.orgName = 'Organization or community kitchen name is required';
    if (!message.trim() || message.length < 10) errs.message = 'Please provide details on how you want to collaborate (min 10 chars)';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate real network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#10B981', '#059669', '#34D399'],
      });
    }, 900);
  };

  const handleReset = () => {
    setName('');
    setOrgName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2500] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-zinc-200 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Mail className="w-5 h-5 text-emerald-400" />
              Partner With Rescue the Plate
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Connect your food business, NGO shelter, or volunteer fleet
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          /* Item 14: Thank You Confirmation State */
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-100">Thank You, {name}!</h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1 leading-relaxed">
                Your partnership inquiry for <strong className="text-zinc-200">{orgName}</strong> has been received. Our regional coordinator will contact you at <strong className="text-emerald-400">{email}</strong> within 12 hours.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 text-left text-xs max-w-sm mx-auto space-y-1.5 font-mono text-zinc-400">
              <div>Ref Ticket: <span className="text-emerald-400 font-bold">RTP-PAR-{Math.floor(1000 + Math.random() * 9000)}</span></div>
              <div>Urgent Inquiries: <span className="text-zinc-200">+91 (080) 4920-1100</span></div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
              >
                Back to Platform
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-4 space-y-4 text-xs">
            {/* Quick Contact Info Strip (Item 19: Real contact address & phone) */}
            <div className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-900 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>HQ: Community Food Hub, Tech Park, Indiranagar</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Helpline: +91 (080) 4920-1100 (24/7)</span>
              </div>
            </div>

            {/* Partnership Category */}
            <div>
              <label className="block text-zinc-300 font-medium mb-1">I am registering as:</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'NGO_SHELTER', label: 'Verified NGO' },
                  { id: 'FOOD_DONOR', label: 'Food Donor' },
                  { id: 'VOLUNTEER', label: 'Volunteer Hero' },
                  { id: 'CSR_SPONSOR', label: 'CSR Sponsor' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPartnerType(item.id)}
                    className={`p-2 rounded-lg text-center font-mono text-[11px] border transition ${
                      partnerType === item.id
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-600 font-bold'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Inputs with Error Validation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">
                  Contact Person Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="e.g. Ayngaran S."
                  className={`w-full px-3 py-2 rounded-lg bg-zinc-950 border ${
                    errors.name ? 'border-red-500' : 'border-zinc-800'
                  } text-zinc-100 focus:outline-none focus:border-emerald-500`}
                />
                {errors.name && (
                  <p className="text-red-400 text-[10px] mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1">
                  Organization / Kitchen Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => {
                    setOrgName(e.target.value);
                    if (errors.orgName) setErrors({ ...errors, orgName: '' });
                  }}
                  placeholder="e.g. Hope Shelter & Food Kitchen"
                  className={`w-full px-3 py-2 rounded-lg bg-zinc-950 border ${
                    errors.orgName ? 'border-red-500' : 'border-zinc-800'
                  } text-zinc-100 focus:outline-none focus:border-emerald-500`}
                />
                {errors.orgName && (
                  <p className="text-red-400 text-[10px] mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.orgName}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="contact@shelter.org"
                  className={`w-full px-3 py-2 rounded-lg bg-zinc-950 border ${
                    errors.email ? 'border-red-500' : 'border-zinc-800'
                  } text-zinc-100 focus:outline-none focus:border-emerald-500`}
                />
                {errors.email && (
                  <p className="text-red-400 text-[10px] mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1">
                  Direct Contact Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                  placeholder="+91 98401 23456"
                  className={`w-full px-3 py-2 rounded-lg bg-zinc-950 border ${
                    errors.phone ? 'border-red-500' : 'border-zinc-800'
                  } text-zinc-100 focus:outline-none focus:border-emerald-500`}
                />
                {errors.phone && (
                  <p className="text-red-400 text-[10px] mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-zinc-300 font-medium mb-1">
                Collaboration Notes & Daily Food Capacity <span className="text-red-400">*</span>
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder="Tell us about your kitchen capacity, average daily meal requirements, or surplus food schedules..."
                className={`w-full px-3 py-2 rounded-lg bg-zinc-950 border ${
                  errors.message ? 'border-red-500' : 'border-zinc-800'
                } text-zinc-100 focus:outline-none focus:border-emerald-500`}
              />
              {errors.message && (
                <p className="text-red-400 text-[10px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.message}
                </p>
              )}
            </div>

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
                disabled={isSubmitting}
                className="flex items-center gap-1.5 px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold shadow-lg shadow-emerald-950 transition"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Application
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
