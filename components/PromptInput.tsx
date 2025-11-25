import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onMagicPrompt: () => void;
  isMagicLoading: boolean;
  onOpenPromptBook?: () => void;
}

const MagicWandIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17.674a2.25 2.25 0 01-3.416.52l-2.43-2.58a1.125 1.125 0 011.52-1.664l2.43 2.58a2.25 2.25 0 01-.52 3.416zM19.5 6a2.25 2.25 0 01-3.326.519l-2.6-2.5a1.125 1.125 0 011.54-1.634l2.6 2.5a2.25 2.25 0 01-.514 3.326zM18 9.75a.75.75 0 00.75-.75V7.5a.75.75 0 00-1.5 0v1.5a.75.75 0 00.75.75zM12 21a.75.75 0 00.75-.75v-1.5a.75.75 0 00-1.5 0v1.5A.75.75 0 0012 21zM6 9.75a.75.75 0 00.75-.75V7.5a.75.75 0 00-1.5 0v1.5A.75.75 0 006 9.75zM12 4.5a.75.75 0 00.75-.75V2.25a.75.75 0 00-1.5 0v1.5A.75.75 0 0012 4.5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a.75.75 0 00.75-.75V9a.75.75 0 00-1.5 0v3a.75.75 0 00.75.75z" />
    </svg>
);

const BookIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
);

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onMagicPrompt, isMagicLoading, onOpenPromptBook }) => {
  return (
    <div className="relative">
       <div className="flex justify-between items-end mb-2">
           <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-wide">Vision Description</h2>
       </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe the scene, outfit, lighting, and mood..."
        rows={6}
        className="w-full bg-neutral-50 border border-neutral-200 text-neutral-900 placeholder-neutral-400 p-4 text-base focus:ring-2 focus:ring-red-600 focus:border-red-600 focus:bg-white transition-all duration-200 resize-none outline-none"
      />
      <div className="flex justify-end mt-2 gap-2">
        {onOpenPromptBook && (
            <button
                onClick={onOpenPromptBook}
                className="flex items-center justify-center text-xs font-bold py-2 px-4 bg-white border border-neutral-300 text-neutral-900 hover:border-red-600 hover:text-red-600 transition-colors duration-300 shadow-sm uppercase tracking-wider"
            >
                <BookIcon />
                Holiday Prompts
            </button>
        )}
        <button
            onClick={onMagicPrompt}
            disabled={isMagicLoading || !value.trim()}
            className="flex items-center justify-center text-xs font-bold py-2 px-4 bg-neutral-900 text-white hover:bg-red-600 transition-colors duration-300 shadow-sm disabled:opacity-50 disabled:hover:bg-neutral-900 uppercase tracking-wider"
        >
            {isMagicLoading ? (
                <>
                <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Enhancing...
                </>
            ) : (
                <>
                <MagicWandIcon />
                Enhance Prompt
                </>
            )}
        </button>
      </div>
    </div>
  );
};