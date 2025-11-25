import React, { useState } from 'react';

interface AdvancedSettingsProps {
    hairstyle: string;
    setHairstyle: (s: string) => void;
    nails: string;
    setNails: (s: string) => void;
    outfit: string;
    setOutfit: (s: string) => void;
    skinComplexion: string;
    setSkinComplexion: (s: string) => void;
    
    // New Props
    lighting: string;
    setLighting: (s: string) => void;
    background: string;
    setBackground: (s: string) => void;
    makeup: string;
    setMakeup: (s: string) => void;
    props: string;
    setProps: (s: string) => void;
    vehicle: string;
    setVehicle: (s: string) => void;
    theme: string;
    setTheme: (s: string) => void;
    luxuryMode: boolean;
    setLuxuryMode: (b: boolean) => void;
}

const SettingButton: React.FC<{
  onClick: () => void;
  isActive: boolean;
  children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
  <button
    onClick={onClick}
    className={`w-full py-2 px-2 text-[10px] sm:text-xs font-bold uppercase tracking-wide border transition-all duration-200 truncate
      ${isActive
        ? 'bg-neutral-900 border-neutral-900 text-white'
        : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-neutral-900'
      }`}
  >
    {children}
  </button>
);

interface OptionGroupProps {
    label: string;
    options: readonly string[];
    selected: string;
    onSelect: (option: string) => void;
}

const OptionGroup: React.FC<OptionGroupProps> = ({ label, options, selected, onSelect }) => (
    <div className="mb-4">
        <label className="block text-[10px] font-bold text-red-600 mb-2 uppercase tracking-widest">{label}</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {options.map(opt => (
                <SettingButton
                    key={opt}
                    onClick={() => onSelect(opt)}
                    isActive={selected === opt}
                >
                    {opt}
                </SettingButton>
            ))}
        </div>
    </div>
);

// CONSTANTS
const COMPLEXION_OPTIONS = ['Default', 'Glowing', 'Matte', 'Dewy', 'Satin', 'Porcelain'] as const;

const HAIRSTYLE_OPTIONS = [
  'Default',
  // Short & Edgy
  'Pixie Cut', 'Buzz Cut', 'Crew Cut', 'Undercut', 'Faux Hawk', 'Mohawk', 'Pompadour', 'Quiff', 'Fade', 'Side Part', 'Slicked Back', 'Spiky',
  // Bob & Mid-Length
  'Classic Bob', 'Asymmetrical Bob', 'Lob (Long Bob)', 'Shag Cut', 'Mullet', 'Wolf Cut', 'Layered Cut', 'Feathered 70s',
  // Long & Flowing
  'Straight Long', 'Straight Sleek', 'Long Layers', 'Deep Waves', 'Beach Waves', 'Finger Waves', 'Loose Curls', 'Tight Curls', 'Natural Curls', 'Big Voluminous Curls', 'Mermaid Hair',
  // Updos & Formal
  'Messy Bun', 'Top Knot', 'Low Bun', 'Chignon', 'French Twist', 'Space Buns', 'Half-Up Half-Down',
  // Ponytails
  'High Ponytail', 'Low Ponytail', 'Bubble Ponytail', 'Sleek Ponytail', 'Pigtails',
  // Braids & Textured
  'French Braid', 'Dutch Braid', 'Fishtail Braid', 'Box Braids', 'Cornrows', 'Dreadlocks', 'Locs', 'Faux Locs', 'Twists', 'Senegalese Twists', 'Bantu Knots', 'Afro', 'Afro Puffs',
  // Bangs & Vintage
  'Curtain Bangs', 'Blunt Bangs', 'Side-Swept Bangs', 'Wispy Bangs', 'Vintage Pin Curls', 'Victory Rolls', 'Hollywood Glam'
] as const;

