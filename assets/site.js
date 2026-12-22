(function () {
  // Desktop Products Mega-Menu
  const dropdown = document.querySelector('.nav-dropdown');
  const dropBtn = document.querySelector('.nav-dropdown-btn');
  if (dropdown && dropBtn) {
    dropBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle('open');
      dropBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        dropBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdown.classList.remove('open');
        dropBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Interactive Tabs (Report A / D / S)
  document.querySelectorAll('.tabs-bar').forEach((bar) => {
    const buttons = bar.querySelectorAll('.tab-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('aria-controls');
        buttons.forEach((b) => b.setAttribute('aria-selected', 'false'));
        btn.setAttribute('aria-selected', 'true');
        const container = bar.parentElement;
        container.querySelectorAll('.tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.id === targetId);
        });
      });
    });
  });

  // Contact Form (Web3Forms)
  const contactForm = document.getElementById('cyvoriqContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      const key = (window.CYVORIQ_WEB3FORMS_KEY || '').trim();
      const data = new FormData(contactForm);
      if (!key) {
        status.className = 'form-status ok';
        status.textContent = 'Enquiry prepared. Please email hello@cyvoriq.com directly or add your Web3Forms key in assets/config.js to enable instant submissions.';
        return;
      }
      data.append('access_key', key);
      status.className = 'form-status ok';
      status.textContent = 'Submitting your enquiry...';
      try {
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        const json = await res.json();
        if (json.success) {
          status.className = 'form-status ok';
          status.textContent = 'Thank you. Your enterprise enquiry has been received by CYVORIQ Solutions. Our team will respond within one business day.';
          contactForm.reset();
        } else {
          throw new Error(json.message || 'Submission failed');
        }
      } catch (err) {
        status.className = 'form-status err';
        status.textContent = 'Unable to submit right now. Please email hello@cyvoriq.com or call +91 8777802431.';
      }
    });
  }

  // Sample Certificate Verifier (verify-certificate.html)
  const verifyForm = document.getElementById('verifyCertForm');
  if (verifyForm) {
    const sampleBtn = document.getElementById('fillSampleBtn');
    const input = document.getElementById('certIdInput');
    const resultBox = document.getElementById('verifyResult');
    if (sampleBtn && input) {
      sampleBtn.addEventListener('click', () => {
        input.value = 'CYV-2026-DEMO-001';
        verifyForm.dispatchEvent(new Event('submit'));
      });
    }
    verifyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (input.value || '').trim().toUpperCase();
      if (val === 'CYV-2026-DEMO-001') {
        resultBox.style.display = 'block';
        resultBox.innerHTML = `
          <div class="card card-accent-top" style="margin-top:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <h3 style="margin:0;">Sample Verification Record — CYV-2026-DEMO-001</h3>
              <span class="mono-tag mono-tag-ready">SIGNATURE VERIFIED · PASS</span>
            </div>
            <div class="code-evidence">
<span class="k">certificate_id:</span>   <span class="v">CYV-2026-DEMO-001 (Sample Read-Only Record)</span>
<span class="k">platform:</span>         <span class="v">CYVRA Windows — Report S (Sanitization Verification)</span>
<span class="k">asset_id:</span>         <span class="v">ENT-BLR-LT-0492</span>
<span class="k">drive_serial:</span>     <span class="v">NVMe-S64NNE0R819204A (512 GB NVMe SSD)</span>
<span class="k">wipe_standard:</span>    <span class="v">NIST SP 800-88 (Rev. 1 &amp; Rev. 2 aligned) — Purge + Read-Back Verify</span>
<span class="k">timestamp_utc:</span>    <span class="v">2026-12-18T11:42:19Z</span>
<span class="k">status:</span>           <span class="ok">VERIFIED PASS (0 residual user sectors detected)</span>
<span class="k">sha256_digest:</span>    <span class="hi">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span>
<span class="k">rsa2048_seal:</span>     <span class="v">VALID (Detached PKCS#1 v1.5 Cryptographic Signature)</span>
            </div>
          </div>`;
      } else {
        resultBox.style.display = 'block';
        resultBox.innerHTML = `
          <div class="card" style="margin-top:20px;border-left:4px solid #EA580C;">
            <h3 style="margin:0 0 6px;">Record Not Found in Sample Mode</h3>
            <p>Enter <strong>CYV-2026-DEMO-001</strong> to inspect a sample signed Report S verification output, or contact <a href="mailto:hello@cyvoriq.com" style="color:#EA580C;font-weight:700;">hello@cyvoriq.com</a> for enterprise verification API onboarding.</p>
          </div>`;
      }
    });
  }
})();
