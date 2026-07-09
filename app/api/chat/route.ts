import { NextResponse } from "next/server";
import type { ChatRequest, ChatResponse, ChatErrorResponse } from "@/app/lib/types";

export async function POST(request: Request) {
  let body: Partial<ChatRequest>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ChatErrorResponse>(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { message, sessionId } = body;
  if (!message || typeof message !== "string" || !sessionId || typeof sessionId !== "string") {
    return NextResponse.json<ChatErrorResponse>(
      { error: "Both 'message' and 'sessionId' are required." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  const headerName = process.env.N8N_WEBHOOK_SECRET_HEADER_NAME;
  const headerSecret = process.env.N8N_WEBHOOK_SECRET;

  if (!webhookUrl || !headerName || !headerSecret) {
    console.error("Missing n8n webhook env configuration.");
    return NextResponse.json<ChatErrorResponse>(
      { error: "Coach is temporarily unavailable. Please try again shortly." },
      { status: 500 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [headerName]: headerSecret,
      },
      body: JSON.stringify({ message, sessionId }),
    });

    if (!upstream.ok) {
      console.error(`n8n webhook responded with status ${upstream.status}`);
      return NextResponse.json<ChatErrorResponse>(
        { error: "Coach couldn't respond right now. Please try again." },
        { status: 502 }
      );
    }

    const data = (await upstream.json()) as ChatResponse;
    if (!data.reply) {
      console.error("n8n webhook response missing 'reply' field.");
      return NextResponse.json<ChatErrorResponse>(
        { error: "Coach couldn't respond right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json<ChatResponse>({ reply: data.reply, sessionId: data.sessionId ?? sessionId });
  } catch (err) {
    console.error("Failed to reach n8n webhook:", err);
    return NextResponse.json<ChatErrorResponse>(
      { error: "Coach couldn't respond right now. Please try again." },
      { status: 502 }
    );
  }
}
