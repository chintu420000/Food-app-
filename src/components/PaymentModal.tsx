import React, { useState } from 'react';
import { X, Copy, CheckCircle2, QrCode, Smartphone, Banknote, ShieldCheck, Truck } from 'lucide-react';
import { PaymentMethod } from '../types';

interface PaymentModalProps {
  totalAmount: number;
  hotelName: string;
  onPaymentComplete: (method: PaymentMethod) => void;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  totalAmount,
  hotelName,
  onPaymentComplete,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<PaymentMethod>('upi_qr');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const upiId = '6309556331@ybl';
  const payeeName = 'VIJAY BEJJARAPU';
  const upiPayUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent('Food Order - ' + hotelName)}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleConfirmPaid = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onPaymentComplete(activeTab);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative text-slate-100 my-auto">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black tracking-widest uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2.5 py-0.5 rounded-full">
              Payment Options
            </span>
            <h2 className="text-lg font-black text-white mt-1">
              Select Payment (₹{totalAmount})
            </h2>
            <p className="text-xs text-slate-400">Order from <span className="text-amber-400 font-semibold">{hotelName}</span></p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Payment Options Toggle (3 Payments: QR, UPI, COD) */}
        <div className="p-4 sm:p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('upi_qr')}
              className={`p-2 rounded-xl text-[11px] font-extrabold flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'upi_qr'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>PhonePe QR</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('upi_id')}
              className={`p-2 rounded-xl text-[11px] font-extrabold flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'upi_id'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>UPI ID</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('cod')}
              className={`p-2 rounded-xl text-[11px] font-extrabold flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'cod'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Banknote className="w-4 h-4" />
              <span>Cash on Delivery</span>
            </button>
          </div>

          {/* TAB 1: PhonePe QR Code Display */}
          {activeTab === 'upi_qr' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              
              {/* PhonePe Card */}
              <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border-4 border-purple-600 text-center space-y-3 relative mx-auto max-w-xs">
                
                {/* Header */}
                <div className="flex items-center justify-center gap-2 pt-1">
                  <div className="w-8 h-8 rounded-full bg-[#5f259f] text-white font-black flex items-center justify-center text-lg">
                    पे
                  </div>
                  <span className="text-2xl font-extrabold text-[#5f259f] tracking-tight">PhonePe</span>
                </div>

                <div className="space-y-0.5">
                  <p className="text-xs font-black tracking-widest text-[#5f259f] uppercase">
                    ACCEPTED HERE
                  </p>
                  <p className="text-[11px] text-slate-600 font-semibold">
                    Scan any QR using PhonePe App
                  </p>
                </div>

                {/* QR Code with PhonePe Center Badge */}
                <div className="relative inline-block my-2 bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-inner">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiPayUrl)}&size=250x250&margin=1`}
                    alt="PhonePe QR Code"
                    className="w-52 h-52 mx-auto rounded-xl"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-[#5f259f] text-white font-black flex items-center justify-center text-base border-2 border-white shadow-md">
                      पे
                    </div>
                  </div>
                </div>

                {/* Payee Name */}
                <div className="pt-1 border-t border-slate-200">
                  <p className="text-sm font-black text-slate-900 uppercase tracking-wide">
                    {payeeName}
                  </p>
                  <p className="text-xs text-purple-700 font-mono font-bold mt-0.5">
                    {upiId}
                  </p>
                </div>

                <p className="text-[9px] text-slate-400 font-medium">
                  ©2026, All rights reserved, PhonePe Internet Pvt. Ltd.
                </p>

              </div>

              <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-2xl flex items-center justify-between text-xs">
                <span className="text-slate-400">Total Payable Amount:</span>
                <span className="text-amber-400 font-black text-base">₹{totalAmount}</span>
              </div>

            </div>
          )}

          {/* TAB 2: Direct UPI ID Payment */}
          {activeTab === 'upi_id' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Merchant UPI Details
                </p>

                <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400 font-medium">Payee Name</p>
                    <p className="text-sm font-black text-white">{payeeName}</p>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                    Verified Merchant
                  </span>
                </div>

                <div className="bg-slate-900 border border-purple-500/40 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-purple-400 font-bold uppercase tracking-wider">UPI ID</p>
                    <p className="text-sm font-mono font-black text-amber-300">{upiId}</p>
                  </div>
                  <button
                    onClick={handleCopyUpi}
                    className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shrink-0"
                  >
                    {copiedUpi ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy ID</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Instant App Pay Buttons */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Pay Directly via App:
                </p>
                <a
                  href={upiPayUrl}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs py-3 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all block text-center"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Open PhonePe / Google Pay / Paytm</span>
                </a>
              </div>

            </div>
          )}

          {/* TAB 3: Cash on Delivery (COD) */}
          {activeTab === 'cod' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="bg-slate-950 border border-emerald-500/40 rounded-3xl p-5 text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                  <Banknote className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-base font-black text-white">Cash on Delivery Selected</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Pay <span className="text-amber-400 font-extrabold text-sm">₹{totalAmount}</span> in cash directly to our delivery partner when your order reaches your address.
                  </p>
                </div>

                <div className="p-3 bg-emerald-950/40 border border-emerald-800/50 rounded-2xl text-xs text-emerald-300 text-left flex items-start gap-2.5">
                  <Truck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">No Online Payment Needed Now</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Your order will be prepared immediately. Please keep exact change ready for smooth delivery!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Guarantee Banner */}
          {activeTab !== 'cod' && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                <strong>100% Secure Instant UPI:</strong> After making payment of ₹{totalAmount}, tap below to confirm order.
              </span>
            </div>
          )}

          {/* Confirm Order Button */}
          <button
            onClick={handleConfirmPaid}
            disabled={isVerifying}
            className={`w-full text-slate-950 font-black text-sm py-3.5 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 ${
              activeTab === 'cod'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300'
                : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400'
            }`}
          >
            {isVerifying ? (
              <span>Confirming Order...</span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>
                  {activeTab === 'cod'
                    ? `Confirm Order with Cash on Delivery (₹${totalAmount})`
                    : `I Have Paid ₹${totalAmount} — Confirm Order`}
                </span>
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
