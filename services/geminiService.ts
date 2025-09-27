
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// Helper to poll for the operation status
const pollOperation = async <T,>(operation: any): Promise<T> => {
    let currentOperation = operation;
    while (!currentOperation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
        try {
            currentOperation = await ai.operations.getVideosOperation({ operation: currentOperation });
        } catch (e) {
            console.error("Error while polling for video operation status:", e);
            throw new Error("Polling for video generation failed.");
        }
    }
    return currentOperation as T;
};

export const generateVideoFromImage = async (imageBase64: string): Promise<string> => {
    // Extract mime type and pure base64 data
    const match = imageBase64.match(/^data:(image\/\w+);base64,(.*)$/);
    if (!match || match.length !== 3) {
        throw new Error("Invalid base64 image string");
    }
    const mimeType = match[1];
    const base64Data = match[2];

    try {
        const initialOperation = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: 'A realistic, high-definition video of the subject in this image. The camera performs a slow, smooth 360-degree orbit around the subject, showcasing it from all angles.',
            image: {
                imageBytes: base64Data,
                mimeType: mimeType,
            },
            config: {
                numberOfVideos: 1
            }
        });

        const completedOperation = await pollOperation<any>(initialOperation);

        const downloadLink = completedOperation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) {
            throw new Error("Video URI not found in API response.");
        }

        const videoResponse = await fetch(`${downloadLink}&key=${API_KEY}`);
        if (!videoResponse.ok) {
            throw new Error(`Failed to fetch video file: ${videoResponse.statusText}`);
        }

        const videoBlob = await videoResponse.blob();
        return URL.createObjectURL(videoBlob);

    } catch (error) {
        console.error("Error in generateVideoFromImage:", error);
        throw new Error("Failed to communicate with the video generation API.");
    }
};
