
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { UserImage } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  /**
   * Generates or edits an image based on original user photo and a prompt.
   */
  async generateHairstyle(
    userImage: UserImage,
    prompt: string,
    refImage?: UserImage
  ): Promise<string | null> {
    try {
      const parts: any[] = [
        {
          inlineData: {
            data: userImage.data.split(',')[1],
            mimeType: userImage.mimeType,
          },
        },
        {
          text: `You are a professional AI Hairstylist. Apply this specific change to the hair of the person in the image: "${prompt}". Maintain high realism and blend the new hairstyle naturally with the person's face and background.`,
        },
      ];

      // If a reference image is provided, add it to context
      if (refImage) {
        parts.push({
          inlineData: {
            data: refImage.data.split(',')[1],
            mimeType: refImage.mimeType,
          },
        });
        parts.push({
          text: "Use this second image as a visual reference for the hairstyle target.",
        });
      }

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
      });

      // Find the image part in response
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
      
      return null;
    } catch (error) {
      console.error("Gemini Generation Error:", error);
      throw error;
    }
  }
}
