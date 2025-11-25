import React from 'react';

interface GenerationSettingsProps {
  numberOfImages: number;
  onNumberOfImagesChange: (n: number) => void;
  aspectRatio: string;
  onRatioChange: (ratio: string) => void;
  matchOriginalFace: boolean;
  onMatchOriginalFaceChange: (value: boolean) => void;
  matchSkinTone: boolean;
  onMatchSkinToneChange: (value: boolean) => void;
  composition: 'solo' | 'couple' | 'family';
  onCompositionChange: (val: 'solo' | 'couple' | 'family') => void;
}

const RATIO_OPTIONS = [
  { label: 'Portrait', value: '9:16' },
  { label: 'Social', value: '4:5' },
  { label: 'Classic', value: '2:3' },
  { label: 'Square', value: '1:1' },
  { label: 'Land', value: '16:9' },
];

const SettingButton: React.FC<{
  onClick: () => void;
  isActive: boolean;
  children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
  <button
    onClick={onClick}
    className={`w-full py-2 px-1 text-xs font-bold uppercase tracking-wider transition-all duration-200 border
      ${isActive
        ? 'bg-red-600 border-red-600 text-white shadow-md'
        : 'bg-white border-neutral-200 text-neutral-600 hover:border-red-300 hover:text-red-600'
      }`}
  >
    {children}
  </button>
);

export const GenerationSettings: React.FC<GenerationSettingsProps> = ({
  numberOfImages,
  onNumberOfImagesChange,
  aspectRatio,
  onRatioChange,
  matchOriginalFace,
  onMatchOriginalFaceChange,
  matchSkinTone,
  onMatchSkinToneChange,
  composition,
  onCompositionChange
}) => {
  return (
    <div className="space-y-6">
        
        {/* Number of Images */}
        <div>
            <label className="block text-xs font-bold text-neutral-900 mb-2 uppercase tracking-wide">Batch Count</label>
            <div className="relative">
                <input 
                    type="number" 
                    min="1" 
                    max="100"
                    value={numberOfImages}
                    onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (!isNaN(val)) {
                            onNumberOfImagesChange(Math.max(1, Math.min(100, val)));
                        }
                    }}
                    className="w-full p-3 bg-neutral-50 border border-neutral-200 text-neutral-900 font-mono font-semibold focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none border-l border-neutral-200 pl-4 bg-white text-xs font-bold text-neutral-400 uppercase">
                    Images
                </div>
            </div>
        </div>

        {/* Composition Mode */}
         <div>
            <label className="block text-xs font-bold text-neutral-900 mb-2 uppercase tracking-wide">Composition</label>
            <div className="grid grid-cols-3 gap-px bg-neutral-200 border border-neutral-200 p-0.5">
                <SettingButton onClick={() => onCompositionChange('solo')} isActive={composition === 'solo'}>
                    Solo
                </SettingButton>
                <SettingButton onClick={() => onCompositionChange('couple')} isActive={composition === 'couple'}>
                    Duo
                </SettingButton>
                <SettingButton onClick={() => onCompositionChange('family')} isActive={composition === 'family'}>
                    Family
                </SettingButton>
            </div>
        </div>

        {/* Canvas Shape */}
        <div>
            <label className="block text-xs font-bold text-neutral-900 mb-2 uppercase tracking-wide">Aspect Ratio</label>
            <div className="grid grid-cols-5 gap-1">
                {RATIO_OPTIONS.map(opt => (
                    <SettingButton key={opt.value} onClick={() => onRatioChange(opt.value)} isActive={aspectRatio === opt.value}>
                        {opt.label}
                    </SettingButton>
                ))}
            </div>
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <button
                onClick={() => onMatchOriginalFaceChange(!matchOriginalFace)}
                className={`flex items-center justify-between p-3 border transition-all duration-200 ${matchOriginalFace ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200 text-neutral-500'}`}
            >
                <span className="text-xs font-bold uppercase">Face Match</span>
                <div className={`w-3 h-3 rounded-full ${matchOriginalFace ? 'bg-red-500' : 'bg-neutral-200'}`}></div>
            </button>

             <button
                onClick={() => onMatchSkinToneChange(!matchSkinTone)}
                className={`flex items-center justify-between p-3 border transition-all duration-200 ${matchSkinTone ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200 text-neutral-500'}`}
            >
                <span className="text-xs font-bold uppercase">Tone Match</span>
                <div className={`w-3 h-3 rounded-full ${matchSkinTone ? 'bg-red-500' : 'bg-neutral-200'}`}></div>
            </button>
        </div>
    </div>
  );
};