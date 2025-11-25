import React from 'react';

interface HeaderProps {
    onOpenGallery?: () => void;
    galleryCount?: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenGallery, galleryCount = 0 }) => {
  return (
    <header className="relative text-center py-8 border-b-4 border-red-600 mb-8 bg-white">
      <h1 className="text-6xl sm:text-8xl font-display font-black text-red-600 tracking-tighter uppercase leading-none">
        The Director's Eye
      </h1>
      <div className="flex items-center justify-center gap-4 mt-4">
        <div className="h-px bg-neutral-300 w-12 md:w-32"></div>
        <p className="text-neutral-900 font-bold tracking-[0.2em] uppercase text-sm md:text-base">
          Studio Edition • Vol. 01
        </p>
        <div className="h-px bg-neutral-300 w-12 md:w-32"></div>
      </div>

      {onOpenGallery && (
          <div className="absolute top-4 right-4 md:top-1/2 md:-translate-y-1/2 md:right-8">
            <button 
                onClick={onOpenGallery}
                className="flex items-center gap-2 bg-neutral-900 text-white px-4 py-2 md:py-3 rounded-none hover:bg-red-600 transition-all duration-300 shadow-lg group"
            >
                <span className="font-bold uppercase text-xs tracking-widest">Studio Gallery</span>
                <span className="bg-white text-neutral-900 text-[10px] font-bold px-1.5 py-0.5 rounded-sm group-hover:text-red-600">{galleryCount}</span>
            </button>
          </div>
      )}
    </header>
  );
};