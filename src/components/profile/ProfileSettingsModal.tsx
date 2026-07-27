import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Bike,
  ShieldCheck,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  FileText,
  Building,
  Key,
  Smartphone,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { multiAuthManager, CustomerUser, RiderUser, UserRole } from '../../services/multiAuthManager';

interface ProfileSettingsModalProps {
  onClose: () => void;
  initialRole?: UserRole;
}

export const ProfileSettingsModal: React.FC<ProfileSettingsModalProps> = ({
  onClose,
  initialRole
}) => {
  const activePortal = multiAuthManager.getActivePortal();
  const [activeTab, setActiveTab] = useState<'customer' | 'rider'>(
    initialRole === 'RIDER' || activePortal === 'RIDER' ? 'rider' : 'customer'
  );

  const [currentCust, setCurrentCust] = useState<CustomerUser | null>(multiAuthManager.getCurrentCustomer());
  const [currentRider, setCurrentRider] = useState<RiderUser | null>(multiAuthManager.getCurrentRider());

  // Customer Form state
  const [custName, setCustName] = useState(currentCust?.name || '');
  const [custPhone, setCustPhone] = useState(currentCust?.phone || '');
  const [custEmail, setCustEmail] = useState(currentCust?.email || '');
  const [custAddress, setCustAddress] = useState(currentCust?.address || '');

  // Custom Saved Addresses list
  const [savedAddresses, setSavedAddresses] = useState<
    { id: string; label: string; address: string; isDefault: boolean }[]
  >(() => {
    const saved = localStorage.getItem('foodhub_user_saved_addresses_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [
      {
        id: 'addr-1',
        label: 'Home',
        address: currentCust?.address || 'House #42, Main Road, Korutla',
        isDefault: true,
      },
      {
        id: 'addr-2',
        label: 'Office',
        address: 'Plot #12, Market Complex, Jagtial Road, Korutla',
        isDefault: false,
      },
    ];
  });

  const [newAddrLabel, setNewAddrLabel] = useState('Other');
  const [newAddrText, setNewAddrText] = useState('');
  const [showAddAddrForm, setShowAddAddrForm] = useState(false);

  // Rider Form state
  const [riderName, setRiderName] = useState(currentRider?.name || '');
  const [riderPhone, setRiderPhone] = useState(currentRider?.phone || '');
  const [vehicleNumber, setVehicleNumber] = useState(currentRider?.vehicleNumber || '');
  const [vehicleModel, setVehicleModel] = useState(currentRider?.vehicleModel || '');
  const [aadhaarNumber, setAadhaarNumber] = useState(currentRider?.aadhaarNumber || '');
  const [panNumber, setPanNumber] = useState(currentRider?.panNumber || '');
  const [idDocName, setIdDocName] = useState(currentRider?.idDocumentName || 'Aadhaar_Verification.pdf');

  // UI Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsub = multiAuthManager.subscribe(() => {
      setCurrentCust(multiAuthManager.getCurrentCustomer());
      setCurrentRider(multiAuthManager.getCurrentRider());
    });
    return () => unsub();
  }, []);

  const showSuccess = (msg: string) => {
    setToastMessage(msg);
    setErrorMessage(null);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const showError = (msg: string) => {
    setErrorMessage(msg);
    setToastMessage(null);
  };

  // Save Customer Profile
  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim()) {
      showError('Please enter a valid full name.');
      return;
    }
    if (!custPhone.trim() || custPhone.replace(/\D/g, '').length < 10) {
      showError('Please enter a valid 10-digit phone number.');
      return;
    }

    let cust = currentCust;
    if (!cust) {
      cust = multiAuthManager.registerCustomer(custName, custPhone, custEmail, custAddress);
    } else {
      multiAuthManager.updateCustomerProfile(cust.id, {
        name: custName,
        phone: custPhone,
        email: custEmail,
        address: custAddress,
      });
    }

    // Save addresses to localStorage
    localStorage.setItem('foodhub_user_saved_addresses_v1', JSON.stringify(savedAddresses));

    showSuccess('Customer profile & delivery addresses updated successfully!');
  };

  // Add new address
  const handleAddAddress = () => {
    if (!newAddrText.trim()) return;
    const newAddr = {
      id: 'addr-' + Date.now(),
      label: newAddrLabel.trim() || 'Other',
      address: newAddrText.trim(),
      isDefault: savedAddresses.length === 0,
    };
    const updated = [...savedAddresses, newAddr];
    setSavedAddresses(updated);
    localStorage.setItem('foodhub_user_saved_addresses_v1', JSON.stringify(updated));

    if (newAddr.isDefault) {
      setCustAddress(newAddr.address);
    }

    setNewAddrText('');
    setShowAddAddrForm(false);
    showSuccess(`Added new "${newAddr.label}" address!`);
  };

  // Set default address
  const handleSetDefaultAddress = (id: string) => {
    const updated = savedAddresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    setSavedAddresses(updated);
    localStorage.setItem('foodhub_user_saved_addresses_v1', JSON.stringify(updated));

    const selected = updated.find((a) => a.id === id);
    if (selected) {
      setCustAddress(selected.address);
      if (currentCust) {
        multiAuthManager.updateCustomerProfile(currentCust.id, { address: selected.address });
      }
    }
    showSuccess('Default delivery address updated!');
  };

  // Remove address
  const handleRemoveAddress = (id: string) => {
    const updated = savedAddresses.filter((a) => a.id !== id);
    setSavedAddresses(updated);
    localStorage.setItem('foodhub_user_saved_addresses_v1', JSON.stringify(updated));
    showSuccess('Address removed.');
  };

  // Save Rider Profile
  const handleSaveRider = (e: React.FormEvent) => {
    e.preventDefault();
    if (!riderName.trim()) {
      showError('Please enter rider full name.');
      return;
    }
    if (!riderPhone.trim() || riderPhone.replace(/\D/g, '').length < 10) {
      showError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!vehicleNumber.trim()) {
      showError('Please enter vehicle registration number (e.g. TS 09 VK 1001).');
      return;
    }

    let rider = currentRider;
    if (!rider) {
      rider = multiAuthManager.registerRider({
        name: riderName,
        phone: riderPhone,
        vehicleNumber,
        vehicleModel,
        aadhaarNumber,
        panNumber,
        idDocumentName: idDocName,
      });
    } else {
      multiAuthManager.updateRiderProfile(rider.id, {
        name: riderName,
        phone: riderPhone,
        vehicleNumber,
        vehicleModel,
        aadhaarNumber,
        panNumber,
        idDocumentName: idDocName,
      });
    }

    showSuccess('Rider profile & KYC document details saved!');
  };

  // Simulate Document Upload
  const handleDocUploadSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIdDocName(file.name);
      showSuccess(`KYC document attached: "${file.name}"`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shadow-inner">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                Profile Settings & Account
                <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  Live Sync
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Manage contact details, delivery addresses, vehicle information & KYC documents
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 p-2 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('customer')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
              activeTab === 'customer'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Customer Details & Addresses</span>
            {currentCust && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('rider')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
              activeTab === 'rider'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Bike className="w-4 h-4 text-yellow-300" />
            <span>Rider Fleet & KYC Settings</span>
            {currentRider && (
              <span className="w-2 h-2 rounded-full bg-amber-400 shadow-sm" />
            )}
          </button>
        </div>

        {/* Real-time Toast Banner */}
        {toastMessage && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2.5 shadow-md animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2.5 shadow-md animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* TAB 1: CUSTOMER PROFILE & ADDRESSES */}
        {activeTab === 'customer' && (
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            
            {/* Account Status Badge */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-sm">
                  {currentCust ? currentCust.name.charAt(0).toUpperCase() : 'G'}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">
                    {currentCust ? currentCust.name : 'Guest User'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {currentCust ? `Phone: ${currentCust.phone}` : 'Sign in to sync saved order history'}
                  </p>
                </div>
              </div>

              {!currentCust ? (
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-700 text-amber-300">
                  Guest Account
                </span>
              ) : (
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Active Customer
                </span>
              )}
            </div>

            {/* Customer Edit Form */}
            <form onSubmit={handleSaveCustomer} className="space-y-4">
              <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4" /> Personal Contact Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Full Name <span className="text-amber-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      placeholder="e.g. Anil Sharma"
                      className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500"
                      required
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Mobile Phone Number <span className="text-amber-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500"
                      required
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={custEmail}
                    onChange={(e) => setCustEmail(e.target.value)}
                    placeholder="e.g. anil.sharma@example.com"
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Primary Delivery Address
                </label>
                <div className="relative">
                  <textarea
                    value={custAddress}
                    onChange={(e) => setCustAddress(e.target.value)}
                    rows={2}
                    placeholder="House number, landmark, colony, city..."
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-amber-500 resize-none"
                  />
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Contact Details</span>
              </button>
            </form>

            <hr className="border-slate-800 my-6" />

            {/* Saved Delivery Addresses List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Saved Delivery Locations ({savedAddresses.length})
                  </h3>
                  <p className="text-xs text-slate-400">Quickly select addresses during checkout</p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddAddrForm(!showAddAddrForm)}
                  className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-700 transition-all flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Location</span>
                </button>
              </div>

              {/* Add Address Form */}
              {showAddAddrForm && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-3 animate-fadeIn">
                  <p className="text-xs font-bold text-amber-300">Add New Saved Location</p>
                  
                  <div className="flex gap-2">
                    {['Home', 'Office', 'Parents', 'Gym', 'Other'].map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setNewAddrLabel(label)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                          newAddrLabel === label
                            ? 'bg-amber-500 text-slate-950 border-amber-500'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={newAddrText}
                    onChange={(e) => setNewAddrText(e.target.value)}
                    placeholder="Full address (Street, Door No, Landmark, Area)..."
                    className="w-full bg-slate-900 border border-slate-700 text-xs text-slate-100 rounded-xl p-2.5 focus:outline-none focus:border-amber-500"
                  />

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddAddrForm(false)}
                      className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddAddress}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-1.5 rounded-xl"
                    >
                      Save Location
                    </button>
                  </div>
                </div>
              )}

              {/* Addresses List Cards */}
              <div className="space-y-3">
                {savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      addr.isDefault
                        ? 'bg-amber-500/10 border-amber-500/40'
                        : 'bg-slate-800/40 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-slate-800 text-amber-400 shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-white">{addr.label}</span>
                          {addr.isDefault && (
                            <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full">
                              Default Primary
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          {addr.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => handleSetDefaultAddress(addr.id)}
                          className="text-[11px] font-bold text-amber-400 hover:underline bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700"
                        >
                          Make Default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemoveAddress(addr.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                        title="Remove Address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: RIDER FLEET PROFILE & KYC */}
        {activeTab === 'rider' && (
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            
            {/* Rider Verification Badge */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center font-black text-sm">
                  <Bike className="w-5 h-5 text-yellow-300" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">
                    {currentRider ? currentRider.name : 'Rider Candidate'}
                  </p>
                  <p className="text-xs text-slate-400">
                    Vehicle: {currentRider ? `${currentRider.vehicleModel} (${currentRider.vehicleNumber})` : 'Not registered'}
                  </p>
                </div>
              </div>

              {currentRider?.isVerified ? (
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Rider
                </span>
              ) : (
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Verification Pending
                </span>
              )}
            </div>

            {/* Rider Edit Form */}
            <form onSubmit={handleSaveRider} className="space-y-4">
              <h3 className="text-sm font-extrabold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                <Bike className="w-4 h-4" /> Rider Contact & Vehicle Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Rider Full Name <span className="text-purple-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={riderName}
                      onChange={(e) => setRiderName(e.target.value)}
                      placeholder="e.g. Vijay Kumar"
                      className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-purple-500"
                      required
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Mobile Phone Number <span className="text-purple-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={riderPhone}
                      onChange={(e) => setRiderPhone(e.target.value)}
                      placeholder="e.g. 6309556331"
                      className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-purple-500"
                      required
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Vehicle Number <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    placeholder="e.g. TS 09 VK 1001"
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 uppercase"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Vehicle Model
                  </label>
                  <input
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g. Hero Splendor Plus / Honda Activa"
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <hr className="border-slate-800 my-4" />

              <h3 className="text-sm font-extrabold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4" /> Government Identity & KYC Proofs
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Aadhaar Card Number
                  </label>
                  <input
                    type="text"
                    value={aadhaarNumber}
                    onChange={(e) => setAadhaarNumber(e.target.value)}
                    placeholder="e.g. 8942 1029 3841"
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    PAN Card Number
                  </label>
                  <input
                    type="text"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value)}
                    placeholder="e.g. ABCDE1234F"
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 uppercase"
                  />
                </div>
              </div>

              {/* ID Proof Document Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  KYC ID Proof PDF/Image Document
                </label>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-dashed border-slate-700 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <FileText className="w-5 h-5 text-purple-400 shrink-0" />
                    <span className="text-xs text-slate-300 font-medium truncate">
                      {idDocName}
                    </span>
                  </div>

                  <label className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-3 py-1.5 rounded-xl cursor-pointer transition-all shrink-0">
                    <span>Upload New</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleDocUploadSimulate}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Rider Fleet & KYC Profile</span>
              </button>
            </form>

          </div>
        )}

        {/* Modal Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Changes take effect across all order bookings immediately
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-all"
          >
            Close Settings
          </button>
        </div>

      </div>
    </div>
  );
};
