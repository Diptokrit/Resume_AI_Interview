
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

async function invokeGeminiAi() {
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            console.log(`Gemini attempt ${attempt}`);

            const response = await ai.models.generateContent({
                model: "gemini-3.8-flash",
                contents: "Hello Gemini! Explain what an interview is."
            });

            console.log("Gemini Response:");
            console.log(response.text);

            return response.text;

        } catch (error) {
            console.error("Gemini Error:", error.message);

            if (error.status !== 503 || attempt === 3) {
                throw error;
            }

            await new Promise(resolve => setTimeout(resolve, attempt * 2000));
        }
    }
}
module.exports = invokeGeminiAi;

