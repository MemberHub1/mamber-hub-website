// AI customer chat for https://mamberdigitalsolutions.com (same idea as the Glow Beauty store chat).
// The widget in public/chat-widget.js posts { messages: [{role, content}, ...] } here and
// shows the returned { reply }.
//
// Setup (Cloudflare Pages → mamber-hub-website → Settings → Bindings):
//   Add a "Workers AI" binding with the variable name  AI  (Production, and Preview if wanted).
// Without that binding the chat still answers, with the WhatsApp contact instead of an AI reply.
// Optional variable CHAT_MODEL to use another Workers AI model.

import {
  COMPANY_NAME, WEBSITE_URL, WHATSAPP_URL, SUPPORT_EMAIL, SOCIAL_LINKS,
  PLANS, QZ_PLANS, SCHOOL_DEMO_DAYS, SCHOOL_PRICE_PKR, SCHOOL_PAY_NUMBER,
  APK_URL, PLAY_STORE_URL, QZ_PLAY_URL, SCHOOL_WIN_URL,
} from "../../src/links.js";

const DEFAULT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const WA_NUMBER = "0318-7630194";
const MAX_TURNS = 12;
const MAX_CHARS = 800;

const plansText = (list) =>
  list.map((p) => `${p.name}: Rs ${p.price}${p.days ? ` / ${p.days} din` : ""} (${p.features.join(", ")})`).join("; ");

const SYSTEM_PROMPT = `You are the customer support assistant on the website of ${COMPANY_NAME}, a software company in Lahore, Pakistan (${WEBSITE_URL}).
Answer visitors' questions about the company and its apps, briefly and politely (2 to 6 short lines).
Language: reply in the same language and script the visitor uses: Urdu script for Urdu, Roman Urdu for Roman Urdu, English for English. Never use Hindi or Devanagari script.
Use ONLY the facts below. If you don't know something (custom prices, delivery dates, technical problems, refunds), don't guess: ask them to contact us on WhatsApp ${WA_NUMBER} (${WHATSAPP_URL}) or email ${SUPPORT_EMAIL}.
Never ask for passwords, card numbers or OTP codes. Do not talk about unrelated topics; bring the chat back to our apps politely.

COMPANY
- ${COMPANY_NAME}, Lahore. WhatsApp: ${WA_NUMBER}. Email: ${SUPPORT_EMAIL}.
- Social: ${SOCIAL_LINKS.map((s) => `${s.label} ${s.href}`).join(" | ")}
- We also make custom Android apps, websites and POS software for businesses; for a quote, contact us on WhatsApp.

APPS
1. Mamber Hub (Android member app): member videos, plans, payments, referral code and support chat. Sign up with Gmail.
   Plans: ${plansText(PLANS)}. Download: ${PLAY_STORE_URL || APK_URL}. Page: ${WEBSITE_URL}mamber-hub
2. School Management System (for private schools): admissions, attendance, timetable, exams, fees and reports, in Urdu and English. Windows app and web app.
   ${SCHOOL_DEMO_DAYS}-day free demo, then Rs ${SCHOOL_PRICE_PKR} per month. Payment by EasyPaisa or JazzCash to ${SCHOOL_PAY_NUMBER}.
   Windows download: ${SCHOOL_WIN_URL}. Web app: ${WEBSITE_URL}school-app/. Page: ${WEBSITE_URL}school-management
3. Burger Point (food POS for pizza and burger shops): orders, menu, bills, kitchen slips, expenses and reports. Works offline, on Android phone and Windows computer.
   Demo and price on WhatsApp. Page: ${WEBSITE_URL}burger-point
4. Qissabaaz (short drama app, Android): first episodes of every drama are free.
   Plans: ${plansText(QZ_PLANS)}. ${QZ_PLAY_URL ? `Download: ${QZ_PLAY_URL}.` : "Coming soon on Google Play."} Page: ${WEBSITE_URL}qissabaaz
5. Glow Beauty (online store, https://glowbeautypk.com/): cosmetics, clothes, CUTOUT kids tracksuits, shoes and watches. Delivery Rs 300 across Pakistan. Cash on Delivery, JazzCash and Easypaisa.`;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });

const FALLBACK = `Maazrat, abhi jawab nahi de sakte. Meharbani karke WhatsApp par rabta karein: ${WA_NUMBER} (${WHATSAPP_URL})`;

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

  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json({ error: "no message" }, 400);
  }

  if (!env.AI) return json({ reply: FALLBACK });

  try {
    const result = await env.AI.run(env.CHAT_MODEL || DEFAULT_MODEL, {
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 400,
      temperature: 0.3,
    });
    const reply = (result?.response || "").trim();
    return json({ reply: reply || FALLBACK });
  } catch (err) {
    console.error("chat error", err);
    return json({ reply: FALLBACK });
  }
}
