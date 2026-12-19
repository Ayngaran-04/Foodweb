import React, { useState, useEffect } from 'react';
import { Cookie, X, ShieldCheck } from 'lucide-react';

export const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('rtp_cookie_consent');
    if (!consent) {
      // Small delay for clean entrance
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = (type: 'all' | 'essential') => {
    localStorage.setItem('rtp_cookie_consent', type);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[1800] animate-fade-up">
      <div className="p-4 rounded-2xl bg-[#11171D]/95 backdrop-blur-md border border-zinc-700/80 shadow-2xl text-zinc-200 text-xs space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 font-bold text-zinc-100">
            <Cookie className="w-4 h-4 text-emerald-400" />
            <span>Cookie & Session Notice</span>
          </div>
          <button
            onClick={() => handleAccept('essential')}
            className="text-zinc-500 hover:text-zinc-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] text-zinc-400 leading-relaxed">
          We use essential cookies to maintain secure chain-of-custody verification, manage donor/NGO sessions, and track regional food rescue metrics. No marketing or tracking cookies are used.
        </p>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> GDPR & Privacy Compliant
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleAccept('essential')}
              className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] font-medium border border-zinc-800 transition"
            >
              Essential Only
            </button>
            <button
              onClick={() => handleAccept('all')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition shadow-sm"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
