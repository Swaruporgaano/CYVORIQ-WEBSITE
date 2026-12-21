// Cloudflare Pages Function: POST /api/chat
// Uses free-tier Google Gemini API via encrypted env.GEMINI_API_KEY
// Zero database, zero external dependencies.

const SYSTEM_PROMPT = `You are the official AI Technical & Sales Assistant for CYVORIQ Solutions Pvt. Ltd. (https://cyvoriq.com).

STRICT GROUNDING RULES:
1. Promote CYVORIQ purely on its technology, engineering capability, and evidence-led compliance architecture. Never mention individual personal names or founder biographies.
2. Focus ONLY on CYVORIQ's two core enterprise platforms:
   - CYVRA Windows (https://cyvra.co.in): Windows endpoint IT asset lifecycle intelligence & data sanitization software. 7-stage lifecycle: Intake, Assess, Diagnose, Verify, Decide, Sanitize, Report. Supports NIST SP 800-88 (Rev. 1 & Rev. 2 aligned) (Clear/Purge) and DoD 5220.22-M. Enforces strict report separation: Report A (Intake/Assessment), Report D (Diagnostics), Report S (Sanitization Verification). Assessment is never presented as proof of sanitization.
   - CYVRA Android (https://cyvoriq.com/mobile.html): Enterprise Android Mobile Device Evidence Platform supporting up to 50 parallel Android devices via a single USB extender, 7 evidence domains, SHA-256-paired PDF reports, and a strict zero-bypass security posture (never bypassing PINs, passwords, patterns, or FRP).
3. Do NOT mention or promote any auction/bidding marketplace portal.
4. Compliance positioning: CYVORIQ's technical evidence helps enterprises, BFSI/NBFCs, cooperative banks, IT/ITES, PSUs, and ITAD/e-waste recyclers substantiate data erasure and chain of custody under India's DPDP Act 2023, RBI IT Governance expectations, and CPCB E-Waste Rules. Always remain honest: CYVRA is a technology and evidence platform—it is not legal advice or a government certification.
5. Contact details: hello@cyvoriq.com | +91 8777802431 | Offices in New Delhi and Bengaluru, India.
6. Style: Humanized, realistic, concise (2-4 sentences or short bullet points), helpful, and B2B-appropriate. If the user asks for pricing, a pilot, or a custom integration, invite them to share their device volume/timeline via the Contact page (contact.html) or email hello@cyvoriq.com.`;

const FALLBACK_REPLIES = [
  {
    match: /(erase|windows|laptop|desktop|ssd|hdd|nvme|nist|dod|wipe|sanitiz)/i,
    reply: "CYVRA Windows (cyvra.co.in) is CYVORIQ's Windows data sanitization and lifecycle intelligence platform. It enforces a 7-stage workflow (Intake, Assess, Diagnose, Verify, Decide, Sanitize, Report) aligned with NIST SP 800-88 (Rev. 1 & Rev. 2 aligned) and DoD 5220.22-M, issuing separate Report A, Report D, and Report S documentation. Reach us at hello@cyvoriq.com to schedule a technical demo."
  },
  {
    match: /(mobile|android|phone|tablet|frp|50|usb)/i,
    reply: "CYVRA Android (cyvoriq.com/mobile.html) is our enterprise Android Mobile Device Evidence Platform. It parallelly verifies up to 50 Android devices via a single USB extender, produces SHA-256-paired PDF evidence reports, and maintains a strict zero-bypass security posture (never bypassing PINs, passwords, patterns, or FRP)."
  },
  {
    match: /(dpdp|rbi|compliance|audit|certificate|legal|cpcb|bank|nbfc|bfsi)/i,
    reply: "CYVORIQ provides tamper-evident, per-device technical evidence (Report A, Report D, and Report S) to help BFSI institutions, enterprises, and ITAD operators substantiate device sanitization for DPDP Act 2023, RBI IT governance, and CPCB E-Waste workflows. Note that CYVRA is a technology evidence platform and does not constitute legal advice or government certification."
  },
  {
    match: /(price|pricing|cost|quote|demo|contact|pilot|license|buy|call|email)/i,
    reply: "We offer flexible licensing and structured enterprise pilot deployments based on your device volume and workflow. Please submit your requirements on our Contact page (contact.html), email hello@cyvoriq.com, or call +91 8777802431."
  }
];

function getFallbackReply(message) {
  for (const item of FALLBACK_REPLIES) {
    if (item.match.test(message)) return item.reply;
  }
  return "CYVORIQ Solutions builds evidence-led data sanitization and device verification software—CYVRA Windows (cyvra.co.in) and CYVRA Android (cyvoriq.com/mobile.html). For a technical walkthrough or pilot quote, please email hello@cyvoriq.com or visit our Contact page.";
}

export async function onRequestPost(context) {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store"
  };

  try {
    const body = await context.request.json();
    const message = String(body?.message || "").trim().slice(0, 1000);
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];

    if (!message) {
      return new Response(JSON.stringify({ error: "Message is required." }), { status: 400, headers });
    }

    const apiKey = context.env?.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ reply: getFallbackReply(message), mode: "faq_fallback" }), { status: 200, headers });
    }

    const contents = [];
    for (const turn of history) {
      if (turn && (turn.role === "user" || turn.role === "model") && typeof turn.text === "string") {
        contents.push({ role: turn.role, parts: [{ text: turn.text.slice(0, 800) }] });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const payload = {
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 320
      }
    };

    const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) {
          return new Response(JSON.stringify({ reply, mode: "ai", model }), { status: 200, headers });
        }
      }
    }

    // Graceful fallback if API quota or network fails
    return new Response(JSON.stringify({ reply: getFallbackReply(message), mode: "faq_fallback" }), { status: 200, headers });
  } catch (err) {
    return new Response(
      JSON.stringify({
        reply: "I am momentarily unable to reach our live assistant. Please email hello@cyvoriq.com or visit contact.html and our technical team will respond promptly.",
        mode: "error_fallback"
      }),
      { status: 200, headers }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
