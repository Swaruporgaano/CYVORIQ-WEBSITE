(function () {
  const fab = document.getElementById('chatFab');
  const drawer = document.getElementById('chatDrawer');
  const closeBtn = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const msgs = document.getElementById('chatMessages');
  if (!fab || !drawer) return;

  fab.addEventListener('click', () => {
    drawer.classList.toggle('open');
    if (drawer.classList.contains('open') && input) input.focus();
  });
  if (closeBtn) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));

  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = (input.value || '').trim();
      if (!q) return;
      addMsg(q, 'user');
      input.value = '';
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: q })
        });
        const data = await res.json();
        addMsg(data.reply || 'Please reach us at hello@cyvoriq.com for enterprise assistance.', 'bot');
      } catch (err) {
        addMsg('Our team can help directly at hello@cyvoriq.com or +91 8777802431.', 'bot');
      }
    });
  }
})();
