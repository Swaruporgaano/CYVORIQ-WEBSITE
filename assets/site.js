/* CYVORIQ Shared Navigation, Video Slots & Contact Handler */
(function () {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Graceful fallback for optional product video slots if MP4 not uploaded yet
  document.querySelectorAll("video[data-fallback-id]").forEach((vid) => {
    vid.addEventListener("error", () => {
      const note = document.getElementById(vid.getAttribute("data-fallback-id"));
      if (note) note.style.display = "block";
    }, true);
  });

  // Contact form handler (Web3Forms with automatic mailto fallback)
  const contactForm = document.getElementById("cyvoriq-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("form-status");
      const btn = contactForm.querySelector('button[type="submit"]');
      const fd = new FormData(contactForm);
      const key = (window.CYVORIQ_WEB3FORMS_KEY || "").trim();

      if (!key) {
        const subject = encodeURIComponent("CYVORIQ Inquiry: " + (fd.get("interest") || "Enterprise Consultation"));
        const body = encodeURIComponent(
          "Name: " + (fd.get("name") || "") + "\n" +
          "Organization: " + (fd.get("company") || "") + "\n" +
          "Email: " + (fd.get("email") || "") + "\n" +
          "Phone: " + (fd.get("phone") || "") + "\n" +
          "Interest: " + (fd.get("interest") || "") + "\n\n" +
          "Message:\n" + (fd.get("message") || "")
        );
        status.style.color = "#0f4c81";
        status.textContent = "Opening your email client to send this inquiry directly to hello@cyvoriq.com...";
        window.location.href = "mailto:hello@cyvoriq.com?subject=" + subject + "&body=" + body;
        return;
      }

      btn.disabled = true;
      status.style.color = "#334155";
      status.textContent = "Submitting your request...";
      fd.append("access_key", key);
      fd.append("subject", "CYVORIQ Website Inquiry — " + (fd.get("company") || fd.get("name") || "New Lead"));

      try {
        const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
        const data = await res.json();
        if (data.success) {
          status.style.color = "#15803d";
          status.textContent = "Thank you. Your inquiry has been received—our technical team will respond within one business day.";
          contactForm.reset();
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch (err) {
        status.style.color = "#b91c1c";
        status.textContent = "We could not submit the form automatically. Please email hello@cyvoriq.com or call +91 8777802431.";
      } finally {
        btn.disabled = false;
      }
    });
  }

  // Static sample certificate preview on verify-certificate.html
  const verifyForm = document.getElementById("verify-form");
  if (verifyForm) {
    verifyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = (document.getElementById("certId").value || "").trim().toUpperCase();
      const box = document.getElementById("verifyResult");
      if (!id) return;
      if (id === "CYV-2026-DEMO-001" || id === "CYV-SAMPLE-2026-001") {
        box.innerHTML = `
          <div class="card" style="border-left:4px solid #15803d;margin-top:18px;">
            <span class="badge" style="background:#dcfce7;color:#166534;">Sample Verified Record</span>
            <h3 style="margin-bottom:8px;">Certificate ID: ${id}</h3>
            <p><strong>Document Type:</strong> Report S — Sanitization &amp; Verification Record (Demo Sample)</p>
            <p><strong>Asset / Serial:</strong> DEMO-NB-00412 · SN: PF3X9DEMO001 (Windows Endpoint)</p><p><strong>Status &amp; Timestamp:</strong> PASS (0 Unreadable Sectors) · 2026-12-21 10:04 IST</p>
            <p><strong>Standard Applied:</strong> NIST SP 800-88 (Rev. 1 & Rev. 2 aligned) (Purge) · Verified Post-Sanitization Read</p>
            <p class="mono" style="font-size:12px;word-break:break-all;"><strong>SHA-256 Digest:</strong> 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08</p>
            <p style="margin-bottom:0;font-size:13px;color:#475569;">This is an illustrative demonstration record showing the structure of a CYVRA Report S verification payload.</p>
          </div>`;
      } else {
        const mailHref = "mailto:hello@cyvoriq.com?subject=" + encodeURIComponent("Certificate Verification Request: " + id) +
          "&body=" + encodeURIComponent("Please confirm authenticity for CYVORIQ Certificate ID: " + id + "\nOrganization: ");
        box.innerHTML = `
          <div class="card" style="border-left:4px solid #dd4f0b;margin-top:18px;">
            <span class="badge badge-orange">Direct Auditor Verification</span>
            <h3 style="margin-bottom:8px;">Manual Registry Confirmation Required</h3>
            <p>To protect client asset confidentiality, live customer certificates are verified through direct hash-and-signature confirmation rather than an open public directory.</p>
            <p style="margin-bottom:14px;">Submit Certificate ID <strong class="mono">${id.replace(/[<>&"]/g, "")}</strong> along with the SHA-256 hash printed on your Report S PDF for official confirmation.</p>
            <a class="btn btn-primary" href="${mailHref}">Request Auditor Confirmation via Email</a>
          </div>`;
      }
    });
  }
})();
