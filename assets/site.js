// CYVORIQ Solutions — Interactive Navigation, Verification & Form Handler v4
(function () {
  // 1. Desktop Products Dropdown (click + Escape + outside click)
  const dropWrap = document.querySelector('.nav-dropdown');
  const dropBtn = document.querySelector('.nav-drop-btn');
  if (dropWrap && dropBtn) {
    dropBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const open = dropWrap.classList.toggle('open');
      dropBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!dropWrap.contains(e.target)) {
        dropWrap.classList.remove('open');
        dropBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dropWrap.classList.remove('open');
        dropBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Mobile Navigation Drawer & Products Accordion
  const menuBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  const mobAccBtn = document.getElementById('mobileProductsBtn');
  const mobSub = document.getElementById('mobileProductsSub');
  if (mobAccBtn && mobSub) {
    mobAccBtn.addEventListener('click', function () {
      const open = mobSub.classList.toggle('open');
      mobAccBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // 3. Certificate Sample Verification Mode (verify-certificate.html)
  const certForm = document.getElementById('verifyCertForm');
  const certInput = document.getElementById('certIdInput');
  const certOut = document.getElementById('certResultBox');
  const SAMPLE_CERTS = {
    'CYV-2026-DEMO-001': {
      id: 'CYV-2026-DEMO-001',
      product: 'CYVRA Windows (Controlled Enterprise Release)',
      assetId: 'AST-BLR-2026-0419 (Enterprise Laptop · 512 GB NVMe SSD)',
      serial: 'SN-DEMO-88412-IND',
      standard: 'NIST SP 800-88 (Rev. 1 & Rev. 2 aligned) · Purge/Clear',
      timestamp: '2026-12-18T10:02:48Z',
      status: 'PASS — VERIFIED (0 RESIDUAL SECTORS)',
      hash: 'a9e4c17f5b2d8063e1a7c4f9b2d8e503c7a1f4b6d9e2c5a8f1b4d7e0c3a6f921',
      signature: 'RSA-2048 + SHA-256 Tamper-Evident Evidence Seal'
    },
    'CYV-SAMPLE-2026-001': {
      id: 'CYV-SAMPLE-2026-001',
      product: 'CYVRA Android (Enterprise Pilot)',
      assetId: 'MOB-DEL-2026-0112 (Enterprise Android Handset · Slot 04/50)',
      serial: 'IMEI-DEMO-358910-IND',
      standard: 'NIST SP 800-88 (Rev. 1 & Rev. 2 aligned) · Zero-Bypass Evidence',
      timestamp: '2026-12-19T14:26:11Z',
      status: 'PASS — 7 EVIDENCE DOMAINS VERIFIED',
      hash: '7c2e94b1d8f3a605e2c9b4a1f8d3e710b5a2c8d4f9e1a3b7c6d0e2f4a8b1c3d5',
      signature: 'SHA-256 Paired PDF Evidence Package'
    }
  };

  function renderSampleCert(rawVal) {
    if (!certOut) return;
    const key = (rawVal || '').trim().toUpperCase();
    const rec = SAMPLE_CERTS[key];
    certOut.classList.add('show');
    if (rec) {
      certOut.classList.remove('error');
      certOut.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
        '<strong style="color:#166534;font-size:1.08rem;">✓ Sample Certificate Verified</strong>' +
        '<span class="badge badge-green" style="margin:0;">Read-Only Sample Output</span></div>' +
        '<div class="table-wrap"><table><tbody>' +
        '<tr><th style="width:34%;">Certificate ID</th><td class="mono">' + rec.id + '</td></tr>' +
        '<tr><th>Platform</th><td>' + rec.product + '</td></tr>' +
        '<tr><th>Asset ID</th><td>' + rec.assetId + '</td></tr>' +
        '<tr><th>Serial / Identifier</th><td class="mono">' + rec.serial + '</td></tr>' +
        '<tr><th>Sanitization Standard</th><td>' + rec.standard + '</td></tr>' +
        '<tr><th>Verification Timestamp</th><td class="mono">' + rec.timestamp + '</td></tr>' +
        '<tr><th>Pass Status</th><td><strong style="color:#166534;">' + rec.status + '</strong></td></tr>' +
        '<tr><th>Cryptographic Seal</th><td>' + rec.signature + '</td></tr>' +
        '<tr><th>SHA-256 Signature Hash</th><td class="mono">' + rec.hash + '</td></tr>' +
        '</tbody></table></div>' +
        '<div class="btn-row"><a class="btn btn-primary" href="assets/CYVORIQ_Sample_Report_ADS_Pack.pdf" target="_blank" rel="noopener">Download Sample Report A / D / S Pack (PDF)</a></div>';
    } else {
      certOut.classList.add('error');
      certOut.innerHTML =
        '<strong style="color:#991b1b;">Certificate ID not found in Sample Verification Mode.</strong>' +
        '<p style="margin:8px 0 0;">Try sample ID <code>CYV-2026-DEMO-001</code> (CYVRA Windows) or <code>CYV-SAMPLE-2026-001</code> (CYVRA Android). For production audit verification, email <a href="mailto:hello@cyvoriq.com">hello@cyvoriq.com</a>.</p>';
    }
  }

  if (certForm && certInput) {
    certForm.addEventListener('submit', function (e) {
      e.preventDefault();
      renderSampleCert(certInput.value);
    });
    document.querySelectorAll('[data-sample-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        certInput.value = btn.getAttribute('data-sample-id');
        renderSampleCert(certInput.value);
      });
    });
  }

  // 4. Zero-Database Contact Form (Web3Forms with Mailto Fallback)
  const contactForm = document.getElementById('cyvoriqContactForm');
  const contactStatus = document.getElementById('contactFormStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const key = (window.CYVORIQ_WEB3FORMS_KEY || '').trim();
      const fd = new FormData(contactForm);
      if (!key) {
        const subject = encodeURIComponent('[CYVORIQ Inquiry] ' + (fd.get('topic') || 'Enterprise Inquiry'));
        const body = encodeURIComponent(
          'Name: ' + (fd.get('name') || '') + '\n' +
          'Organization: ' + (fd.get('organization') || '') + '\n' +
          'Email: ' + (fd.get('email') || '') + '\n' +
          'Phone: ' + (fd.get('phone') || '') + '\n' +
          'Product Interest: ' + (fd.get('topic') || '') + '\n\n' +
          (fd.get('message') || '')
        );
        window.location.href = 'mailto:hello@cyvoriq.com?subject=' + subject + '&body=' + body;
        contactStatus.innerHTML = '<div class="notice-bar"><strong>Opening your email client to send directly to hello@cyvoriq.com.</strong> You can also call +91 8777802431.</div>';
        return;
      }
      fd.append('access_key', key);
      contactStatus.innerHTML = '<div class="notice-bar">Sending your inquiry securely…</div>';
      try {
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
        const data = await res.json();
        if (data.success) {
          contactForm.reset();
          contactStatus.innerHTML = '<div class="notice-bar" style="border-color:#86efac;background:#f0fdf4;color:#166534;"><strong>Thank you.</strong> Your inquiry has been routed to hello@cyvoriq.com. Our team responds within one business day.</div>';
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } catch (err) {
        contactStatus.innerHTML = '<div class="notice-bar" style="border-color:#fca5a5;background:#fef2f2;color:#991b1b;">Direct form submission is temporarily unavailable. Please email <a href="mailto:hello@cyvoriq.com">hello@cyvoriq.com</a> or call +91 8777802431.</div>';
      }
    });
  }
})();
