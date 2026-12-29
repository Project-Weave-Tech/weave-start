/* Weave contact form. One script for both sites: it adds a "Write to us"
   section at the bottom of the page (before footer.site, else after <main>,
   or inside an element with data-weave-contact) and posts to the contact
   function. Colours and fonts come from each site's own tokens.
   Options on the script tag: data-endpoint (default projectweave.tech),
   data-max (width of the section, to match the page). */
(function () {
  var me = document.currentScript;
  var ENDPOINT = (me && me.getAttribute('data-endpoint')) || 'https://projectweave.tech/api/contact';
  var started = Date.now();

  var css = [
    '.wc{--wc-acc:var(--forest,var(--acc,#0A4420));--wc-on:var(--on-forest,var(--on,#fff));--wc-ink:var(--ink,#0E0E0E);--wc-text:var(--text-2,var(--text,#4A4A46));--wc-line:var(--edge,#949C88);--wc-card:var(--card,#fff);--wc-ok:var(--sage-ink,var(--ol,#4C6636));',
    'max-width:var(--wc-max,1240px);margin:0 auto;padding:64px 24px;box-sizing:border-box;color:var(--wc-ink);font-family:var(--body,inherit)}',
    '.wc *{box-sizing:border-box}',
    '.wc-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:40px;align-items:start}',
    '@media(max-width:820px){.wc-in{grid-template-columns:1fr;gap:20px}.wc{padding:48px 16px}}',
    '.wc h2{font-family:var(--display,inherit);font-weight:500;font-size:clamp(1.8rem,3.4vw,2.6rem);line-height:1.08;margin:0 0 12px}',
    '.wc .wc-lead{font-size:17px;line-height:1.55;color:var(--wc-text);margin:0;max-width:40ch}',
    '.wc form{display:grid;gap:16px}',
    '.wc .wc-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}',
    '@media(max-width:560px){.wc .wc-row{grid-template-columns:1fr}}',
    '.wc label{display:grid;gap:6px;font-size:15px;font-weight:500}',
    '.wc input,.wc textarea{font:inherit;font-size:16px;line-height:1.5;color:var(--wc-ink);background:var(--wc-card);border:1px solid var(--wc-line);border-radius:6px;padding:11px 13px;min-height:44px;width:100%;transition:border-color .2s,box-shadow .2s}',
    '.wc textarea{min-height:150px;resize:vertical}',
    '.wc input:focus-visible,.wc textarea:focus-visible,.wc button:focus-visible{outline:2px solid var(--wc-acc);outline-offset:2px}',
    '.wc [aria-invalid=true]{border-color:#A8321E}',
    '.wc .wc-err{font-size:14px;font-weight:400;color:#A8321E;min-height:0}',
    '.wc .wc-err:empty{display:none}',
    '.wc .wc-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}',
    '.wc .wc-foot{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center}',
    '.wc button{font:inherit;font-size:15px;font-weight:500;min-height:44px;padding:11px 22px;border-radius:6px;border:1px solid var(--wc-acc);background:var(--wc-acc);color:var(--wc-on);cursor:pointer;display:inline-flex;align-items:center;gap:10px;transition:opacity .2s}',
    '.wc button:hover{opacity:.88}',
    '.wc button[disabled]{cursor:progress;opacity:.7}',
    '.wc .wc-spin{width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:wcspin .8s linear infinite;display:none}',
    '.wc button[disabled] .wc-spin{display:inline-block}',
    '@keyframes wcspin{to{transform:rotate(360deg)}}',
    '@media(prefers-reduced-motion:reduce){.wc .wc-spin{animation:none}}',
    '.wc .wc-note{font-size:14px;color:var(--wc-text);margin:0}',
    '.wc .wc-status{font-size:15px;margin:0}',
    '.wc .wc-status.ok{color:var(--wc-ok);font-weight:500}',
    '.wc .wc-status.bad{color:#A8321E}',
    '.wc .wc-status a{color:inherit}'
  ].join('');

  var html =
    '<div class="wc-in">' +
      '<div><h2 id="wc-title">Write to us</h2>' +
      '<p class="wc-lead">Questions, ideas, an offer of help. Our team reads every message and replies by email.</p></div>' +
      '<form novalidate aria-labelledby="wc-title">' +
        '<div class="wc-row">' +
          '<label>Your name<input name="name" autocomplete="name" maxlength="120" required><span class="wc-err" id="wc-e-name"></span></label>' +
          '<label>Your email<input name="email" type="email" autocomplete="email" maxlength="200" required><span class="wc-err" id="wc-e-email"></span></label>' +
        '</div>' +
        '<label>Your message<textarea name="message" maxlength="5000" required></textarea><span class="wc-err" id="wc-e-message"></span></label>' +
        '<label class="wc-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '<div class="wc-foot"><button type="submit"><span class="wc-spin" aria-hidden="true"></span><span class="wc-btxt">Send message</span></button>' +
        '<p class="wc-note">We use your email only to reply to you.</p></div>' +
        '<p class="wc-status" role="status" aria-live="polite"></p>' +
      '</form>' +
    '</div>';

  function mount() {
    if (document.querySelector('section.wc')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var sec = document.createElement('section');
    sec.className = 'wc'; sec.id = 'contact'; sec.innerHTML = html;
    var max = me && me.getAttribute('data-max');
    if (max) sec.style.setProperty('--wc-max', max);
    var slot = document.querySelector('[data-weave-contact]');
    var foot = document.querySelector('footer.site');
    var main = document.querySelector('main');
    if (slot) slot.appendChild(sec);
    else if (foot) foot.parentNode.insertBefore(sec, foot);
    else if (main) main.parentNode.insertBefore(sec, main.nextSibling);
    else document.body.appendChild(sec);
    wire(sec.querySelector('form'));
  }

  var MSG = {
    name: 'Please add your name.',
    email: 'Please add an email address we can reply to.',
    message: 'Please write a message.'
  };

  function wire(form) {
    var btn = form.querySelector('button'), btxt = form.querySelector('.wc-btxt');
    var status = form.querySelector('.wc-status');
    function setErr(f, text) {
      var el = form.elements[f];
      el.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (text) el.setAttribute('aria-describedby', 'wc-e-' + f); else el.removeAttribute('aria-describedby');
      form.querySelector('#wc-e-' + f).textContent = text || '';
    }
    ['name', 'email', 'message'].forEach(function (f) {
      form.elements[f].addEventListener('input', function () { if (this.getAttribute('aria-invalid') === 'true') setErr(f, ''); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = ''; status.className = 'wc-status';
      var v = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim()
      };
      var bad = null;
      if (!v.name) { setErr('name', MSG.name); bad = bad || 'name'; } else setErr('name', '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) { setErr('email', MSG.email); bad = bad || 'email'; } else setErr('email', '');
      if (v.message.length < 2) { setErr('message', MSG.message); bad = bad || 'message'; } else setErr('message', '');
      if (bad) { form.elements[bad].focus(); return; }

      btn.disabled = true; btxt.textContent = 'Sending…';
      fetch(ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: v.name, email: v.email, message: v.message, website: form.elements.website.value, page: location.href, elapsed: Date.now() - started })
      }).then(function (r) { return r.json().catch(function () { return { ok: false }; }).then(function (j) { j.status = r.status; return j; }); })
        .then(function (j) {
          if (j.ok) {
            form.reset();
            status.className = 'wc-status ok';
            status.textContent = 'Thank you. Your message is on its way, and we will reply by email.';
          } else if (j.error && MSG[j.error]) {
            setErr(j.error, MSG[j.error]); form.elements[j.error].focus();
          } else {
            fail(j.status === 429 ? 'You have sent several messages in the last hour. Please try again later, or write to ' : 'That did not send. Please try again, or write to ');
          }
        })
        .catch(function () { fail('That did not send. Please try again, or write to '); })
        .then(function () { btn.disabled = false; btxt.textContent = 'Send message'; });
    });
    function fail(lead) {
      status.className = 'wc-status bad';
      status.innerHTML = lead + '<a href="mailto:hello@projectweave.tech">hello@projectweave.tech</a>.';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
