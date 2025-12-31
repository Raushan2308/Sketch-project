
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini
// Note: In Vite, env vars are accessed via import.meta.env
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("Missing VITE_GEMINI_API_KEY in .env file");
}

const genAI = new GoogleGenerativeAI(API_KEY);

export async function generateCodeFromImage(dataUrl, userPrompt) {
    if (!API_KEY) {
        throw new Error("Please add VITE_GEMINI_API_KEY to your .env file to use the AI features.");
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Clean base64 string
        const base64Data = dataUrl.split(',')[1];

        const imagePart = {
            inlineData: {
                data: base64Data,
                mimeType: "image/png",
            },
        };

        const prompt = `
      You are an expert frontend developer specializing in Tailwind CSS.
      Your task is to convert the provided sketch/wireframe image into a responsive, beautiful HTML/Tailwind CSS component.
      
      User Description: ${userPrompt || "A web interface matching this sketch."}
      
      Requirements:
      - Return a COMPLETE HTML document (<!DOCTYPE html>...</html>).
      - Include the Tailwind CSS CDN in the <head>: <script src="https://cdn.tailwindcss.com"></script>
      - Use ONLY standard HTML and Tailwind CSS classes.
      - Make it look polished, modern, and close to the sketch layout.
      - Return ONLY the HTML code. Do not wrap in markdown code blocks like \`\`\`html. Just the raw HTML.
      - Ensure all images are placeholders (e.g., via placehold.co or unsplash).
      - Add a small 16px padding to the body.
    `;

        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        let text = response.text();

        // Cleanup formatting if the model returns markdown
        text = text.replace(/```html/g, '').replace(/```/g, '').trim();

        return text;

    } catch (error) {
        console.error("AI Generation Error:", error);
        throw new Error("Failed to generate code. Please check your API key and try again.");
    }
}
