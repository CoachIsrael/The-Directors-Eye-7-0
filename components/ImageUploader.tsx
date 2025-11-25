import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageUpload: (files: FileList) => void;
  onImageRemove: (index: number) => void;
  previews: string[];
  files: File[];
  maxImages: number;
  label?: string;
  subLabel?: string;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neutral-300 group-hover:text-red-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
    onImageUpload, 
    onImageRemove, 
    previews, 
    files, 
    maxImages,
    label = "Upload Photos",
    subLabel = "More images provide better results"
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onImageUpload(event.target.files);
      event.target.value = '';
    }
  };

  const handleClick = () => {
    if (files.length < maxImages) {
        fileInputRef.current?.click();
    }
  };

  const canUploadMore = files.length < maxImages;

  return (
    <div>
      <h2 className="text-sm font-bold mb-1 text-neutral-900 uppercase tracking-wide">{label}</h2>
      <p className="text-xs text-neutral-500 mb-3 font-medium">{subLabel} <span className="text-red-600">({files.length}/{maxImages})</span></p>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        multiple
        disabled={!canUploadMore}
      />
      <div
        onClick={handleClick}
        className={`w-full h-28 border-2 border-dashed ${canUploadMore ? 'border-neutral-300 cursor-pointer hover:border-red-600 hover:bg-red-50/50' : 'border-neutral-200 cursor-default bg-neutral-50'} rounded-none flex items-center justify-center transition-all duration-300 group`}
      >
        <div className="text-center">
            <div className="flex justify-center mb-2"><UploadIcon /></div>
            <p className="text-xs font-semibold text-neutral-400 group-hover:text-red-600 transition-colors uppercase tracking-wide">
                {canUploadMore ? 'Select Files' : 'Limit Reached'}
            </p>
        </div>
      </div>

      {previews.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2">
            {previews.map((src, index) => (
                <div key={src} className="relative aspect-square group shadow-sm">
                    <img src={src} alt={`Preview ${index + 1}`} className="w-full h-full object-cover border border-neutral-200" />
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-start justify-end p-1">
                        <button 
                            onClick={() => onImageRemove(index)}
                            className="h-6 w-6 bg-white text-neutral-900 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors shadow-md"
                            aria-label="Remove image"
                        >
                           <CloseIcon/>
                        </button>
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};