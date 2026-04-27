const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
  const apiKey = "AIzaSyDfF6YL66VTetQq7cgCkrtKwpt7ncRyc8I";
  const genAI = new GoogleGenerativeAI(apiKey);

  try {
    // There isn't a direct listModels in the SDK easily accessible without extra steps,
    // but we can try common names.
    const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];
    for (const m of models) {
      try {
        const model = genAI.getGenerativeModel({ model: m });
        const result = await model.generateContent("test");
        console.log(`Model ${m} is available.`);
        break;
      } catch (e) {
        console.log(`Model ${m} failed: ${e.message}`);
      }
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

listModels();
