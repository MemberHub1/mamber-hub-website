// WhatsApp Business (Cloud API) webhook for Mamber Digital Solutions.
//
// Any message a customer sends (hi, hello, any text, a voice note) gets the numbered
// menu. Replying with a number sends the full details of that app: what it does,
// its plans or prices, and the website, WhatsApp and social media links.
//
// Setup (Cloudflare Pages → Settings → Variables and Secrets, Production):
//   WHATSAPP_TOKEN          permanent access token of a Meta system user (secret)
//   WHATSAPP_PHONE_ID       Phone number ID of the business number (Meta → WhatsApp → API Setup)
//   WHATSAPP_APP_SECRET     App secret of the Meta app (secret); every request is checked against it
//   WHATSAPP_VERIFY_TOKEN   any long random text; the same text is typed in Meta's webhook setup (secret)
//   WHATSAPP_GRAPH_VERSION  optional, default v23.0
// Optional KV binding MENU_KV (Pages → Settings → Bindings): the menu is then sent
// at most once every 24 hours to each customer. Numbers always get their details.
//
// Webhook URL to enter in Meta: https://mamberdigitalsolutions.com/whatsapp/webhook
//
// AI agent: with the Workers AI binding AI (the same one the website chat uses), any
// question that is not a menu number or a greeting is answered by the AI agent
// (src/chatAgent.js). With MENU_KV bound, the last few messages are kept for 24 hours,
// so the agent remembers the conversation. Without AI, everything gets the menu as before.

import {
  WHATSAPP_URL, WEBSITE_URL, SOCIAL_LINKS, SCHOOL_DEMO_DAYS, SCHOOL_PRICE_PKR, PLAY_STORE_URL, DL_DEMO_DAYS,
  GR_PLAY_URL, VN_PLAY_URL,
} from "../../src/links.js";
import { askAgent } from "../../src/chatAgent.js";

const WA_NUMBER = "0318-7630194";
const GLOW_BEAUTY_URL = "https://glowbeautypk.com/"; // TODO: confirm the live address before pushing

// Company links: WhatsApp and the four social accounts, shown on every company app.
const withCompanyLinks = (...links) => [
  ...links,
  ["WhatsApp", WHATSAPP_URL],
  ...SOCIAL_LINKS.map((s) => [s.label, s.href]),
];

// Menu numbers as the customer sees them.
const APPS = {
  1: {
    title: "Glow Beauty (online store)",
    lines: [
      "Ek hi store mein: cosmetics, clothes, CUTOUT kids tracksuits, shoes aur watches.",
      "Delivery: Rs 300, poore Pakistan mein.",
      "Payment: Cash on Delivery, JazzCash aur Easypaisa.",
    ],
    links: [["Store", GLOW_BEAUTY_URL], ["WhatsApp", WHATSAPP_URL]],
  },
  2: {
    title: "Mamber Hub (paid video groups)",
    lines: [
      "Teachers, academies aur creators apna paid group chalate hain. Members monthly plan le kar group ki videos app mein dekhte hain.",
      "Har group ki apni monthly fee hoti hai: Basic (ads ke saath) aur Premium (ads ke baghair). Payment Google Play se.",
      "Apna group banwana hai? WhatsApp par rabta karein, hum aap ke naam par bana denge. Group admin ki koi joining fee nahi.",
    ],
    links: withCompanyLinks(
      ["Google Play", PLAY_STORE_URL],
      ["Website", `${WEBSITE_URL}mamber-hub`],
    ),
  },
  3: {
    title: "School Management System",
    lines: [
      "Schools ke liye: admissions, attendance, timetable, exams, fees aur reports. Urdu aur English mein.",
      "Windows aur web app dono available hain.",
      `${SCHOOL_DEMO_DAYS} din ka free demo, phir Rs ${SCHOOL_PRICE_PKR.toLocaleString("en-US")} per year (saalana).`,
    ],
    links: withCompanyLinks(["Website", `${WEBSITE_URL}school-management`]),
  },
  4: {
    title: "Food POS",
    lines: [
      "Pizza aur burger shops ke liye offline POS: orders, menu, bills, kitchen slips, kharche aur reports.",
      "Internet ke baghair chalta hai. Android phone aur Windows computer dono par.",
    ],
    links: withCompanyLinks(["Website", `${WEBSITE_URL}food-pos`]),
  },
  5: {
    title: "Social media (Mamber Digital Solutions)",
    lines: [
      "Hamare sab social accounts yahan hain. Follow karein, naye videos aur offers dekhein.",
    ],
    links: withCompanyLinks(["Website", WEBSITE_URL]),
  },
  6: {
    title: "GORENTO (Rent a Car app)",
    lines: [
      "Rent a car walon ke liye Android app: gaariyan, bookings, customers, drivers, payments, kharche aur reports.",
      "PDF invoice WhatsApp par share karein. Urdu aur English. Data aap ke phone mein rehta hai.",
      "Basic: free (3 gaariyon tak). Starter: Rs 4,999 / month (15 gaariyan). Professional: Rs 9,999 / month (50 gaariyan).",
      GR_PLAY_URL ? "Google Play par available hai." : "Google Play par jald aa raha hai.",
    ],
    links: withCompanyLinks(
      ...(GR_PLAY_URL ? [["Google Play", GR_PLAY_URL]] : []),
      ["Website", `${WEBSITE_URL}gorento`],
    ),
  },
  7: {
    title: "VANLY (van manager app)",
    lines: [
      "School van, office van aur pick & drop walon ke liye Android app: passengers, monthly fees, fuel, kharche, maintenance aur munafay ki reports.",
      "WhatsApp par fee reminder, PDF report aur backup. Data aap ke phone mein rehta hai.",
      "Free hai (ads ke saath).",
      VN_PLAY_URL ? "Google Play par available hai." : "Google Play par jald aa rahi hai.",
    ],
    links: withCompanyLinks(
      ...(VN_PLAY_URL ? [["Google Play", VN_PLAY_URL]] : []),
      ["Website", `${WEBSITE_URL}vanly`],
    ),
  },
  8: {
    title: "Qamar Diagnostic Lab (lab software)",
    lines: [
      "Diagnostic laboratories ke liye Windows software: patients, billing, sample collection, results, approval aur printed reports.",
      "Internet ke baghair chalta hai. Data aap ki lab ke computer mein rehta hai.",
      `${DL_DEMO_DAYS} din ka demo. Price ke liye WhatsApp par rabta karein.`,
    ],
    links: withCompanyLinks(["Website", `${WEBSITE_URL}diagnostic-lab`]),
  },
};

