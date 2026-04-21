const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { GoogleGenerativeAI } = require("@google/generative-ai");

admin.initializeApp();

// AI Chat Assistant endpoint
exports.getGeminiResponse = functions.runWith({ secrets: ["GEMINI_API_KEY"] }).https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }

    const { prompt } = data;
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return { text: response.text() };
    } catch (error) {
        console.error("Gemini Error:", error);
        return { error: "Failed to process AI request" };
    }
});

// Food Recognition endpoint
exports.analyzeFoodImage = functions.runWith({ secrets: ["GEMINI_API_KEY"] }).https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }

    const { image } = data; // Base64
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    try {
        const prompt = "Identify this food image. Provide name, estimated calories, and brief nutritional breakdown (Protein/Carbs/Fats). Format as JSON.";
        
        // Convert base64 to compatible format for Gemini
        const imagePart = {
            inlineData: {
                data: image.split(",")[1],
                mimeType: "image/jpeg"
            }
        };

        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();
        
        // Extract JSON from response
        const jsonMatch = text.match(/\{.*\}/s);
        return jsonMatch ? JSON.parse(jsonMatch[0]) : { error: "Failed to parse analysis" };
    } catch (error) {
        console.error("Analysis Error:", error);
        return { error: "Failed to analyze image" };
    }
});
