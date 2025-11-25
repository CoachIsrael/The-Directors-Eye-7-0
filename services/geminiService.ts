
import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        resolve('');
      }
    };
    reader.readAsDataURL(file);
  });
  const base64EncodedData = await base64EncodedDataPromise;
  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

export const generateMagicPrompt = async (userInput: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `You are an AI assistant for a photorealistic twin image generator. Your task is to transform a user's descriptive text into a concise, evocative, and artistic prompt suitable for generating a stunning AI twin. The prompt should capture the essence of the user's request, whether it's for a casual look or a magnificent, artistic image. Focus on key visual elements like style, lighting, clothing, and mood. The output should be a single, powerful phrase or short sentence. Do not add any conversational text, explanations, or quotation marks. Only return the prompt.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: userInput,
    config: {
      systemInstruction: systemInstruction,
    }
  });

  return response.text;
};

interface GenerationOptions {
    hairstyle?: string;
    nails?: string;
    outfit?: string;
    skinComplexion?: string;
    lighting?: string;
    background?: string;
    makeup?: string;
    props?: string;
    vehicle?: string;
    theme?: string;
    composition?: 'solo' | 'couple' | 'family';
    luxuryMode?: boolean;
    action?: 'change_outfit' | 'change_hair_color' | 'change_outfit_color';
}

export const generateTwinImage = async (
    imageFiles: File[], 
    styleReferenceFiles: File[],
    prompt: string, 
    aspectRatio: string, 
    options: GenerationOptions = {},
    matchOriginalFace: boolean = true,
    matchSkinTone: boolean = true
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Convert Subject Images
  const subjectParts = await Promise.all(imageFiles.map(file => fileToGenerativePart(file)));
  // Convert Style Reference Images
  const styleParts = await Promise.all(styleReferenceFiles.map(file => fileToGenerativePart(file)));
  
  const finalPrompt = prompt;

  let customizationDirectives = '';
  
  if (options.action === 'change_outfit') {
    customizationDirectives = `
8.  **Targeted Customizations:**
    *   You are performing a targeted edit. The subject's facial identity, pose, and background MUST be preserved perfectly.
    *   Apply ONLY the following change:
    *   **New Outfit:** Change the subject's outfit to something completely new and stylish. Be creative.
    `;
  } else if (options.action === 'change_hair_color') {
    customizationDirectives = `
8.  **Targeted Customizations:**
    *   You are performing a targeted edit. The subject's facial identity, pose, and background MUST be preserved perfectly.
    *   Apply ONLY the following change:
    *   **New Hair Color:** Change the subject's hair color to a new, flattering color that is different from the original.
    `;
  } else if (options.action === 'change_outfit_color') {
     customizationDirectives = `
8.  **Targeted Customizations:**
    *   You are performing a targeted edit. The subject's facial identity, pose, and background MUST be preserved perfectly.
    *   Apply ONLY the following change:
    *   **New Outfit Color:** Change the color of the subject's current outfit to a new, complementary color. Do not change the style of the outfit, only its color.
    `;
  } else {
    const hasCustomizations = (options.hairstyle && options.hairstyle !== 'Default') ||
                              (options.nails && options.nails !== 'Default') ||
                              (options.outfit && options.outfit !== 'Default') ||
                              (options.lighting && options.lighting !== 'Default') ||
                              (options.background && options.background !== 'Default') ||
                              (options.makeup && options.makeup !== 'Default') ||
                              (options.props && options.props !== 'Default') ||
                              (options.vehicle && options.vehicle !== 'Default') ||
                              (options.theme && options.theme !== 'Default');

    if (hasCustomizations || options.luxuryMode) {
        customizationDirectives = `
8.  **Targeted Customizations & Style Injection:**
    *   Apply the following specific customizations while maintaining the subject's identity:
    ${(options.theme && options.theme !== 'Default') ? `*   **Overall Theme/Vibe:** The image must strictly adhere to the "${options.theme}" theme.\n` : ''}
    ${(options.outfit && options.outfit !== 'Default') ? `*   **Outfit:** Restyle the subject in: "${options.outfit}".\n` : ''}
    ${(options.hairstyle && options.hairstyle !== 'Default') ? `*   **Hairstyle:** Restyle the subject's hair to: "${options.hairstyle}".\n` : ''}
    ${(options.nails && options.nails !== 'Default') ? `*   **Nails:** Apply nail style: "${options.nails}".\n` : ''}
    ${(options.makeup && options.makeup !== 'Default') ? `*   **Makeup:** Apply makeup style: "${options.makeup}".\n` : ''}
    ${(options.lighting && options.lighting !== 'Default') ? `*   **Lighting Mood:** Set the lighting to: "${options.lighting}".\n` : ''}
    ${(options.background && options.background !== 'Default') ? `*   **Background:** Place the subject in: "${options.background}".\n` : ''}
    ${(options.vehicle && options.vehicle !== 'Default') ? `*   **Vehicle:** The subject should be posing with or inside a "${options.vehicle}". Ensure the vehicle is rendered with automotive photography precision.\n` : ''}
    ${(options.props && options.props !== 'Default') ? `*   **Props:** Include the following element: "${options.props}".\n` : ''}
    ${options.luxuryMode ? `*   **LUXURY MODE:** Infuse the image with extreme opulence. Use rich textures (velvet, silk, gold), high-end fashion aesthetics, and an atmosphere of expensive exclusivity. The image should look like a billion-dollar lifestyle campaign.\n` : ''}
        `;
    }
  }

  const compositionDirective = options.composition === 'couple'
    ? `*   **DUO/COUPLE MODE:** Create a composition featuring the primary subject alongside a partner. The primary subject MUST match the provided reference face. The partner should complement the subject in style and mood.`
    : options.composition === 'family'
    ? `*   **FAMILY MODE:** Create a family portrait composition. The primary subject (matching the reference face) should be the central figure, surrounded by family members in a cohesive, heartwarming arrangement.`
    : `*   **SOLO MODE:** Focus exclusively on the single subject provided in the reference images.`;
  
  const skinToneDirective = matchSkinTone
    ? `*   **Skin Tone Consistency:** The subject's base skin tone MUST be retained consistently. The lighting will brighten the skin's appearance, but the underlying tone and complexion must be identical to the reference.`
    : `*   **Skin Tone Artistic Freedom:** The subject's skin tone should be realistic and flattering, while being visibly lighter or adjusted to suit the lighting. You have artistic freedom to adjust it from the reference photo.`;

  const identityPreservationDirective = matchOriginalFace 
    ? `1.  **Identical Twin Replication (ABSOLUTE, NON-NEGOTIABLE PRIORITY):**
    *   **The Same Person, Identical Twin Standard:** The primary, unbreakable rule is to generate a new photograph of the **exact same individual** from the reference photos. The result must be an identical twin, indistinguishable from the source.
    *   **Uncompromising Facial Structure Lock:** You MUST perform a deep forensic analysis of the reference photos to lock in all facial markers.
        *   **Zero Deviation Mandate:** The variance in key facial landmarks (distance between eyes, nose bridge width, lip curvature, jawline angle) MUST be less than 1%.
    *   **100% Feature Integrity:** Replicate all facial features with absolute accuracy: Eyes, Nose, Lips, Hairline.
    ${skinToneDirective}`
    : `1.  **High-Fidelity Likeness (HIGHEST PRIORITY):**
    *   **The Same Person:** This is the most critical rule. The goal is to create a new photograph of the **exact same individual** shown in the reference photos.
    *   **Strong Likeness:** Ensure the generated face is a very strong match to the person in the reference photos.
    ${skinToneDirective}`;
    
  const skinComplexionDirective = (options.skinComplexion && options.skinComplexion !== 'Default')
    ? `*   **Complexion:** The skin must have a specific, professionally-achieved finish: a **${options.skinComplexion.toLowerCase()} complexion**.`
    : '';

  const styleReferenceDirective = styleReferenceFiles.length > 0
    ? `*   **Style & Vibe Reference:** Additional images have been provided to define the **Style, Clothing, or Vibe**. Use these secondary images to determine the outfit, background style, or color palette, but **DO NOT** use the faces from these style reference images. Only use the face from the primary Subject Images.`
    : '';

  const masterPrompt = `System Instruction: You are an AI art director for a world-class beauty and fashion photoshoot. Your goal is to generate a flawless, 8K Ultra-High Resolution, hyper-realistic image.

Task: Create a new, breathtakingly realistic image based on the provided references, styled according to the following directives.

**Core Directives & Priority Order:**

${identityPreservationDirective}

${compositionDirective}

${styleReferenceDirective}

2.  **Luminous High-Key Lighting & Quality:**
    *   **4K/8K Resolution:** The image must be generated with maximum detail, suitable for large format printing. Sharp focus, micro-details in skin and fabric.
    *   **Masterpiece Quality:** Every pixel must be perfect. No artifacts, no blur.
    *   **Lighting:** Employ a sophisticated, multi-point studio lighting setup unless specified otherwise.
    *   **Luminous Skin Effect:** The subject's skin must appear luminous and glowing.

3.  **Camera & Lens Simulation:**
    *   **Camera:** Simulate a high-end medium format camera (e.g., Hasselblad or Phase One).
    *   **Lens:** Use a professional portrait lens with a wide aperture for depth.

4.  **Skin, Makeup & Finish:**
    *   **Makeup:** Flawless, professional makeup application.
    ${skinComplexionDirective}
    *   **Finish:** Skin should have a flawless, professional, satin finish.
    *   **Texture:** Skin must be hyper-realistic, showing natural texture.

5.  **Styling & Appearance:**
    *   **Perfect Hair:** Hair must be impeccably styled.
    *   **No Tattoos:** The subject must have clear skin (unless original has them and we are preserving).

6.  **Composition & Framing:**
    *   **Framing:** Ensure the subject is properly framed within the ${aspectRatio} aspect ratio.

7.  **Post-Processing & Final Polish:**
    *   **Color Grading:** Apply professional-grade color grading.
    *   **Retouching:** Meticulous blemish removal while preserving texture.

${customizationDirectives}

9.  **User Prompt Adherence:** Seamlessly integrate the user's creative vision: "${finalPrompt}".

Output only the final image. Do not include any text.`;

  // Combine subject images (first) and style images (second)
  // We rely on the prompt to tell the model which is which, but generally sending subject first helps.
  const parts = [...subjectParts, ...styleParts, { text: masterPrompt }];

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: parts,
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return part.inlineData.data;
    }
  }

  throw new Error("No image data found in the response from Gemini API.");
};

export const editGeneratedImage = async (
    base64Image: string,
    editPrompt: string
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable is not set.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const imagePart = {
        inlineData: {
            data: base64Image,
            mimeType: 'image/jpeg',
        },
    };

    const textPart = {
        text: `Edit the following image based on this instruction: ${editPrompt}. Maintain the high-quality photorealistic style of the original. Return only the edited image.`
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [imagePart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }

    throw new Error("No image data found in the response from Gemini API.");
};