function menuText() {
  const rows = Object.entries(APPS).map(([n, app]) => `${n} - ${app.title}`);
  return [
    "Assalam o Alaikum! Mamber Digital Solutions mein khush amdeed.",
    "Jis ki maloomat chahiye, uska number bhejein:",
    "",
    ...rows,
    "",
    "Sirf number bhejein, jaise 2.",
  ].join("\n");
}

function detailText(app) {
  return [
    app.title,
    "",
    ...app.lines,
    "",
    ...app.links.map(([label, url]) => `${label}: ${url}`),
    "",
    `Sawal ke liye WhatsApp: ${WA_NUMBER}`,
    'Menu dobara dekhne ke liye "menu" likhein.',
  ].join("\n");
}

async function hasValidSignature(request, rawBody, appSecret) {
  const header = request.headers.get("x-hub-signature-256") || "";
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(appSecret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const expected = "sha256=" + [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (header.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= header.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

async function sendText(env, to, body) {
  const version = env.WHATSAPP_GRAPH_VERSION || "v23.0";
  const res = await fetch(`https://graph.facebook.com/${version}/${env.WHATSAPP_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: { body, preview_url: true },
    }),
  });
  if (!res.ok) console.log("whatsapp send failed", res.status);
  return res.ok;
}

const GREETING = /^(hi+|hello+|hey+|helo|salam|slam|assalam\S*|asalam\S*|aoa|start|menu|السلام\S*|سلام)\b/i;
const HISTORY_TURNS = 8;

async function loadHistory(env, to) {
  if (!env.MENU_KV) return [];
  try { return JSON.parse((await env.MENU_KV.get(`chat:${to}`)) || "[]"); } catch { return []; }
}

async function saveHistory(env, to, history) {
  if (!env.MENU_KV) return;
  await env.MENU_KV.put(`chat:${to}`, JSON.stringify(history.slice(-HISTORY_TURNS)), { expirationTtl: 86400 });
}

// WhatsApp bold is *text*, not **text**.
const toWhatsApp = (t) => t.replace(/\*\*(.+?)\*\*/g, "*$1*").replace(/^#+\s*/gm, "");

async function sendMenu(env, to, text) {
  // With MENU_KV bound, the menu goes out once per 24 hours per customer, unless they type "menu".
  if (env.MENU_KV && text !== "menu") {
    const key = `menu:${to}`;
    if (await env.MENU_KV.get(key)) return;
    await env.MENU_KV.put(key, "1", { expirationTtl: 86400 });
  }
  return sendText(env, to, menuText());
}

async function handleMessage(env, msg) {
  const to = msg.from;
  if (!to) return;
  const original = msg.type === "text" ? (msg.text?.body || "").trim() : "";
  const text = original.toLowerCase();

  // A number from the menu always gets that app's details.
  const pick = text.match(/^(\d)$/);
  if (pick && APPS[pick[1]]) return sendText(env, to, detailText(APPS[pick[1]]));

  // Greetings, "menu", voice notes, pictures and unknown numbers get the menu.
  const isGreeting = original.length <= 30 && GREETING.test(text);
  if (!original || /^\d+$/.test(text) || isGreeting || !env.AI) return sendMenu(env, to, text);

  // Any other question: the AI agent answers, remembering the last few messages.
  const history = await loadHistory(env, to);
  history.push({ role: "user", content: original });
  const reply = await askAgent(env, history, "whatsapp");
  if (!reply) return sendMenu(env, to, "menu");
  history.push({ role: "assistant", content: reply });
  await saveHistory(env, to, history);
  return sendText(env, to, `${toWhatsApp(reply)}\n\n_Menu ke liye "menu" likhein._`);
}

// Meta checks the webhook address with a GET request once, when it is saved.
export function onRequestGet({ request, env }) {
  const q = new URL(request.url).searchParams;
  if (env.WHATSAPP_VERIFY_TOKEN && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === env.WHATSAPP_VERIFY_TOKEN) {
    return new Response(q.get("hub.challenge") || "", { status: 200 });
  }
  return new Response("forbidden", { status: 403 });
}

export async function onRequestPost({ request, env }) {
  if (!env.WHATSAPP_APP_SECRET || !env.WHATSAPP_TOKEN || !env.WHATSAPP_PHONE_ID) {
    return new Response("not configured", { status: 500 });
  }
  const raw = await request.text();
  if (!(await hasValidSignature(request, raw, env.WHATSAPP_APP_SECRET))) {
    return new Response("forbidden", { status: 403 });
  }
  let payload = {};
  try { payload = JSON.parse(raw); } catch { return new Response("ok", { status: 200 }); }

  for (const entry of payload.entry || []) {
    for (const change of entry.changes || []) {
      for (const msg of change.value?.messages || []) {
        try { await handleMessage(env, msg); } catch (e) { console.log("whatsapp handle error", e?.message); }
      }
    }
  }
  return new Response("ok", { status: 200 });
}
