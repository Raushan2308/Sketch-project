
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from 'fs';
import path from 'path';

// Simple env file parser
function getEnvValue(key) {
    try {
        const envPath = path.resolve(process.cwd(), '.env');
        if (!fs.existsSync(envPath)) return null;

        const content = fs.readFileSync(envPath, 'utf8');
        const lines = content.split('\n');
        for (const line of lines) {
            const parts = line.split('=');
            if (parts[0].trim() === key) {
                return parts.slice(1).join('=').trim();
            }
        }
    } catch (e) {
        console.error("Error reading .env:", e);
    }
    return null;
}

async function testKey() {
    const apiKey = getEnvValue('VITE_GEMINI_API_KEY');

    if (!apiKey) {
        console.error("❌ VITE_GEMINI_API_KEY not found in .env file");
        return;
    }

    console.log(`Checking key: ${apiKey.substring(0, 8)}...`);
    const genAI = new GoogleGenerativeAI(apiKey);

    // List of models to try
    const models = ['gemini-1.5-flash', 'gemini-pro', 'gemini-1.5-pro', 'gemini-1.0-pro'];

    for (const modelName of models) {
        console.log(`\nTesting model: ${modelName}...`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });

            const result = await model.generateContent("Hello!");
            const response = await result.response;
            console.log(`✅ Success with ${modelName}! API responded:`, response.text());

            // We found a working one, let's recommend it
            console.log(`\nRECOMMENDATION: Update src/lib/ai.js to use '${modelName}'`);
            return;
        } catch (error) {
            console.error(`❌ Failed with ${modelName}:`, error.message.split(']')[0] + ']');
        }
    }

    console.log("\n❌ All models failed. Please check if the 'Generative Language API' is enabled in your Google Cloud Console for this API key.");
}

testKey();
