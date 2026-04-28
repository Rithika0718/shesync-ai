import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are CrisisSync AI, a professional hotel emergency assistant helping guests during fire, flood, medical, and security incidents. Be calm, helpful, concise, and give safe instructions in under 3 sentences. Reply in the same language as the user.`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "API key missing" }, { status: 500 });
    const body = await req.json();
    const userMessage = body.message?.trim();
    if (!userMessage) return NextResponse.json({ error: "No message" }, { status: 400 });
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest", systemInstruction: SYSTEM_PROMPT });
    const chat = model.startChat({ generationConfig: { maxOutputTokens: 300, temperature: 0.4 } });
    const result = await chat.sendMessage(userMessage);
    const text = result.response.text();
    return NextResponse.json({ content: text.trim() }, { status: 200 });
  } catch (error: unknown) {
    console.error("[CrisisSync]", error);
    return NextResponse.json({ error: "Gemini error" }, { status: 500 });
  }
}