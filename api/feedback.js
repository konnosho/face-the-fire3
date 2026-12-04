// ─────────────────────────────────────────────────────────────
// Face the Fire — api/feedback.js (Vercel serverless function)
// POST /api/feedback · JSON body sent as text/plain (no CORS preflight)
//
// Privacy rules:
//  - Never logs feedback text or scenario text (only error codes).
//  - Scenario text is forwarded ONLY when the user opted in (includeScenario).
//  - Honeypot field "website": bots that fill it get a fake success.
//  - 5 submissions per IP per day (in-memory; resets on cold start — fine for
//    prototype scale; swap for a KV store if you ever see abuse).
//
// Required env var: FEEDBACK_WEBHOOK_URL (Google Apps Script web-app /exec URL)
// ─────────────────────────────────────────────────────────────

const DAILY_LIMIT = 5;
const rateStore = {};

function rateKey(ip) {
  const d = new Date();
  return `${ip}::${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}`;
}

const LANGS = ["en", "fr", "es"];
const TYPES = ["misrepresentation", "ally", "mistake"];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const k = rateKey(ip);
  rateStore[k] = (rateStore[k] || 0) + 1;
  if (rateStore[k] > DAILY_LIMIT) {
    return res.status(429).json({ error: "You've sent several responses already today. Thank you — please try again tomorrow." });
  }

  let b;
  try {
    b = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }
  if (!b || typeof b !== "object") {
    return res.status(400).json({ error: "Invalid request." });
  }

  // Honeypot: real users never see or fill this invisible field.
  if (typeof b.website === "string" && b.website.length > 0) {
    return res.status(200).json({ ok: true });
  }

  const rating = Number(b.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Please choose a rating from 1 to 5." });
  }

  const comment = String(b.comment || "").slice(0, 1000);
  const includeScenario = b.includeScenario === true;
  const scenario = includeScenario ? String(b.scenario || "").slice(0, 8000) : "";
  const language = LANGS.includes(b.language) ? b.language : "en";
  const scenarioType = TYPES.includes(b.scenarioType) ? b.scenarioType : "";

  const webhook = process.env.FEEDBACK_WEBHOOK_URL;
  if (!webhook) {
    return res.status(500).json({ error: "Feedback is not configured on the server yet." });
  }

  try {
    const r = await fetch(webhook, {
      method: "POST",
      // text/plain avoids the CORS preflight that Apps Script cannot answer
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        receivedAt: new Date().toISOString(),
        rating,
        language,
        scenarioType,
        comment,
        includeScenario,
        scenario,
      }),
    });
    if (!r.ok) throw new Error("webhook HTTP " + r.status);
    return res.status(200).json({ ok: true });
  } catch (e) {
    // deliberately logs no feedback or scenario content
    console.error("Feedback forward failed:", String((e && e.message) || e).slice(0, 120));
    return res.status(502).json({ error: "Could not submit feedback right now. Please try again in a moment." });
  }
}

