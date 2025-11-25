import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { GenerateButton } from './components/GenerateButton';
import { ResultDisplay } from './components/ResultDisplay';
import { GenerationSettings } from './components/GenerationSettings';
import { AdvancedSettings } from './components/AdvancedSettings';
import { PromptBook } from './components/PromptBook';
import { FullGallery } from './components/FullGallery';
import { generateTwinImage, generateMagicPrompt, editGeneratedImage } from './services/geminiService';

export interface GalleryItem {
  id: string;
  imageSrc: string;
  prompt: string;
  aspectRatio: string;
  hairstyle?: string;
  nails?: string;
  outfit?: string;
  skinComplexion?: string;
  lighting?: string;
  background?: string;
  makeup?: string;
  props?: string;
  vehicle?: string;
  composition?: string;
  theme?: string;
}

export type LoadingState = 'regenerating' | 'changing outfit' | 'changing hair color' | 'changing outfit color' | 'editing' | false;

const MAX_IMAGES = 100;
const GALLERY_STORAGE_LIMIT = 500;

const App: React.FC = () => {
  // Subject Images
  const [originalImages, setOriginalImages] = useState<File[]>([]);
  const [originalImagePreviews, setOriginalImagePreviews] = useState<string[]>([]);

  // Style/Reference Images
  const [styleImages, setStyleImages] = useState<File[]>([]);
  const [styleImagePreviews, setStyleImagePreviews] = useState<string[]>([]);

  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<string>('9:16');
  const [numberOfImages, setNumberOfImages] = useState<number>(1);
  const [matchOriginalFace, setMatchOriginalFace] = useState<boolean>(true);
  const [matchSkinTone, setMatchSkinTone] = useState<boolean>(true);

  // New Generation Settings
  const [composition, setComposition] = useState<'solo' | 'couple' | 'family'>('solo');

  // Advanced Settings State
  const [hairstyle, setHairstyle] = useState('Default');
  const [nails, setNails] = useState('Default');
  const [outfit, setOutfit] = useState('Default');
  const [skinComplexion, setSkinComplexion] = useState('Default');
  
  // New Advanced Settings
  const [lighting, setLighting] = useState('Default');
  const [background, setBackground] = useState('Default');
  const [makeup, setMakeup] = useState('Default');
  const [props, setProps] = useState('Default');
  const [vehicle, setVehicle] = useState('Default');
  const [theme, setTheme] = useState('Default');
  const [luxuryMode, setLuxuryMode] = useState(false);

  const [latestCreations, setLatestCreations] = useState<GalleryItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isMagicPromptLoading, setIsMagicPromptLoading] = useState<boolean>(false);
  const [itemIsLoading, setItemIsLoading] = useState<Record<string, LoadingState>>({});
  const [error, setError] = useState<string | null>(null);
  
  // Prompt Book State
  const [showPromptBook, setShowPromptBook] = useState(false);
  // Full Gallery State
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    try {
      const storedGallery = localStorage.getItem('ai-twin-studio-gallery');
      if (storedGallery) {
        setGallery(JSON.parse(storedGallery));
      }
    } catch (e) {
      console.error("Failed to load gallery from localStorage", e);
    }
  }, []);

  useEffect(() => {
    try {
      const galleryToStore = gallery.slice(0, GALLERY_STORAGE_LIMIT);
      localStorage.setItem('ai-twin-studio-gallery', JSON.stringify(galleryToStore));
    } catch (e) {
      console.error("Failed to save gallery to localStorage", e);
    }
  }, [gallery]);

  const handleImageUpload = (files: FileList) => {
    const newFiles = Array.from(files);
    const combined = [...originalImages, ...newFiles].slice(0, MAX_IMAGES);
    setOriginalImages(combined);
    originalImagePreviews.forEach(URL.revokeObjectURL);
    setOriginalImagePreviews(combined.map(file => URL.createObjectURL(file)));
    setError(null);
  };

  const handleImageRemove = (indexToRemove: number) => {
    const newImages = originalImages.filter((_, index) => index !== indexToRemove);
    const newPreviews = originalImagePreviews.filter((_, index) => index !== indexToRemove);
    URL.revokeObjectURL(originalImagePreviews[indexToRemove]);
    setOriginalImages(newImages);
    setOriginalImagePreviews(newPreviews);
  };

  const handleStyleUpload = (files: FileList) => {
    const newFiles = Array.from(files);
    const combined = [...styleImages, ...newFiles].slice(0, MAX_IMAGES);
    setStyleImages(combined);
    styleImagePreviews.forEach(URL.revokeObjectURL);
    setStyleImagePreviews(combined.map(file => URL.createObjectURL(file)));
  };

  const handleStyleRemove = (indexToRemove: number) => {
    const newImages = styleImages.filter((_, index) => index !== indexToRemove);
    const newPreviews = styleImagePreviews.filter((_, index) => index !== indexToRemove);
    URL.revokeObjectURL(styleImagePreviews[indexToRemove]);
    setStyleImages(newImages);
    setStyleImagePreviews(newPreviews);
  };

  const handleMagicPrompt = useCallback(async () => {
    if (!prompt.trim()) return;
    setIsMagicPromptLoading(true);
    setError(null);
    try {
      const magicPrompt = await generateMagicPrompt(prompt);
      setPrompt(magicPrompt.trim());
    } catch (e) {
      console.error(e);
      setError('Failed to generate magic prompt. Please try again.');
    } finally {
      setIsMagicPromptLoading(false);
    }
  }, [prompt]);
  
  const handlePromptSelect = (newPrompt: string, category: 'solo' | 'couple' | 'family') => {
      setPrompt(newPrompt);
      setComposition(category);
      setShowPromptBook(false);
  };

  const handleGenerate = useCallback(async () => {
    if (originalImages.length === 0) {
      setError('Please upload at least one subject image to begin.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setLatestCreations([]);

    const generationOptions = { 
      hairstyle, nails, outfit, skinComplexion,
      lighting, background, makeup, props, vehicle, theme,
      composition, luxuryMode
    };

    const effectivePrompt = prompt.trim() || 'A beautiful, photorealistic studio shot.';

    try {
      const promises = Array.from({ length: numberOfImages }, () =>
        generateTwinImage(
            originalImages, 
            styleImages,
            effectivePrompt, 
            aspectRatio, 
            generationOptions, 
            matchOriginalFace, 
            matchSkinTone
        )
      );
      const results = await Promise.all(promises);
      const newItems: GalleryItem[] = results.map(imageSrc => ({
        id: crypto.randomUUID(),
        imageSrc,
        prompt: effectivePrompt,
        aspectRatio,
        ...generationOptions
      }));
      setLatestCreations(newItems);
      setGallery(prev => [...newItems, ...prev]);
    } catch (e) {
      console.error(e);
      setError('Failed to generate images. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImages, styleImages, prompt, aspectRatio, numberOfImages, hairstyle, nails, outfit, skinComplexion, lighting, background, makeup, props, vehicle, theme, composition, luxuryMode, matchOriginalFace, matchSkinTone]);
  
  const handleAction = useCallback(async (item: GalleryItem, action: 'regenerate' | 'change_outfit' | 'change_hair_color' | 'change_outfit_color') => {
    if (originalImages.length === 0) {
        setError('Please re-select your source image(s) to perform this action.');
        return;
    }
    
    let loadingState: LoadingState = 'regenerating';
    if (action === 'change_outfit') loadingState = 'changing outfit';
    if (action === 'change_hair_color') loadingState = 'changing hair color';
    if (action === 'change_outfit_color') loadingState = 'changing outfit color';

    setItemIsLoading(prev => ({ ...prev, [item.id]: loadingState }));
    setError(null);

    const generationOptions = { 
        hairstyle: item.hairstyle, 
        nails: item.nails, 
        outfit: item.outfit, 
        skinComplexion: item.skinComplexion,
        lighting: item.lighting,
        background: item.background,
        makeup: item.makeup,
        props: item.props,
        vehicle: item.vehicle,
        theme: item.theme,
        composition: item.composition as 'solo' | 'couple' | 'family' | undefined,
        luxuryMode: false,
        action: action === 'regenerate' ? undefined : action,
    };
    
    try {
        const result = await generateTwinImage(originalImages, styleImages, item.prompt, item.aspectRatio, generationOptions, matchOriginalFace, matchSkinTone);
        const newItem: GalleryItem = {
            ...item,
            id: crypto.randomUUID(),
            imageSrc: result,
        };
        setGallery(prev => [newItem, ...prev.filter(i => i.id !== item.id)]);
    } catch (e) {
        console.error(`Failed to ${action} image.`, e);
        setError(`Failed to ${action}. Please try again.`);
    } finally {
        setItemIsLoading(prev => ({ ...prev, [item.id]: false }));
    }
  }, [originalImages, styleImages, matchOriginalFace, matchSkinTone]);

  const handleEdit = useCallback(async (item: GalleryItem, editPrompt: string) => {
      setItemIsLoading(prev => ({ ...prev, [item.id]: 'editing' }));
      setError(null);

      try {
          const result = await editGeneratedImage(item.imageSrc, editPrompt);
          const newItem: GalleryItem = {
              ...item,
              id: crypto.randomUUID(),
              imageSrc: result,
              prompt: editPrompt,
          };
          setGallery(prev => [newItem, ...prev]);
      } catch (e) {
          console.error("Failed to edit image", e);
          setError("Failed to apply edit. Please try again.");
      } finally {
          setItemIsLoading(prev => ({ ...prev, [item.id]: false }));
      }
  }, []);

  const handleDeleteItem = (id: string) => {
    setGallery(prev => prev.filter(item => item.id !== id));
    setLatestCreations(prev => prev.filter(item => item.id !== id));
  };

  const handleClearGallery = () => {
    if (confirm("Are you sure you want to delete all images? This cannot be undone.")) {
        setGallery([]);
        setLatestCreations([]);
    }
  };

  // Section Title Component
  const SectionTitle = ({ number, title }: { number: string, title: string }) => (
    <div className="flex items-baseline gap-3 mb-6 border-b-2 border-red-600/10 pb-2">
        <span className="text-red-600 font-display text-3xl font-bold">{number}</span>
        <h3 className="text-neutral-900 font-bold uppercase tracking-wider text-lg">{title}</h3>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-red-100 selection:text-red-900">
      <div className="w-full max-w-[1900px] mx-auto p-4 sm:p-8">
        <Header onOpenGallery={() => setShowGallery(true)} galleryCount={gallery.length} />
        
        <main className="mt-8">
          {/* 3-Column Layout for Large Screens */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
             
             {/* LEFT: CASTING (3 Cols) */}
             <div className="xl:col-span-3 flex flex-col gap-6">
                <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-lg shadow-neutral-200/50 h-full">
                    <SectionTitle number="01" title="Casting & Refs" />
                    <div className="flex flex-col gap-8">
                        <ImageUploader 
                            label="Subject Photos"
                            onImageUpload={handleImageUpload} 
                            onImageRemove={handleImageRemove}
                            previews={originalImagePreviews} 
                            files={originalImages} 
                            maxImages={MAX_IMAGES}
                        />
                        <ImageUploader 
                            label="Style Reference"
                            subLabel="Clothes / Backgrounds"
                            onImageUpload={handleStyleUpload} 
                            onImageRemove={handleStyleRemove}
                            previews={styleImagePreviews} 
                            files={styleImages} 
                            maxImages={MAX_IMAGES}
                        />
                    </div>
                </div>
             </div>

             {/* CENTER: DIRECTION (5 Cols) */}
             <div className="xl:col-span-5 flex flex-col gap-6">
                <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-lg shadow-neutral-200/50">
                    <SectionTitle number="02" title="Creative Direction" />
                    <PromptInput
                        value={prompt}
                        onChange={setPrompt}
                        onMagicPrompt={handleMagicPrompt}
                        isMagicLoading={isMagicPromptLoading}
                        onOpenPromptBook={() => setShowPromptBook(true)}
                    />
                </div>

                <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-lg shadow-neutral-200/50 flex-grow">
                    <SectionTitle number="03" title="Format & Output" />
                    <GenerationSettings
                        numberOfImages={numberOfImages}
                        onNumberOfImagesChange={setNumberOfImages}
                        aspectRatio={aspectRatio}
                        onRatioChange={setAspectRatio}
                        matchOriginalFace={matchOriginalFace}
                        onMatchOriginalFaceChange={setMatchOriginalFace}
                        matchSkinTone={matchSkinTone}
                        onMatchSkinToneChange={setMatchSkinTone}
                        composition={composition}
                        onCompositionChange={setComposition}
                    />
                    <div className="mt-8 pt-6 border-t border-neutral-100">
                        <GenerateButton
                            onClick={handleGenerate}
                            isLoading={isLoading}
                            isDisabled={originalImages.length === 0 || isMagicPromptLoading}
                            numberOfImages={numberOfImages}
                        />
                         {error && <p className="text-red-600 text-center mt-4 font-medium bg-red-50 py-2 rounded-lg">{error}</p>}
                    </div>
                </div>
             </div>

             {/* RIGHT: STYLING (4 Cols) */}
             <div className="xl:col-span-4 flex flex-col gap-6">
                <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-lg shadow-neutral-200/50 h-full">
                     <SectionTitle number="04" title="Production Design" />
                     <AdvancedSettings 
                        hairstyle={hairstyle} setHairstyle={setHairstyle}
                        nails={nails} setNails={setNails}
                        outfit={outfit} setOutfit={setOutfit}
                        skinComplexion={skinComplexion} setSkinComplexion={setSkinComplexion}
                        lighting={lighting} setLighting={setLighting}
                        background={background} setBackground={setBackground}
                        makeup={makeup} setMakeup={setMakeup}
                        props={props} setProps={setProps}
                        vehicle={vehicle} setVehicle={setVehicle}
                        theme={theme} setTheme={setTheme}
                        luxuryMode={luxuryMode} setLuxuryMode={setLuxuryMode}
                    />
                </div>
             </div>

          </div>

          {/* Results Section */}
          <div className="mt-12 space-y-12">
              {(isLoading || latestCreations.length > 0) && (
                <ResultDisplay
                    title="Latest Prints"
                    isLoading={isLoading}
                    items={latestCreations}
                    onAction={handleAction}
                    onEdit={handleEdit}
                    itemIsLoading={itemIsLoading}
                    placeholderCount={numberOfImages}
                />
              )}

              {gallery.length > 0 && (
                <div className="relative">
                    <ResultDisplay
                        title="Recent Archives"
                        items={gallery.slice(0, 12)}
                        onAction={handleAction}
                        onEdit={handleEdit}
                        itemIsLoading={itemIsLoading}
                    />
                    {gallery.length > 12 && (
                         <div className="text-center mt-8">
                            <button 
                                onClick={() => setShowGallery(true)}
                                className="inline-block px-8 py-3 bg-white border-2 border-neutral-200 text-neutral-500 font-bold uppercase tracking-widest hover:border-red-600 hover:text-red-600 transition-colors"
                            >
                                View All {gallery.length} Photos
                            </button>
                         </div>
                    )}
                </div>
              )}
          </div>

        </main>
      </div>
      
      {showPromptBook && (
        <PromptBook 
            onClose={() => setShowPromptBook(false)}
            onSelectPrompt={handlePromptSelect}
        />
      )}

      {showGallery && (
          <FullGallery 
            items={gallery}
            onClose={() => setShowGallery(false)}
            onDelete={handleDeleteItem}
            onClearAll={handleClearGallery}
          />
      )}
    </div>
  );
};

export default App;