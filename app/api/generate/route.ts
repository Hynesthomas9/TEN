import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { buildQBRPrompt, buildReframePrompt, buildObjectionsPrompt } from "@/lib/prompts";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { mode, customFocus } = await req.json();

    let prompt: string;
    switch (mode) {
      case "reframe":
        if (!customFocus) {
          return new Response(JSON.stringify({ error: "customFocus required" }), { status: 400 });
        }
        prompt = buildReframePrompt(customFocus);
        break;
      case "objections":
        prompt = buildObjectionsPrompt();
        break;
      default:
        prompt = buildQBRPrompt();
    }

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-5",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), { status: 500 });
  }
}