const NAIL_OPTIONS = [
  'Default',
  // Luxury Designers
  'Chanel Logo Design', 'Louis Vuitton Monogram', 'Gucci Pattern', 'Dior Oblique', 'Prada Triangle Accent', 
  'Hermès Orange & H', 'Fendi Zucca Print', 'Versace Medusa Gold', 'Burberry Plaid', 'Balenciaga Typography',
  'Saint Laurent YSL', 'Tiffany Blue Box', 'Cartier Red & Gold', 'Valentino Rockstud', 'Givenchy 4G Logo',
  'Alexander McQueen Skull', 'Dolce & Gabbana Floral', 'Off-White Striped', 'Supreme Red Box', 'Rolex Crown Green',
  
  // Classic Colors
  'Classic Red', 'Deep Burgundy', 'Jet Black', 'Pure White', 'Nude Beige', 'Soft Pink', 'Hot Pink', 
  'Neon Green', 'Electric Blue', 'Royal Blue', 'Emerald Green', 'Lavender', 'Pastel Yellow', 'Coral', 
  'Turquoise', 'Chocolate Brown', 'Slate Grey', 'Midnight Blue', 'Olive Green', 'Mustard Yellow',

  // French Variations
  'Classic French Tip', 'Micro French', 'Deep V French', 'Black Tip French', 'Red Tip French', 
  'Gold Tip French', 'Silver Tip French', 'Glitter Ombre French', 'Double French', 'Neon French',
  
  // Finishes & Textures
  'Silver Chrome', 'Gold Chrome', 'Rose Gold Chrome', 'Matte Black', 'Matte Red', 'High Gloss Nude', 
  'Holographic Silver', 'Iridescent Pearl', 'Velvet Texture', 'Cat Eye Galaxy', 'Magnetic Aura', 
  'Glitter Gradient', 'Sugar Effect', 'Jelly Nails', 'Metallic Mirror', 'Glazed Donut',

  // Art & Patterns
  'Marble Stone', 'Rose Quartz', 'Jade Stone', 'Tortoise Shell', 'Leopard Print', 'Zebra Print', 
  'Snake Skin', 'Crocodile Texture', 'Cow Print', 'Cherry Art', 'Strawberry Art', 'Floral Hand-painted', 
  'Abstract Swirls', 'Geometric Lines', 'Negative Space', 'Polka Dots', 'Checkerboard', 'Flame Art', 
  'Star Constellations', 'Cloud Design', 'Evil Eye', 'Y2K Aesthetics', 'Graffiti Art', 'Pop Art',

  // Embellishments
  'Rhinestone Encrusted', 'Swarovski Crystal', 'Pearl Accents', '3D Bows', 'Gold Foil Flakes', 
  'Silver Foil', 'Chain Accents', 'Pierced Nail Charm', 'Dried Flowers', 'Caviar Beads',
  
  // Shapes & Lengths
  'Long Coffin Nude', 'Sharp Stiletto Black', 'Short Square Red', 'Almond Milky White', 'Duck Nails'
] as const;

const MAKEUP_OPTIONS = ['Default', 'Natural', 'Glam', 'Smokey', 'No Makeup', 'Avant-garde', 'Festive'] as const;

const LIGHTING_OPTIONS = ['Default', 'Studio', 'Natural', 'Golden Hour', 'Neon', 'Cinematic', 'Moody', 'Concert'] as const;

const BACKGROUND_OPTIONS = [
    'Default',
    // Studio & Basic
    'Studio Grey', 'Studio White', 'Studio Black', 'Textured Canvas',
    // Luxury & Interiors
    'Luxury Interior', 'Penthouse Suite', 'Private Jet Interior', 'Superyacht Deck', 'Marble Staircase', 'Velvet VIP Lounge', 'Vintage Library', 'Modern Art Gallery', 'Royal Palace Hall', 'Casino Royal', 'Grand Opera House', 'Malibu Beach House',
    // Urban & City
    'City Street', 'New York Rooftop', 'Tokyo Neon Streets', 'Parisian Café', 'London Bridge', 'Dubai Skyline', 'Venice Canals', 'Kyoto Streets', 'Graffiti Wall', 'Industrial Warehouse',
    // Nature & Scenic
    'Nature', 'Tropical Rainforest', 'Sahara Desert Dunes', 'Swiss Alps', 'Icelandic Glacier', 'Tuscany Vineyard', 'Amalfi Coast', 'Bora Bora Bungalow', 'Bamboo Forest', 'Flower Field', 'Autumn Park', 'Cherry Blossom Lane', 'Sunset Cliffside', 'Moonlight Lake', 'Aurora Borealis',
    // Seasonal & Themes
    'Snowy Winter', 'Arctic & Polar Bear', 'Holiday Decor', 'Music Video Set', 'Red Carpet Event', 'Fashion Runway',
    // Fantasy & Sci-Fi
    'Cyberpunk Alley', 'Space Station', 'Mars Colony', 'Fairy Tale Forest', 'Underwater Reef', 'Cloud Kingdom', 'Steampunk Workshop',
    // Historical
    'Gothic Cathedral', 'Ancient Roman Ruins', 'Egyptian Pyramids', 'Medieval Castle', 'Santorini Views'
] as const;

