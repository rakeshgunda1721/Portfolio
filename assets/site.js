(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = id => document.getElementById(id);
  // Navigation is available even when JavaScript is disabled.
  const menu = document.querySelector('.menu-toggle');
  const nav = $('nav');
  if (menu && nav) {
    function setMenu(open, focus = false) {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.querySelector('span').textContent = open ? '−' : '+';
      if (focus) menu.focus();
    }
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) setMenu(false, true);
    });
    document.addEventListener('click', event => {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
    });
    const breakpoint = matchMedia('(min-width:701px)');
    const onChange = event => { if (event.matches) setMenu(false); };
    if (breakpoint.addEventListener) breakpoint.addEventListener('change', onChange);
    else if (breakpoint.addListener) breakpoint.addListener(onChange);
  }

  const filters = document.querySelector('.filters');
  if (filters) {
    const buttons = [...filters.querySelectorAll('button[data-filter]')];
    const rows = [...document.querySelectorAll('.research-row')];
    function filterProjects(category) {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
      let shown = 0;
      rows.forEach(row => {
        row.hidden = category !== 'all' && row.dataset.category !== category;
        if (!row.hidden) shown++;
      });
      $('filter-count').textContent = shown + (shown === 1 ? ' study' : ' studies');
    }
    buttons.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
    filters.hidden = false;
    filterProjects('all');
  }

  const form = $('contactForm');
  if (form) {
    const submit = $('contactSubmit');
    const status = $('formStatus');
    const fallback = $('emailFallback');
    let sending = false;
    const say = (message, state) => { status.textContent = message; status.dataset.state = state; };
    const updateFallback = () => {
      const body = 'Name: ' + $('name').value.trim() + '\nEmail: ' + $('email').value.trim() + '\n\n' + $('message').value.trim();
      fallback.href = 'mailto:rakeshgunda1721@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry') + '&body=' + encodeURIComponent(body);
    };
    form.addEventListener('input', () => { if (!fallback.hidden) updateFallback(); });
    form.addEventListener('submit', async event => {
      if (!window.fetch || !window.FormData) return; // Use normal HTML form submission in older browsers.
      event.preventDefault();
      if (sending) return;
      const name = $('name').value.trim(), message = $('message').value.trim();
      if (!name || !message) {
        say('Please enter your name and message.', 'error');
        (!name ? $('name') : $('message')).focus();
        return;
      }
      const data = new FormData(form);
      data.set('name',name);
      data.set('email',$('email').value.trim());
      data.set('message',message);
      sending = true;
      submit.disabled = true;
      form.setAttribute('aria-busy','true');
      submit.textContent = 'Sending…';
      fallback.hidden = true;
      say('Sending your message…','pending');
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timeout = controller ? setTimeout(() => controller.abort(), 15000) : null;
      try {
        const response = await fetch(form.action, {method:'POST',body:data,headers:{Accept:'application/json'},...(controller ? {signal:controller.signal} : {})});
        const result = await response.json().catch(() => null);
        if (!response.ok || !result || result.ok === false || (Array.isArray(result.errors) && result.errors.length)) throw new Error('Submission not confirmed');
        form.reset();
        say('Thank you — your message has been sent.','success');
      } catch (error) {
        updateFallback();
        fallback.hidden = false;
        say(error.name === 'AbortError' ? 'The request timed out. Delivery could not be confirmed. You can retry or use email.' : 'Delivery could not be confirmed. Your message has been kept. Please retry or use email.','error');
      } finally {
        if (timeout) clearTimeout(timeout);
        sending = false;
        submit.disabled = false;
        submit.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
        form.removeAttribute('aria-busy');
      }
    });
  }
})();
