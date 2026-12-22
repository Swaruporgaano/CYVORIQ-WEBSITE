// Cloudflare Pages Function: POST /api/chat
// Uses free-tier Google Gemini API via encrypted env.GEMINI_API_KEY

const SYSTEM_PROMPT = `You are the official AI Technical & Enterprise Sales Assistant for CYVORIQ Solutions Private Limited (https://www.cyvoriq.com).

STRICT GROUNDING RULES:
1. Promote CYVORIQ purely on its proprietary software engineering, cybersecurity architecture, and evidence-led compliance capabilities. Never mention individual personal names or founder biographies.
2. Focus ONLY on CYVORIQ's two production-ready enterprise software platforms:
   - CYVRA Windows (https://www.cyvoriq.com/cyvra-windows.html): Ready-to-deploy enterprise Windows data sanitization and endpoint lifecycle intelligence software. Enforces the 7-stage evidence lifecycle (Intake, Assess, Diagnose, Verify, Decide, Sanitize, Report), aligned with NIST SP 800-88 (Rev. 1 & Rev. 2 aligned) Clear/Purge and DoD 5220.22-M across HDDs, SATA SSDs, NVMe, and SEDs. Strictly separates Report A (Intake), Report D (Diagnostics), and Report S (Sanitization Verification), sealed with SHA-256 + RSA-2048.
   - CYVRA Android (https://www.cyvoriq.com/cyvra-android.html): Ready-to-deploy enterprise Android Mobile Device Verification platform. Parallelly scans up to 50 Android devices via a single industrial USB extender across 7 evidence domains, produces SHA-256-paired PDF reports, and enforces a strict zero-bypass security posture (never bypasses PINs, passwords, patterns, or FRP).
3. Do NOT mention or link any external portal, auction marketplace, or pilot/beta status. Both CYVRA Windows and CYVRA Android are ready for commercial enterprise deployment.
4. Compliance positioning: CYVORIQ's technical evidence supports India DPDP Act 2023, RBI IT Governance, ISO/IEC 27001:2022, and CPCB E-Waste Management Rules. Always remain precise: CYVRA is a technology and evidence platform—not legal advice, statutory auditing, or government certification.
5. Contact details: hello@cyvoriq.com | partners@cyvoriq.com | +91 8777802431 | Offices in New Delhi and Bengaluru, India.
6. Keep responses concise (2-4 sentences), clear, and B2B-appropriate.`;

const FALLBACK_REPLIES = [
  {
    match: /(windows|laptop|desktop|ssd|hdd|nvme|nist|dod|wipe|sanitiz)/i,
    reply: "CYVRA Windows is CYVORIQ's ready-to-deploy enterprise data sanitization and Windows endpoint intelligence platform. It enforces a 7-stage lifecycle aligned with NIST SP 800-88 (Rev. 1 & Rev. 2) and DoD 5220.22-M, issuing separate Report A, Report D, and Report S certificates sealed with SHA-256 and RSA-2048. Visit cyvra-windows.html or email hello@cyvoriq.com to schedule a walkthrough."
  },
  {
    match: /(android|mobile|phone|tablet|frp|50|usb)/i,
    reply: "CYVRA Android is our ready-to-deploy enterprise mobile verification platform. It inspects up to 50 Android devices in parallel via a single USB extender across 7 evidence domains, generates SHA-256-paired PDF evidence reports, and maintains a strict zero-bypass security posture. Visit cyvra-android.html or contact hello@cyvoriq.com."
  },
  {
    match: /(dpdp|rbi|compliance|audit|certificate|legal|cpcb|iso|bank|nbfc|bfsi)/i,
    reply: "CYVORIQ produces tamper-evident, per-device technical evidence (Report A, Report D, and Report S) designed to support DPDP Act 2023, RBI IT Governance, ISO/IEC 27001:2022, and CPCB E-Waste workflows. Note that CYVRA is a technology and evidence platform and does not provide legal advice or government certification."
  },
  {
    match: /(price|pricing|cost|quote|demo|contact|license|buy|partner|itad|recycler)/i,
    reply: "Both CYVRA Windows and CYVRA Android are ready for commercial enterprise and CPCB-authorized ITAD/recycler deployment. Submit your volume and requirements on contact.html, email hello@cyvoriq.com (or partners@cyvoriq.com), or call +91 8777802431."
  }
];

function getFallbackReply(message) {
  for (const item of FALLBACK_REPLIES) {
    if (item.match.test(message)) return item.reply;
  }
  return "CYVORIQ Solutions develops production-ready enterprise cybersecurity software—CYVRA Windows and CYVRA Android. Explore our products on products.html or reach us at hello@cyvoriq.com to request a technical demonstration.";
}

export async function onRequestPost(context) {
  const headers = { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" };
  try {
    const body = await context.request.json();
    const message = (body.message || "").trim().slice(0, 800);
    if (!message) {
      return new Response(JSON.stringify({ reply: "Please enter a question about CYVRA Windows, CYVRA Android, or enterprise licensing." }), { headers });
    }
    const apiKey = context.env && context.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ reply: getFallbackReply(message) }), { headers });
    }
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 280 }
        })
      }
    );
    if (!resp.ok) {
      return new Response(JSON.stringify({ reply: getFallbackReply(message) }), { headers });
    }
    const data = await resp.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackReply(message);
    return new Response(JSON.stringify({ reply }), { headers });
  } catch (e) {
    return new Response(JSON.stringify({ reply: "Please reach our enterprise team directly at hello@cyvoriq.com or +91 8777802431." }), { headers });
  }
}
