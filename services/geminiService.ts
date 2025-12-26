
import { GoogleGenAI } from "@google/genai";

export const performTryOn = async (personBase64: string, garmentBase64: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Prepare data for Gemini (removing the data:image/png;base64, prefix)
  const personData = personBase64.split(',')[1];
  const garmentData = garmentBase64.split(',')[1];

  const prompt = `
    TASK: High-Fidelity Virtual Try-On.
    
    OBJECTIVE:
    1. Identify the person in Image 1.
    2. Identify the clothing item (garment) in Image 2.
    3. REMOVE the existing outfit from the person (specifically the top and bottoms).
    4. REPLACE it with the garment from Image 2.
    
    QUALITY REQUIREMENTS:
    - CLOTHING FIT: The new garment must realistically wrap around the person's unique body shape and adjust to their pose.
    - PHYSICS: Add natural folds, creases, and draping where the fabric would naturally bunch or stretch.
    - LIGHTING: Match the lighting direction and intensity from the original person photo. Add soft shadows where the new garment meets the skin or casts a shadow on itself.
    - PRESERVATION: Do NOT change the person's face, hair, skin tone, or the original background environment.
    - BLENDING: Ensure seamless edges between the garment and the person's skin (neck, arms, waist).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: personData,
              mimeType: 'image/png'
            }
          },
          {
            inlineData: {
              data: garmentData,
              mimeType: 'image/png'
            }
          },
          { text: prompt }
        ]
      }
    });

    let resultImageUrl = '';
    
    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          resultImageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!resultImageUrl) {
      throw new Error("AI failed to generate a try-on image. Please ensure both images are clear.");
    }

    return resultImageUrl;
  } catch (error: any) {
    console.error("Gemini Try-On Error:", error);
    throw new Error(error.message || "Failed to communicate with the AI model.");
  }
};