const OUTFIT_OPTIONS = ['Default', 'Gown', 'Blouse', 'Leather', 'Casual', 'Cocktail', 'Business', 'Winter Fashion', 'Party/Holiday'] as const;
const PROP_OPTIONS = ['Default', 'Flowers', 'Vintage Camera', 'Polar Bear', 'Champagne', 'Jewelry', 'Musical Instrument', 'Winter Gear'] as const;
const VEHICLE_OPTIONS = ['Default', 'Rolls Royce', 'Ferrari', 'Lamborghini', 'Porsche 911', 'Bentley', 'Aston Martin', 'Bugatti', 'G-Wagon', 'Classic Mustang'] as const;
const THEME_OPTIONS = ['Default', 'Winter Holiday', 'Music Video', 'City Life', 'Family Reunion', 'Cyberpunk', 'Vintage Film', 'Ethereal'] as const;

export const AdvancedSettings: React.FC<AdvancedSettingsProps> = (props) => {
    const [activeTab, setActiveTab] = useState<'style' | 'look' | 'scene'>('style');

    return (
        <div className="h-full flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-neutral-200 mb-6">
                {(['style', 'look', 'scene'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 text-xs font-black uppercase tracking-wider transition-colors border-b-2 ${
                            activeTab === tab 
                            ? 'border-red-600 text-red-600' 
                            : 'border-transparent text-neutral-400 hover:text-neutral-600'
                        }`}
                    >
                        {tab === 'look' ? 'Appearance' : tab === 'scene' ? 'Environment' : 'Style'}
                    </button>
                ))}
            </div>

            <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar flex-grow">
                {activeTab === 'look' && (
                    <div className="animate-fadeIn space-y-6">
                        <OptionGroup label="Skin Finish" options={COMPLEXION_OPTIONS} selected={props.skinComplexion} onSelect={props.setSkinComplexion} />
                        <OptionGroup label="Makeup Look" options={MAKEUP_OPTIONS} selected={props.makeup} onSelect={props.setMakeup} />
                        <OptionGroup label="Hair Styling" options={HAIRSTYLE_OPTIONS} selected={props.hairstyle} onSelect={props.setHairstyle} />
                        <OptionGroup label="Nail Art" options={NAIL_OPTIONS} selected={props.nails} onSelect={props.setNails} />
                    </div>
                )}

                {activeTab === 'scene' && (
                    <div className="animate-fadeIn space-y-6">
                        <OptionGroup label="Lighting Setup" options={LIGHTING_OPTIONS} selected={props.lighting} onSelect={props.setLighting} />
                        <OptionGroup label="Set Location" options={BACKGROUND_OPTIONS} selected={props.background} onSelect={props.setBackground} />
                    </div>
                )}

                {activeTab === 'style' && (
                    <div className="animate-fadeIn space-y-6">
                        <div className="mb-6">
                            <label className={`flex items-center justify-between p-4 border-2 rounded-none cursor-pointer transition-all duration-300 ${props.luxuryMode ? 'border-yellow-600 bg-yellow-50' : 'border-neutral-200 hover:border-neutral-300'}`}>
                                <div>
                                    <span className={`font-bold text-sm uppercase tracking-wider ${props.luxuryMode ? 'text-yellow-800' : 'text-neutral-900'}`}>Luxury Mode</span>
                                    <p className="text-xs text-neutral-500 mt-1">Opulent textures, gold accents, high fashion.</p>
                                </div>
                                <div className={`w-5 h-5 border-2 flex items-center justify-center ${props.luxuryMode ? 'border-yellow-600 bg-yellow-600' : 'border-neutral-300'}`}>
                                     {props.luxuryMode && <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>}
                                </div>
                                <input 
                                    type="checkbox" 
                                    checked={props.luxuryMode} 
                                    onChange={(e) => props.setLuxuryMode(e.target.checked)}
                                    className="hidden"
                                />
                            </label>
                        </div>
                        <OptionGroup label="Visual Theme" options={THEME_OPTIONS} selected={props.theme} onSelect={props.setTheme} />
                        <OptionGroup label="Wardrobe" options={OUTFIT_OPTIONS} selected={props.outfit} onSelect={props.setOutfit} />
                        <OptionGroup label="Luxury Vehicles" options={VEHICLE_OPTIONS} selected={props.vehicle} onSelect={props.setVehicle} />
                        <OptionGroup label="Props & Elements" options={PROP_OPTIONS} selected={props.props} onSelect={props.setProps} />
                    </div>
                )}
            </div>
        </div>
    );
};