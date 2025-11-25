import React from 'react';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  isDisabled: boolean;
  numberOfImages: number;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick, isLoading, isDisabled, numberOfImages }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading || isDisabled}
      className="w-full group relative flex items-center justify-center text-lg sm:text-xl font-black uppercase tracking-widest py-5 px-6 bg-red-600 text-white hover:bg-neutral-900 transition-all duration-500 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
    >
      <span className="relative z-10 flex items-center gap-3">
        {isLoading ? (
            <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing
            </>
        ) : (
            <>
            Generate {numberOfImages} Print{numberOfImages > 1 ? 's' : ''}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            </>
        )}
      </span>
    </button>
  );
};