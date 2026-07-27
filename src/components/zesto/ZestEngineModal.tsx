import React, { useState } from 'react';
import { X, Sparkles, Sliders, Check, RotateCcw, Brain, ShieldCheck } from 'lucide-react';
import { FlavorProfile } from '../../types';

interface ZestEngineModalProps {
  onClose: () => void;
  currentProfile: FlavorProfile;
  currentMacroLock: string;
  onSave: (newProfile: FlavorProfile, newMacroLock: string) => void;
}

export const ZestEngineModal: React.FC<ZestEngineModalProps> = ({
  onClose,
  currentProfile,
  currentMacroLock,
  onSave,
}) => {
  const [profile, setProfile] = useState<FlavorProfile>({ ...currentProfile });
  const [macroLock, setMacroLock] = useState<string>(currentMacroLock);

  const macroOptions = [
    'Keto-friendly (Low Sodium)',
    'High Protein (Low Cal)',
    'Balanced Macros & Fiber',
    'Strict Vegan & Organic',
    'Gluten-Free & Low GI',
  ];

  const handleSliderChange = (key: keyof FlavorProfile, value: number) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setProfile({
      spicy: 75,
      umami: 90,
      sweet: 30,
      savory: 85,
      bitter: 15,
    });
    setMacroLock('Keto-friendly (Low Sodium)');
  };

  const handleSave = () => {
    onSave(profile, macroLock);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-lime-500/20 text-lime-400 border border-lime-500/30 flex items-center justify-center shadow-inner">
              <Brain className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white tracking-tight">
                  Zest-Engine AI Preference Matcher
                </h2>
                <span className="text-[10px] font-extrabold uppercase bg-lime-500 text-slate-950 px-2 py-0.5 rounded-full">
                  v2.4
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Calibrate your flavor profile & macro constraints for 95%+ precision food matching
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Macro-Lock Selector */}
          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-wider text-lime-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Active Macro-Lock Target
            </label>

            <div className="flex flex-wrap gap-2">
              {macroOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMacroLock(opt)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    macroLock === opt
                      ? 'bg-lime-500 text-slate-950 border-lime-400 shadow-md scale-105'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-600'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Flavor Profile Sliders */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-lime-400 flex items-center gap-1.5">
                <Sliders className="w-4 h-4" />
                Flavor Radar Calibration
              </label>

              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] font-bold text-slate-400 hover:text-amber-400 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Defaults
              </button>
            </div>

            {[
              { key: 'spicy' as keyof FlavorProfile, label: 'Spicy Intensity', color: 'accent-rose-500' },
              { key: 'umami' as keyof FlavorProfile, label: 'Umami & Savory Depth', color: 'accent-amber-500' },
              { key: 'sweet' as keyof FlavorProfile, label: 'Sweetness Level', color: 'accent-pink-500' },
              { key: 'savory' as keyof FlavorProfile, label: 'Savory Seasoning', color: 'accent-lime-500' },
              { key: 'bitter' as keyof FlavorProfile, label: 'Herbal & Bitter Notes', color: 'accent-purple-500' },
            ].map(({ key, label }) => (
              <div key={key} className="space-y-1 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-200">{label}</span>
                  <span className="text-lime-400 font-extrabold">{profile[key]}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={profile[key]}
                  onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-lime-400"
                />
              </div>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-lime-400" />
            Recalculates match scores across all menus
          </span>

          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-lime-500 hover:bg-lime-400 text-slate-950 font-black text-xs shadow-lg transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Apply Flavor Calibration</span>
          </button>
        </div>

      </div>
    </div>
  );
};
