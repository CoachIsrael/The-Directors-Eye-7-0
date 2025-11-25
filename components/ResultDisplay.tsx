import React, { useState } from 'react';
import type { GalleryItem, LoadingState } from '../App';

interface ResultDisplayProps {
  title: string;
  isLoading?: boolean;
  items: GalleryItem[];
  onAction: (item: GalleryItem, action: 'regenerate' | 'change_outfit' | 'change_hair_color' | 'change_outfit_color') => void;
  onEdit: (item: GalleryItem, editPrompt: string) => void;
  itemIsLoading: Record<string, LoadingState>;
  placeholderCount?: number;
}

const PlaceholderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-neutral-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
);

const getAspectRatioStyle = (ratio: string): React.CSSProperties => {
    if (!ratio) return { aspectRatio: '9 / 16' };
    const [w, h] = ratio.split(':').map(Number);
    if (!w || !h) return { aspectRatio: '9 / 16' };
    return { aspectRatio: `${w} / ${h}` };
};

const ActionButton: React.FC<{onClick: () => void, disabled: boolean, children: React.ReactNode, className?: string}> = ({ onClick, disabled, children, className = '' }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`flex-1 flex items-center justify-center text-[10px] sm:text-xs font-bold uppercase tracking-wide py-2 px-2 rounded-none border transition-all disabled:opacity-50 disabled:cursor-wait ${className}`}
    >
        {children}
    </button>
);

const Spinner: React.FC = () => (
    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

interface GalleryCardProps {
    item: GalleryItem;
    loadingState: LoadingState;
    onAction: (item: GalleryItem, action: 'regenerate' | 'change_outfit' | 'change_hair_color' | 'change_outfit_color') => void;
    onEdit: (item: GalleryItem, editPrompt: string) => void;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ item, loadingState, onAction, onEdit }) => {
    const [isEditMode, setIsEditMode] = useState(false);
    const [editPrompt, setEditPrompt] = useState('');
    
    const isDisabled = !!loadingState;

    const handleSave = () => {
        const link = document.createElement('a');
        link.href = `data:image/jpeg;base64,${item.imageSrc}`;
        
        // Create a sanitized filename from the prompt
        const safePrompt = item.prompt.replace(/[^a-z0-9\s]/gi, '').trim().replace(/\s+/g, '_');
        const fileName = `director_eye_vol1_${safePrompt.slice(0, 30) || 'print'}.jpeg`;
        
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleApplyEdit = () => {
        if (editPrompt.trim()) {
            onEdit(item, editPrompt);
            setIsEditMode(false);
            setEditPrompt('');
        }
    };

    return (
        <div className="bg-white rounded-none overflow-hidden flex flex-col group border border-neutral-200 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300">
            <div style={getAspectRatioStyle(item.aspectRatio)} className="w-full relative bg-neutral-100">
                <img src={`data:image/jpeg;base64,${item.imageSrc}`} alt={`Generated twin: ${item.prompt}`} className="w-full h-full object-cover" />
                
                {isDisabled && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2 z-10">
                        <div className="bg-red-600 text-white p-2 rounded-full"><Spinner /></div>
                        <span className="text-xs font-bold text-red-600 uppercase tracking-widest">{loadingState}...</span>
                    </div>
                )}
            </div>
            <div className="p-3 bg-white border-t border-neutral-100">
                {!isEditMode ? (
                    <>
                        <p className="text-xs text-neutral-500 truncate mb-3 font-serif italic" title={item.prompt}>"{item.prompt}"</p>
                        <div className="flex items-center gap-2 mb-2">
                            <ActionButton onClick={handleSave} disabled={isDisabled} className="bg-neutral-900 border-neutral-900 text-white hover:bg-red-600 hover:border-red-600">
                                Save
                            </ActionButton>
                            <ActionButton onClick={() => setIsEditMode(true)} disabled={isDisabled} className="bg-white border-neutral-300 text-neutral-900 hover:border-red-500 hover:text-red-600">
                                <SparklesIcon />
                                Edit
                            </ActionButton>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <ActionButton onClick={() => onAction(item, 'change_outfit')} disabled={isDisabled} className="bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-white hover:border-red-400 hover:text-red-600">
                                Outfit
                            </ActionButton>
                            <ActionButton onClick={() => onAction(item, 'change_hair_color')} disabled={isDisabled} className="bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-white hover:border-red-400 hover:text-red-600">
                                Hair
                            </ActionButton>
                            <ActionButton onClick={() => onAction(item, 'change_outfit_color')} disabled={isDisabled} className="bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-white hover:border-red-400 hover:text-red-600">
                                Color
                            </ActionButton>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col h-full animate-fadeIn">
                        <textarea
                            value={editPrompt}
                            onChange={(e) => setEditPrompt(e.target.value)}
                            placeholder="Enter direction..."
                            className="w-full bg-neutral-50 border border-neutral-300 p-2 text-xs text-neutral-900 focus:ring-1 focus:ring-red-600 focus:border-red-600 focus:outline-none mb-2 resize-none h-24"
                        />
                        <div className="flex gap-2 mt-auto">
                            <button 
                                onClick={() => setIsEditMode(false)} 
                                className="flex-1 text-xs font-bold uppercase py-2 border border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleApplyEdit} 
                                disabled={!editPrompt.trim()}
                                className="flex-1 text-xs font-bold uppercase py-2 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ title, isLoading = false, items, onAction, onEdit, itemIsLoading, placeholderCount = 0 }) => {

  const renderContent = () => {
    if (isLoading) {
      return Array.from({ length: placeholderCount }).map((_, index) => (
        <div key={index} style={getAspectRatioStyle('9:16')} className="w-full bg-neutral-100 animate-pulse border border-neutral-200"></div>
      ));
    }

    if (!items || items.length === 0) {
      return (
        <div className="col-span-full h-48 flex flex-col items-center justify-center text-center border-2 border-dashed border-neutral-200 rounded-xl">
          <PlaceholderIcon/>
          <p className="mt-4 font-bold text-neutral-300 uppercase tracking-widest">Empty Gallery</p>
        </div>
      );
    }

    return items.map((item) => (
        <GalleryCard
            key={item.id}
            item={item}
            loadingState={itemIsLoading[item.id] || false}
            onAction={onAction}
            onEdit={onEdit}
        />
    ));
  };

  return (
    <section>
        <div className="flex items-center gap-4 mb-8">
             <h2 className="text-4xl font-display font-black text-neutral-900 uppercase tracking-tighter">{title}</h2>
             <div className="h-1 flex-grow bg-neutral-100"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {renderContent()}
        </div>
    </section>
  );
};