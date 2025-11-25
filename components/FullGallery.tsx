import React, { useState } from 'react';
import type { GalleryItem } from '../App';

interface FullGalleryProps {
    items: GalleryItem[];
    onClose: () => void;
    onDelete: (id: string) => void;
    onClearAll: () => void;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const FullGallery: React.FC<FullGalleryProps> = ({ items, onClose, onDelete, onClearAll }) => {
    const [isZipping, setIsZipping] = useState(false);

    const handleDownloadAll = async () => {
        if (items.length === 0) return;
        setIsZipping(true);
        
        try {
            // @ts-ignore
            const JSZip = window.JSZip;
            if (!JSZip) {
                alert("Zip library not loaded. Please refresh.");
                return;
            }

            const zip = new JSZip();
            const folder = zip.folder("directors_eye_studio");

            items.forEach((item, index) => {
                // Clean filename
                const safePrompt = item.prompt.replace(/[^a-z0-9]/gi, '_').slice(0, 50);
                const filename = `print_${index + 1}_${safePrompt}.jpeg`;
                folder.file(filename, item.imageSrc, { base64: true });
            });

            const content = await zip.generateAsync({ type: "blob" });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(content);
            link.download = "studio_collection.zip";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        } catch (e) {
            console.error("Failed to zip images", e);
            alert("Failed to create zip file.");
        } finally {
            setIsZipping(false);
        }
    };

    const handleDownloadSingle = (item: GalleryItem) => {
        const link = document.createElement('a');
        link.href = `data:image/jpeg;base64,${item.imageSrc}`;
        const safePrompt = item.prompt.replace(/[^a-z0-9\s]/gi, '').trim().replace(/\s+/g, '_');
        link.download = `director_eye_${safePrompt.slice(0, 30)}.jpeg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="fixed inset-0 z-50 bg-white flex flex-col animate-fadeIn">
            {/* Header */}
            <div className="px-6 py-4 border-b-4 border-red-600 flex justify-between items-center bg-white shrink-0">
                <div className="flex items-center gap-4">
                    <h2 className="text-3xl sm:text-4xl font-display font-black text-neutral-900 uppercase tracking-tighter">Studio Gallery</h2>
                    <span className="bg-neutral-100 text-neutral-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        {items.length} Photos
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    {items.length > 0 && (
                        <>
                            <button 
                                onClick={onClearAll}
                                className="hidden sm:flex items-center gap-2 px-4 py-2 border border-neutral-200 text-neutral-500 hover:text-red-600 hover:border-red-600 transition-colors text-xs font-bold uppercase tracking-wider"
                            >
                                <TrashIcon />
                                Clear All
                            </button>
                            <button 
                                onClick={handleDownloadAll}
                                disabled={isZipping}
                                className="flex items-center gap-2 px-6 py-2 bg-neutral-900 text-white hover:bg-red-600 transition-colors text-xs font-bold uppercase tracking-wider shadow-lg"
                            >
                                {isZipping ? (
                                    <span className="animate-pulse">Zipping...</span>
                                ) : (
                                    <>
                                        <DownloadIcon />
                                        Download All
                                    </>
                                )}
                            </button>
                        </>
                    )}
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-neutral-100 rounded-full transition-colors ml-2"
                    >
                        <CloseIcon />
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto bg-neutral-50 p-6 custom-scrollbar">
                {items.length === 0 ? (
                     <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                        <p className="text-2xl font-display font-bold text-neutral-300 uppercase">Gallery is Empty</p>
                        <p className="text-neutral-400 mt-2">Start creating to fill your studio.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {items.map((item) => (
                            <div key={item.id} className="relative group aspect-[9/16] bg-neutral-200 overflow-hidden border border-neutral-200 shadow-sm hover:shadow-xl hover:border-red-600 transition-all duration-300">
                                <img 
                                    src={`data:image/jpeg;base64,${item.imageSrc}`} 
                                    alt="Gallery Item" 
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-neutral-900/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-4">
                                    <p className="text-white text-[10px] line-clamp-3 text-center font-medium opacity-80 mb-2">
                                        {item.prompt}
                                    </p>
                                    <button 
                                        onClick={() => handleDownloadSingle(item)}
                                        className="w-full py-2 bg-white text-neutral-900 hover:bg-red-600 hover:text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                                    >
                                        Download
                                    </button>
                                    <button 
                                        onClick={() => onDelete(item.id)}
                                        className="w-full py-2 border border-white/20 text-white hover:bg-white hover:text-red-600 text-[10px] font-bold uppercase tracking-wider transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};