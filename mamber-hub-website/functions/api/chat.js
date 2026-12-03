// AI customer chat for https://mamberdigitalsolutions.com (same idea as the Glow Beauty store chat).
// The widget in public/chat-widget.js posts { messages: [{role, content}, ...] } here and
// shows the returned { reply }.
//
// Setup (Cloudflare Pages → mamber-hub-website → Settings → Bindings):
//   Add a "Workers AI" binding with the variable name  AI  (Production, and Preview if wanted).
// Without that binding the chat still answers, with the WhatsApp contact instead of an AI reply.
// Optional variable CHAT_MODEL to use another Workers AI model.

import { askAgent, cleanHistory, FALLBACK } from "../../src/chatAgent.js";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad request" }, 400);
  }

  const messages = cleanHistory(body?.messages);
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json({ error: "no message" }, 400);
  }

  const reply = await askAgent(env, messages, "website");
  return json({ reply: reply || FALLBACK });
}
