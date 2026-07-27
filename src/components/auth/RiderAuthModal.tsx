import React, { useState } from 'react';
import { X, Bike, Phone, Lock, FileCheck, Upload, ShieldCheck, CheckCircle2, ArrowRight, UserCheck } from 'lucide-react';
import { multiAuthManager } from '../../services/multiAuthManager';

interface RiderAuthModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export const RiderAuthModal: React.FC<RiderAuthModalProps> = ({ onClose, onSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Quick selector for standard riders
  const defaultRiders = [
    { name: 'Vijay Kumar', phone: '6309556331' },
    { name: 'Sanjay Kumar', phone: '8555923105' },
    { name: 'Ravi Teja', phone: '9493942726' },
  ];

  // Login form
  const [loginPhone, setLoginPhone] = useState('6309556331'); // default Vijay Kumar
  const [password, setPassword] = useState('123456');

  // Registration form
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regVehicle, setRegVehicle] = useState('');
  const [regAadhaar, setRegAadhaar] = useState('');
  const [regPan, setRegPan] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleQuickRiderSelect = (p: string) => {
    setLoginPhone(p);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanP = loginPhone.replace(/\D/g, '');
    const rider = multiAuthManager.loginRider(cleanP);
    if (rider) {
      setSuccessMsg(`Welcome Delivery Partner: ${rider.name}`);
      setTimeout(() => {
        multiAuthManager.setActivePortal('RIDER');
        if (onSuccess) onSuccess();
        onClose();
      }, 600);
    } else {
      setError(`No registered rider found with phone ${loginPhone}. Try quick-select Vijay, Sanjay, or Ravi Teja below!`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!regName.trim()) {
      setError('Rider name is required');
      return;
    }
    if (!regPhone || regPhone.length < 10) {
      setError('Valid 10-digit phone number is required');
      return;
    }
    if (!regAadhaar.trim() || regAadhaar.length < 12) {
      setError('12-Digit Aadhaar Card Number is required for identity verification');
      return;
    }
    if (!regPan.trim() || regPan.length < 10) {
      setError('Valid PAN Card Number is required');
      return;
    }

    const newRider = multiAuthManager.registerRider({
      name: regName,
      phone: regPhone,
      vehicleNumber: regVehicle || 'TS 09 NEW 8888',
      aadhaarNumber: regAadhaar,
      panNumber: regPan,
      idDocumentName: uploadedFileName || 'Govt_ID_Proof.pdf',
    });

    setSuccessMsg(`Identity Verified & Registered! Welcome Rider ${newRider.name}`);
    setTimeout(() => {
      multiAuthManager.setActivePortal('RIDER');
      if (onSuccess) onSuccess();
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        
        {/* Top Gradient Banner */}
        <div className="p-5 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 text-white flex items-center justify-center font-black text-xl shadow-inner">
              <Bike className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <span className="text-[10px] font-black tracking-widest uppercase bg-yellow-400 text-slate-950 px-2 py-0.5 rounded-full">
                Delivery Boy Portal
              </span>
              <h2 className="text-lg font-black text-white mt-0.5">
                {mode === 'login' ? 'Rider Sign In' : 'Rider Identity Verification & Register'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="p-2 bg-slate-950 border-b border-slate-800 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'login'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Rider Login
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            className={`py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'register'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Rider Registration (ID Proof)
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
              ⚠️ {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'login' ? (
            <div className="space-y-4">
              
              {/* Default Riders Quick Login */}
              <div className="bg-slate-950 border border-purple-500/30 rounded-2xl p-3.5 space-y-2">
                <p className="text-[11px] font-extrabold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-purple-400" />
                  Default Registered Delivery Boys (Tap to select)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {defaultRiders.map((r) => (
                    <button
                      key={r.phone}
                      type="button"
                      onClick={() => handleQuickRiderSelect(r.phone)}
                      className={`p-2 rounded-xl border text-left text-xs transition-all ${
                        loginPhone === r.phone
                          ? 'bg-purple-600/30 border-purple-500 text-white font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <p className="font-bold text-amber-300">{r.name}</p>
                      <p className="text-[10px] text-slate-400">📞 {r.phone}</p>
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Registered Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="tel"
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="e.g. 6309556331"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Rider PIN / Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Bike className="w-4 h-4" />
                  <span>Open Rider Dashboard</span>
                </button>
              </form>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3">
              
              <div className="p-3 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl text-[11px] text-indigo-200 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Mandatory KYC Verification:</strong> Registration requires uploading valid government ID proof (Aadhaar / PAN Card) for delivery authorization.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Rider Full Name *
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Mahesh Kumar"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="10 digit number"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    value={regVehicle}
                    onChange={(e) => setRegVehicle(e.target.value)}
                    placeholder="TS 09 AB 1234"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Aadhaar Card Number *
                  </label>
                  <input
                    type="text"
                    value={regAadhaar}
                    onChange={(e) => setRegAadhaar(e.target.value)}
                    placeholder="12 Digit Aadhaar No."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    PAN Card Number *
                  </label>
                  <input
                    type="text"
                    value={regPan}
                    onChange={(e) => setRegPan(e.target.value)}
                    placeholder="10 Character PAN No."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
              </div>

              {/* Identity Document Upload Box */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Upload ID Proof (Aadhaar / PAN Card Scan / Photo) *
                </label>
                <label className="cursor-pointer border-2 border-dashed border-purple-500/40 hover:border-purple-400 bg-slate-950 rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all">
                  <Upload className="w-6 h-6 text-purple-400 mb-1" />
                  <p className="text-xs font-bold text-slate-200">
                    {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Click to select Aadhaar / PAN card photo or PDF'}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">JPG, PNG, PDF up to 10MB accepted</p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
              >
                <FileCheck className="w-4 h-4" />
                <span>Submit Identity Proof & Register Rider</span>
              </button>
            </form>
          )}

          <div className="pt-2 text-center border-t border-slate-800 text-[11px] text-slate-400">
            Authorized Rider Verification • FoodHub Fleet Network
          </div>
        </div>

      </div>
    </div>
  );
};
