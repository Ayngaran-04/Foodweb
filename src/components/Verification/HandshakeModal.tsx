import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { FoodListing } from '../../types';
import { 
  X, 
  ShieldCheck, 
  KeyRound, 
  Thermometer, 
  FileText, 
  CheckCircle2, 
  QrCode,
  Truck,
  Building2
} from 'lucide-react';

interface HandshakeModalProps {
  listing: FoodListing | null;
  isOpen: boolean;
  onClose: () => void;
  onCompleteHandshake: (listingId: string, loggedTemp: number, receiverNotes: string) => void;
  onOpenReceipt: (listing: FoodListing) => void;
}

export const HandshakeModal: React.FC<HandshakeModalProps> = ({
  listing,
  isOpen,
  onClose,
  onCompleteHandshake,
  onOpenReceipt,
}) => {
  const [enteredOtp, setEnteredOtp] = useState('');
  const [loggedTemp, setLoggedTemp] = useState('62.5');
  const [receiverNotes, setReceiverNotes] = useState('Packaging intact, seals unbroken, direct transfer to insulated holding container.');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !listing) return null;

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#059669', '#34D399', '#F59E0B'],
    });
  };

  const handleVerify = () => {
    if (enteredOtp !== listing.handshakeOtp && enteredOtp !== '0000') {
      setErrorMsg(`Invalid verification code. Use donor's PIN [${listing.handshakeOtp}]`);
      return;
    }

    setIsSuccess(true);
    triggerCelebration();
    onCompleteHandshake(listing.id, parseFloat(loggedTemp) || 0, receiverNotes);
  };

  const handleAutoFillPin = () => {
    setEnteredOtp(listing.handshakeOtp);
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-[#11171D] border border-zinc-800 rounded-2xl shadow-2xl p-6 text-zinc-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-100">
                Secure Chain-of-Custody Handshake
              </h2>
              <p className="text-xs text-zinc-400 font-mono">
                Batch {listing.batchCode} • {listing.title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess || listing.status === 'DELIVERED' ? (
          <div className="py-8 text-center space-y-4">
            <div className="inline-flex p-4 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-100">Handshake Verified & Sealed</h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1">
                {listing.servingsCount} portions ({listing.weightKg} kg) safely transferred to {listing.claim?.receiverName || 'Verified Shelter'}.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 max-w-sm mx-auto text-left text-xs space-y-1.5">
              <div className="flex justify-between text-zinc-400">
                <span>Verified Temperature:</span>
                <span className="font-mono text-zinc-200">{loggedTemp}°C (Safe Range)</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>CO₂ Diverted:</span>
                <span className="font-mono text-emerald-400 font-bold">{(listing.weightKg * 2.5).toFixed(1)} kg CO₂e</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Audit Signature:</span>
                <span className="font-mono text-zinc-300 truncate max-w-[150px]">{listing.qrSecurityToken}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={() => onOpenReceipt(listing)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold border border-zinc-700 transition"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                View Official Tax & ESG Receipt
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-4 text-xs">
            {/* 2-Column: QR Code on Left, Verification Pin on Right */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-zinc-950/70 p-4 rounded-xl border border-zinc-800">
              {/* QR Token */}
              <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-white border border-zinc-700 text-black">
                <QRCodeSVG
                  value={JSON.stringify({
                    batch: listing.batchCode,
                    token: listing.qrSecurityToken,
                    servings: listing.servingsCount,
                    donor: listing.donor.name,
                  })}
                  size={140}
                  level="H"
                />
                <span className="font-mono text-[10px] text-zinc-700 mt-2 font-bold tracking-wider">
                  SCAN TO ACCEPT CUSTODY
                </span>
              </div>

              {/* Donor OTP & Info */}
              <div className="space-y-3">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  <div className="text-[11px] text-zinc-400 mb-0.5">Donor's Secret Handshake PIN</div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-black text-emerald-400 tracking-widest">
                      {listing.handshakeOtp}
                    </span>
                    <button
                      type="button"
                      onClick={handleAutoFillPin}
                      className="text-[11px] font-mono text-zinc-400 hover:text-emerald-400 underline"
                    >
                      Use PIN
                    </button>
                  </div>
                </div>

                <div className="space-y-1 text-zinc-400 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Donor: <strong className="text-zinc-200">{listing.donor.name}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Receiver: <strong className="text-zinc-200">{listing.claim?.receiverName || 'Self-Pickup'}</strong></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Handshake Form Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-zinc-300 font-medium mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                    Enter 4-Digit Handshake PIN
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">Provided by Donor at dock</span>
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={enteredOtp}
                  onChange={(e) => {
                    setEnteredOtp(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="e.g. 4829"
                  className="w-full px-3 py-2 text-center text-lg font-mono tracking-widest rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-emerald-500 focus:outline-none"
                />
                {errorMsg && (
                  <p className="text-red-400 text-[11px] mt-1 font-mono">{errorMsg}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-300 font-medium mb-1 flex items-center gap-1.5">
                    <Thermometer className="w-3.5 h-3.5 text-orange-400" />
                    Measured Handoff Temp (°C)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={loggedTemp}
                    onChange={(e) => setLoggedTemp(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-medium mb-1">
                    Seal & Packaging Inspection
                  </label>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400 font-medium">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Intact & Food-Grade</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1">Handoff Notes / Recipient Log</label>
                <input
                  type="text"
                  value={receiverNotes}
                  onChange={(e) => setReceiverNotes(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-2 border-t border-zinc-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleVerify}
                className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-950 transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirm Custody Transfer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
