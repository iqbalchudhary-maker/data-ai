import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const API_KEY = process.env.GOOGLE_API_KEY;

    if (!API_KEY) return NextResponse.json({ text: "API Key missing" }, { status: 500 });

    // 1. User ka message DB mein save karein
    await prisma.chatMessage.create({
      data: { role: "user", content: message },
    });

    // 2. Gemini AI se jawab lein
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(message);
    const aiText = result.response.text();

    // 3. AI ka reply DB mein save karein
    await prisma.chatMessage.create({
      data: { role: "ai", content: aiText },
    });

    return NextResponse.json({ text: aiText });

  } catch (error: any) {
    return NextResponse.json({ text: "Error: " + error.message }, { status: 500 });
  }
}