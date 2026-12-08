(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem('idpl:' + k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem('idpl:' + k, JSON.stringify(v))
  };
  const STEPS = window.STEPS, MODULES = window.MODULES;
  let done = new Set(store.get('done', []));
  let current = store.get('current', STEPS[0].id);

  /* ---------- Toast ---------- */
  let toastT;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); };

  /* ---------- Sistema operativo ---------- */
  const detectOS = () => /Win/i.test(navigator.userAgent) ? 'win' : 'mac';
  const setOS = os => {
    document.documentElement.dataset.os = os;
    store.set('os', os);
    $$('[data-os-btn], .os-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.os === os)));
  };
  $$('.os-switch button').forEach(b => b.addEventListener('click', () => { setOS(b.dataset.os); toast(b.dataset.os === 'mac' ? 'Mostrando comandos para Mac' : 'Mostrando comandos para Windows'); }));
  setOS(store.get('os', detectOS()));

  /* ---------- Copiar ---------- */
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const code = btn.closest('.code, .cheat')?.querySelector('code')?.innerText ?? '';
    try { await navigator.clipboard.writeText(code); }
    catch { const ta = document.createElement('textarea'); ta.value = code; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    btn.textContent = '¡Copiado!'; btn.classList.add('ok');
    setTimeout(() => { btn.textContent = 'Copiar'; btn.classList.remove('ok'); }, 1500);
  });

  /* ---------- Progreso ---------- */
  const pct = () => Math.round(done.size / STEPS.length * 100);
  const nextPending = () => STEPS.find(s => !done.has(s.id)) || STEPS[STEPS.length - 1];
  function renderProgress() {
    const p = pct();
    $('#ring').style.setProperty('--p', p);
    $('#ring-pct').textContent = p + '%';
    $('#bar-fill').style.width = p + '%';
    $('#stepper-count').textContent = `${done.size} / ${STEPS.length}`;
    const n = nextPending();
    $('#next-step-title').textContent = done.size === STEPS.length ? '¡Ruta completada! 🎉' : n.title;
    $('#next-step-btn').href = '#ruta/' + n.id;
    $('#cta-continue').textContent = done.size ? 'Continuar donde me quedé' : 'Empezar la ruta';
    $('#cta-continue').href = '#ruta/' + n.id;
    renderModules();
  }

  function renderModules() {
    $('#modules-grid').innerHTML = MODULES.map((m, i) => {
      const steps = STEPS.filter(s => s.module === m.id);
      const d = steps.filter(s => done.has(s.id)).length;
      const state = d === steps.length ? 'done' : d ? 'progress' : '';
      return `<a class="module ${state}" href="#ruta/${steps.find(s => !done.has(s.id))?.id || steps[0].id}">
        <div class="module__top"><span class="module__icon">${m.icon}</span><span class="module__num">Módulo ${i + 1}</span></div>
        <h3>${m.name}</h3><p>${m.desc}</p>
        <div class="module__foot"><div class="bar bar--sm"><div class="bar__fill" style="width:${d / steps.length * 100}%"></div></div><span>${d}/${steps.length}</span></div>
      </a>`;
    }).join('');
  }

  function renderStepper() {
    let html = '';
    MODULES.forEach(m => {
      html += `<li class="stepper__mod">${m.icon} ${m.name}</li>`;
      STEPS.forEach((s, i) => {
        if (s.module !== m.id) return;
        html += `<li><a href="#ruta/${s.id}" class="stepper__item ${done.has(s.id) ? 'is-done' : ''} ${s.id === current ? 'is-current' : ''}" ${s.id === current ? 'aria-current="step"' : ''}>
          <span class="dot">${done.has(s.id) ? '✓' : i + 1}</span><span>${s.title}</span></a></li>`;
      });
    });
    $('#stepper-list').innerHTML = html;
  }

  function renderStep(id) {
    const i = Math.max(0, STEPS.findIndex(s => s.id === id));
    const s = STEPS[i]; current = s.id; store.set('current', current);
    const mod = MODULES.find(m => m.id === s.module);
    const prev = STEPS[i - 1], next = STEPS[i + 1];
    const isDone = done.has(s.id);
    $('#step').innerHTML = `
      <div class="step__meta"><span class="pill">${mod.icon} ${mod.name}</span><span class="pill pill--soft">Paso ${i + 1} de ${STEPS.length}</span><span class="pill pill--soft">⏱ ${s.time}</span></div>
      <div class="step__mprog" aria-hidden="true"><div class="bar"><div class="bar__fill" style="width:${(i + 1) / STEPS.length * 100}%"></div></div></div>
      <h1 class="step__title">${s.title}</h1>
      <p class="step__summary">${s.summary}</p>
      ${window.renderShots ? window.renderShots(s.id) : ''}
      <div class="step__body">${s.body}</div>
      <div class="step__actions">
        <button type="button" class="btn ${isDone ? 'btn--done' : 'btn--accent'} btn--block" id="mark-done">${isDone ? '✓ Hecho · toca para desmarcar' : 'Marcar como hecho y continuar'}</button>
        <div class="step__nav">
          ${prev ? `<a class="btn btn--ghost" href="#ruta/${prev.id}">← Anterior</a>` : '<span></span>'}
          ${next ? `<a class="btn btn--ghost" href="#ruta/${next.id}">Siguiente →</a>` : ''}
        </div>
      </div>`;
    $('#step-bar').innerHTML = `
      ${prev ? `<a class="sb-btn" href="#ruta/${prev.id}" aria-label="Paso anterior"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></a>` : '<span class="sb-btn is-off"></span>'}
      <button type="button" class="sb-main ${isDone ? 'is-done' : ''}" id="mark-done-bar">${isDone ? '✓ Hecho' : 'Marcar hecho'}<small>Paso ${i + 1} de ${STEPS.length}</small></button>
      ${next ? `<a class="sb-btn" href="#ruta/${next.id}" aria-label="Paso siguiente"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></a>` : '<span class="sb-btn is-off"></span>'}`;
    $('#mark-done-bar').addEventListener('click', () => $('#mark-done').click());
    $('#mark-done').addEventListener('click', () => {
      if (done.has(s.id)) { done.delete(s.id); save(); renderStep(s.id); toast('Paso desmarcado'); return; }
      done.add(s.id); save();
      if (done.size === STEPS.length) toast('¡Completaste toda la ruta! 🎉'); else toast('¡Bien hecho! ✓');
      location.hash = next ? '#ruta/' + next.id : '#ruta/' + s.id;
      if (!next) renderStep(s.id);
    });
    renderStepper();
    { const cur = $('#stepper-list .is-current'), box = $('.stepper'); if (cur && box && box.scrollHeight > box.clientHeight) box.scrollTop = cur.offsetTop - box.clientHeight / 2 + cur.offsetHeight; }
  }
  const save = () => { store.set('done', [...done]); renderProgress(); renderStepper(); };

  $('#reset-progress').addEventListener('click', () => {
    if (!confirm('¿Seguro que quieres reiniciar tu progreso? Se borrarán todos los pasos marcados.')) return;
    done = new Set(); save(); location.hash = '#ruta/' + STEPS[0].id; toast('Progreso reiniciado');
  });

  /* ---------- Materiales ---------- */
  let matCat = 'Todos';
  function renderMaterials() {
    const cats = ['Todos', ...new Set(window.MATERIALS.map(m => m.cat))];
    $('#mat-chips').innerHTML = cats.map(c => `<button type="button" role="tab" class="chip" aria-selected="${c === matCat}" data-cat="${c}">${c}</button>`).join('');
    const q = $('#mat-search').value.trim().toLowerCase();
    const list = window.MATERIALS.filter(m => (matCat === 'Todos' || m.cat === matCat) && (!q || (m.title + m.desc + m.cat).toLowerCase().includes(q)));
    $('#mat-list').innerHTML = list.length ? list.map(m => `
      <a class="card" href="${m.url}" target="_blank" rel="noopener">
        <div class="card__tags"><span class="tag tag--${m.cat.toLowerCase()}">${m.cat}</span><span class="tag tag--soft">${m.type}</span></div>
        <h3>${m.title}</h3><p>${m.desc}</p><span class="card__go">Abrir ↗</span>
      </a>`).join('') : '<p class="empty">No encontramos materiales con esa búsqueda.</p>';
  }
  $('#mat-chips').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { matCat = b.dataset.cat; renderMaterials(); } });
  $('#mat-search').addEventListener('input', renderMaterials);

  $('#cheats').innerHTML = window.CHEATS.map(c => `<div class="cheat"><div><strong>${c.t}</strong><code>${c.c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></div><button type="button" class="copy" data-copy>Copiar</button></div>`).join('');
  $('#glossary').innerHTML = window.GLOSSARY.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
  $('#faq').innerHTML = window.FAQ.map(f => `<details class="faq__item"><summary>${f.q}</summary><div>${f.a}</div></details>`).join('');

  /* ---------- Recordatorios ---------- */
  let reminders = store.get('reminders', []);
  const fmt = r => new Date(`${r.date}T${r.time || '09:00'}`).toLocaleString('es-US', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const suggestions = ['Terminar el módulo “Tus cuentas”', 'Instalar Claude Code', 'Hacer mi primer deploy en Render', 'Traer mi enlace de Render a clase'];
  function renderReminders() {
    reminders.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    store.set('reminders', reminders);
    const now = new Date();
    $('#reminders').innerHTML = reminders.length ? reminders.map(r => {
      const due = new Date(`${r.date}T${r.time || '09:00'}`);
      const late = !r.done && due < now;
      return `<li class="reminder ${r.done ? 'is-done' : ''} ${late ? 'is-late' : ''}" data-id="${r.id}">
        <button type="button" class="reminder__check" data-act="toggle" aria-label="${r.done ? 'Marcar pendiente' : 'Marcar hecho'}">${r.done ? '✓' : ''}</button>
        <div class="reminder__txt"><strong></strong><span>${fmt(r)}${late ? ' · <b>vencido</b>' : ''}</span></div>
        <button type="button" class="icon-btn" data-act="ics" title="Agregar al calendario" aria-label="Agregar al calendario">📅</button>
        <button type="button" class="icon-btn" data-act="del" title="Eliminar" aria-label="Eliminar">✕</button>
      </li>`;
    }).join('') : `<li class="empty">Aún no tienes recordatorios. Ideas rápidas:
        <div class="suggest">${suggestions.map(s => `<button type="button" class="chip" data-suggest="${s}">+ ${s}</button>`).join('')}</div></li>`;
    $$('#reminders .reminder').forEach(li => { li.querySelector('strong').textContent = reminders.find(r => r.id === li.dataset.id).title; });
  }
  const today = new Date(); today.setDate(today.getDate() + 1);
  $('#rem-date').value = today.toISOString().slice(0, 10);
  $('#reminder-form').addEventListener('submit', e => {
    e.preventDefault();
    reminders.push({ id: crypto.randomUUID?.() || String(Date.now()), title: $('#rem-title').value.trim(), date: $('#rem-date').value, time: $('#rem-time').value, done: false });
    $('#rem-title').value = ''; renderReminders(); toast('Recordatorio agregado');
  });
  $('#reminders').addEventListener('click', e => {
    const sug = e.target.closest('[data-suggest]');
    if (sug) { $('#rem-title').value = sug.dataset.suggest; $('#rem-title').focus(); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const r = reminders.find(x => x.id === b.closest('.reminder').dataset.id);
    if (b.dataset.act === 'toggle') r.done = !r.done;
    if (b.dataset.act === 'del') reminders = reminders.filter(x => x !== r);
    if (b.dataset.act === 'ics') return downloadICS(r);
    renderReminders();
  });
  function downloadICS(r) {
    const d = new Date(`${r.date}T${r.time || '09:00'}`);
    const f = x => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const end = new Date(d.getTime() + 30 * 60000);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IDPL//Ruta Claude//ES', 'BEGIN:VEVENT', `UID:${r.id}@ruta-idpl`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(d)}`, `DTEND:${f(end)}`,
      `SUMMARY:${r.title.replace(/[,;\\]/g, m => '\\' + m)}`, 'DESCRIPTION:Recordatorio de la clase · Instituto del Progreso Latino', 'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:Recordatorio', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'recordatorio-idpl.ics'; a.click();
    toast('Abre el archivo para agregarlo a tu calendario');
  }
  // Notificaciones mientras la app está abierta
  $('#notif-btn').addEventListener('click', async () => {
    if (!('Notification' in window)) return toast('Tu navegador no soporta notificaciones. Usa 📅 para tu calendario.');
    const p = await Notification.requestPermission();
    toast(p === 'granted' ? 'Notificaciones activadas' : 'Notificaciones no permitidas');
  });
  setInterval(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const now = Date.now();
    reminders.forEach(r => {
      const t = new Date(`${r.date}T${r.time || '09:00'}`).getTime();
      if (!r.done && !r.notified && t <= now && now - t < 3600e3) { new Notification('Ruta Claude · IDPL', { body: r.title, icon: '/img/icon.svg' }); r.notified = true; store.set('reminders', reminders); }
    });
  }, 30000);

  /* ---------- Router ---------- */
  function route() {
    const [view, sub] = (location.hash.slice(1) || 'inicio').split('/');
    const v = ['inicio', 'instituto', 'ruta', 'celular', 'materiales', 'recordatorios', 'ayuda'].includes(view) ? view : 'inicio';
    $$('.view').forEach(s => s.hidden = s.dataset.view !== v);
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === v));
    $$('[data-nav]').forEach(a => a.dataset.nav === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.body.dataset.view = v;
    if (v === 'ruta') renderStep(sub || current);
    updateQR(v);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- QR: abre esta misma página en el celular ---------- */
  const VIEW_NAMES = { inicio: 'Inicio', ruta: 'Paso a paso', celular: 'Claude Code en tu celular', materiales: 'Materiales', recordatorios: 'Recordatorios', ayuda: 'Ayuda', instituto: 'El Instituto' };
  const qrSvg = text => {
    if (typeof qrcode !== 'function') return '';
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    return q.createSvgTag({ scalable: true, margin: 1 });
  };
  const pageURL = () => location.origin + '/' + (location.hash || '#inicio');
  function updateQR(v) {
    const hereQRs = $$('[data-qr="here"]');
    if (hereQRs.length) {
      const url = v === 'ruta' ? location.origin + '/#ruta/' + current : pageURL();
      const svg = qrSvg(url);
      hereQRs.forEach(el => { el.innerHTML = svg; });
      const st = v === 'ruta' ? STEPS.find(x => x.id === current) : null;
      $('#qr-dock-label').textContent = st ? 'Paso: ' + st.title : VIEW_NAMES[v] || 'Esta página';
    }
    const routeQR = $('[data-qr="ruta"]');
    if (routeQR && !routeQR.dataset.done) { routeQR.innerHTML = qrSvg(location.origin + '/#ruta'); routeQR.dataset.done = '1'; }
  }
  const dock = $('#qr-dock');
  const setDock = open => { dock.classList.toggle('is-min', !open); $('#qr-toggle').setAttribute('aria-expanded', String(open)); store.set('qrOpen', open); };
  $('#qr-toggle').addEventListener('click', () => setDock(dock.classList.contains('is-min')));
  setDock(store.get('qrOpen', true));

  /* ---------- Deslizar entre pasos en el celular ---------- */
  let tx = null, ty = null;
  $('#step').addEventListener('touchstart', e => {
    if (e.target.closest('pre, .shots__row, .chips, input, textarea')) { tx = null; return; }
    tx = e.touches[0].clientX; ty = e.touches[0].clientY;
  }, { passive: true });
  $('#step').addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    tx = null;
    if (Math.abs(dx) < 80 || Math.abs(dy) > 60) return;
    const i = STEPS.findIndex(s => s.id === current);
    const target = STEPS[i + (dx < 0 ? 1 : -1)];
    if (target) location.hash = '#ruta/' + target.id;
  }, { passive: true });

  renderProgress(); renderMaterials(); renderReminders(); route();

  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
})();
