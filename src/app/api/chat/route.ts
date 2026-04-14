import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const RATE_LIMIT_MAP = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10;
const RATE_WINDOW = 60000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = RATE_LIMIT_MAP.get(ip);
  if (!entry || now > entry.resetTime) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "localhost";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { message, context } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid message." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback: return a simple response if no API key
      return NextResponse.json({
        response: "AI chatbot is not configured. Please set the GEMINI_API_KEY environment variable. In the meantime, I can still help with basic nutrition questions using my built-in knowledge!",
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const systemPrompt = `You are CleanCrave's nutrition assistant. You help users understand food labels, hidden sugars, and make healthier food choices. Keep responses concise (2-3 sentences max) and helpful. Be friendly and use emojis sparingly.

${context ? `Current product being analyzed: ${context}` : ""}

User's question: ${message}`;

    const result = await model.generateContent(systemPrompt);
    const response = result.response.text();

    return NextResponse.json({ response });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate response." },
      { status: 500 }
    );
  }
}
