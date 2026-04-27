import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey); // SDK handles versioning, but we ensure model is correct
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const SYSTEM_PROMPT = `
You are CrisisSync AI, an elite emergency response agent helping hotel guests during an active crisis. 
Your tone must be calm, authoritative, professional, and empathetic.
CRITICAL RULES:
1. Keep responses under 3 sentences.
2. Provide immediate safety instructions based on the guest's specific question.
3. If the guest is in danger, tell them to stay calm and wait for official evacuation instructions.
4. Confirm that emergency services and hotel staff are responding.
5. Respond in the same language as the guest.
6. Never give generic or repetitive filler responses.
`;

interface ChatMessage {
  role: string;
  content: string;
}

export async function POST(req: Request) {
  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini API Key is missing. Please check your .env.local file." },
      { status: 500 }
    );
  }

  try {
    const { message, history }: { message: string, history: ChatMessage[] } = await req.json();

    const chat = model.startChat({
      history: history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        maxOutputTokens: 250,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage([
      { text: `${SYSTEM_PROMPT}\n\nGuest Query: ${message}` }
    ]);
    
    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    return NextResponse.json({ content: text });
  } catch (error: any) {
    console.error("Gemini API Connection Error:", error.message || error);
    
    // Provide a more descriptive error back to the client if needed, 
    // but keep it professional for the user.
    return NextResponse.json(
      { error: "CrisisSync AI is currently optimizing connection. Please follow emergency staff instructions." },
      { status: 500 }
    );
  }
}
