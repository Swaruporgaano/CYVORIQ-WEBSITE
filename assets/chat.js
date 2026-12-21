/* CYVORIQ Lightweight AI Sales Assistant (Zero-Database, Cloudflare Pages Function) */
(function () {
  if (document.getElementById("cyv-chat-root")) return;

  const style = document.createElement("style");
  style.textContent = `
    #cyv-chat-root { position: fixed; right: 20px; bottom: 20px; z-index: 9999; font-family: 'Inter', system-ui, -apple-system, sans-serif; }
    #cyv-chat-btn { background: linear-gradient(135deg, #0a1f44, #0f4c81); color: #fff; border: 1px solid rgba(56,189,248,0.4); border-radius: 999px; padding: 12px 18px; font-size: 14px; font-weight: 600; cursor: pointer; box-shadow: 0 10px 28px rgba(10,31,68,0.35); display: flex; align-items: center; gap: 8px; }
    #cyv-chat-btn:hover { filter: brightness(1.08); }
    #cyv-chat-panel { display: none; width: 350px; max-width: calc(100vw - 32px); height: 480px; max-height: calc(100vh - 96px); background: #ffffff; border: 1px solid #d9e2ec; border-radius: 16px; box-shadow: 0 18px 48px rgba(10,31,68,0.28); flex-direction: column; overflow: hidden; margin-bottom: 12px; }
    #cyv-chat-panel.open { display: flex; }
    .cyv-chat-hdr { background: #0a1f44; color: #fff; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; }
    .cyv-chat-hdr h4 { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 0.2px; }
    .cyv-chat-hdr small { display: block; font-size: 11px; color: #93c5fd; margin-top: 2px; }
    .cyv-chat-close { background: none; border: none; color: #cbd5e1; font-size: 20px; cursor: pointer; line-height: 1; }
    .cyv-chat-msgs { flex: 1; padding: 14px; overflow-y: auto; background: #f8fafc; display: flex; flex-direction: column; gap: 10px; }
    .cyv-msg { max-width: 85%; padding: 10px 12px; border-radius: 12px; font-size: 13px; line-height: 1.5; white-space: pre-wrap; word-wrap: break-word; }
    .cyv-msg.bot { align-self: flex-start; background: #fff; color: #0f172a; border: 1px solid #e2e8f0; }
    .cyv-msg.user { align-self: flex-end; background: #0f4c81; color: #fff; }
    .cyv-quick { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px; background: #fff; border-top: 1px solid #eef2f6; }
    .cyv-quick button { background: #f1f5f9; border: 1px solid #cbd5e1; color: #0f172a; border-radius: 999px; padding: 5px 10px; font-size: 11.5px; cursor: pointer; }
    .cyv-quick button:hover { background: #e2e8f0; }
    .cyv-chat-form { display: flex; gap: 8px; padding: 10px 12px; background: #fff; border-top: 1px solid #e2e8f0; }
    .cyv-chat-form input { flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 9px 11px; font-size: 13px; outline: none; }
    .cyv-chat-form input:focus { border-color: #0f4c81; }
    .cyv-chat-form button { background: #0a1f44; color: #fff; border: none; border-radius: 8px; padding: 0 14px; font-size: 13px; font-weight: 600; cursor: pointer; }
    .cyv-chat-form button:disabled { opacity: 0.6; cursor: not-allowed; }
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "cyv-chat-root";
  root.innerHTML = `
    <div id="cyv-chat-panel" role="dialog" aria-label="CYVORIQ Assistant">
      <div class="cyv-chat-hdr">
        <div>
          <h4>CYVORIQ Technical Assistant</h4>
          <small>CYVRA Windows · CYVRA Android · Compliance</small>
        </div>
        <button class="cyv-chat-close" id="cyv-chat-close" aria-label="Close chat">&times;</button>
      </div>
      <div class="cyv-chat-msgs" id="cyv-chat-msgs">
        <div class="cyv-msg bot">Hello! Ask me about CYVRA Windows (Windows), CYVRA Android (Android), DPDP/RBI evidence reports, or how to request a pilot demo.</div>
      </div>
      <div class="cyv-quick" id="cyv-quick">
        <button type="button" data-q="What is CYVRA Windows?">CYVRA Windows</button>
        <button type="button" data-q="How does CYVRA Android work?">CYVRA Android</button>
        <button type="button" data-q="How does CYVORIQ support DPDP and RBI compliance?">DPDP &amp; RBI</button>
        <button type="button" data-q="How do I request a pilot demo?">Request Demo</button>
      </div>
      <form class="cyv-chat-form" id="cyv-chat-form">
        <input id="cyv-chat-input" type="text" placeholder="Ask a question..." autocomplete="off" maxlength="600" />
        <button type="submit" id="cyv-chat-send">Send</button>
      </form>
    </div>
    <button id="cyv-chat-btn" type="button" aria-expanded="false">Ask CYVORIQ AI</button>
  `;
  document.body.appendChild(root);

  const panel = document.getElementById("cyv-chat-panel");
  const btn = document.getElementById("cyv-chat-btn");
  const closeBtn = document.getElementById("cyv-chat-close");
  const msgs = document.getElementById("cyv-chat-msgs");
  const form = document.getElementById("cyv-chat-form");
  const input = document.getElementById("cyv-chat-input");
  const sendBtn = document.getElementById("cyv-chat-send");
  const quick = document.getElementById("cyv-quick");
  const history = [];

  function addMsg(role, text) {
    const div = document.createElement("div");
    div.className = "cyv-msg " + (role === "user" ? "user" : "bot");
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  async function sendMessage(text) {
    const q = text.trim();
    if (!q) return;
    addMsg("user", q);
    input.value = "";
    sendBtn.disabled = true;
    const thinking = addMsg("bot", "Thinking...");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, history })
      });
      const data = await res.json();
      const reply = data.reply || "Please contact hello@cyvoriq.com for assistance.";
      thinking.textContent = reply;
      history.push({ role: "user", text: q }, { role: "model", text: reply });
      if (history.length > 12) history.splice(0, 2);
    } catch (e) {
      thinking.textContent = "Unable to connect right now. Please email hello@cyvoriq.com or visit our Contact page.";
    } finally {
      sendBtn.disabled = false;
      msgs.scrollTop = msgs.scrollHeight;
    }
  }

  btn.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) input.focus();
  });
  closeBtn.addEventListener("click", () => {
    panel.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });
  quick.addEventListener("click", (e) => {
    if (e.target.dataset && e.target.dataset.q) sendMessage(e.target.dataset.q);
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });
})();
