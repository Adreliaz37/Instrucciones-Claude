/* =========================================================
   "Así se ve": capturas ilustradas de cada paso.
   Son dibujos simplificados (no capturas reales) para que el
   estudiante reconozca la pantalla y el botón que debe tocar.
   Para usar una captura real: pon la imagen en /img/capturas/
   y cambia la entrada por { img: '/img/capturas/archivo.png', caption: '…' }.
   ========================================================= */
(() => {
  const b = (txt, kind = '') => `<span class="m-btn ${kind}">${txt}</span>`;
  const f = (label, value, hl = false) => `<div class="m-field ${hl ? 'm-hl' : ''}"><small>${label}</small><span>${value}</span></div>`;
  const browser = (url, body) => `<div class="mock mock--browser"><div class="mock__bar"><i></i><i></i><i></i><span class="mock__url">${url}</span></div><div class="mock__body">${body}</div></div>`;
  const term = lines => `<div class="mock mock--term"><div class="mock__bar"><i></i><i></i><i></i><span class="mock__url">Terminal</span></div><pre class="mock__term">${lines}</pre></div>`;
  const phone = body => `<div class="mock mock--phone"><div class="mock__notch"></div><div class="mock__body">${body}</div></div>`;
  const hl = t => `<b class="m-hlt">${t}</b>`;
  const dim = t => `<span class="m-dim">${t}</span>`;

  const M = {
    'github-signup': browser('github.com/signup', `
      <p class="m-h">Crea tu cuenta</p>
      ${f('Email', 'maria.lopez@gmail.com')}${f('Password', '••••••••••••')}${f('Username', 'maria-lopez-dev', true)}
      ${b('Continue ›', 'm-green m-hl')}`),
    'claude-plans': browser('claude.ai › Settings › Billing', `
      <p class="m-h">Elige tu plan</p>
      <div class="m-cols"><div class="m-card">Free<br>${dim('Básico')}</div><div class="m-card m-hl">Pro<br>${dim('Incluye Claude Code')}</div><div class="m-card">Max<br>${dim('Más uso')}</div></div>`),
    'console-keys': browser('console.anthropic.com › Settings › API Keys', `
      <div class="m-row"><p class="m-h">API Keys</p>${b('+ Create Key', 'm-dark m-hl')}</div>
      <div class="m-table"><div>${dim('Nombre')}<span>${dim('Clave')}</span></div><div>clase-idpl<span><code>sk-ant-api03-••••</code></span></div></div>
      <p class="m-note">⚠ Cópiala en ese momento: solo se muestra una vez.</p>`),
    'render-register': browser('dashboard.render.com/register', `
      <p class="m-h">Crea tu cuenta en Render</p>
      ${b('Continuar con GitHub', 'm-dark m-hl m-wide')}${b('Continuar con Google', 'm-wide')}${b('Continuar con email', 'm-wide')}`),
    'terminal-open-mac': term(`${dim('Spotlight:')}  ⌘ + Espacio → ${hl('Terminal')}\n\n<span class="m-prompt">maria@MacBook ~ %</span> pwd\n/Users/maria`),
    'terminal-open-win': term(`${dim('Inicio:')} escribe ${hl('PowerShell')}\n\n<span class="m-prompt">PS C:\\Users\\maria&gt;</span> pwd\nC:\\Users\\maria`),
    'versions': term(`<span class="m-prompt">$</span> git --version\ngit version 2.47.0\n<span class="m-prompt">$</span> node --version\nv22.11.0\n<span class="m-prompt">$</span> gh --version\ngh version 2.62.0\n\n${hl('✓ Tres números de versión = todo instalado')}`),
    'claude-version': term(`<span class="m-prompt">$</span> claude --version\n2.x.x (Claude Code)\n\n${hl('✓ Claude Code está instalado')}`),
    'claude-login': term(`<span class="m-accent">✻ Welcome to Claude Code</span>\n\nSelect login method:\n ${hl('❯ 1. Claude account with subscription')}\n   2. Anthropic Console account\n\n${dim('Se abrirá tu navegador para iniciar sesión…')}`),
    'gh-auth': term(`<span class="m-prompt">$</span> gh auth login\n? Where do you use GitHub? ${hl('GitHub.com')}\n? Preferred protocol? ${hl('HTTPS')}\n? Authenticate Git with your credentials? ${hl('Yes')}\n? How to authenticate? ${hl('Login with a web browser')}\n\n! First copy your one-time code: <span class="m-accent">A1B2-C3D4</span>\n✓ Logged in as maria-lopez-dev`),
    'github-new': browser('github.com/new', `
      <p class="m-h">Create a new repository</p>
      ${f('Repository name *', 'mi-primera-app', true)}
      <div class="m-radio"><span class="on"></span>Public <span></span>Private</div>
      <div class="m-check on">Add a README file</div>
      ${b('Create repository', 'm-green m-hl')}`),
    'github-code': browser('github.com/maria-lopez-dev/mi-primera-app', `
      <div class="m-row"><p class="m-h">mi-primera-app</p>${b('&lt;&gt; Code ▾', 'm-green m-hl')}</div>
      <div class="m-pop"><small>HTTPS</small><code>https://github.com/maria-lopez-dev/mi-primera-app.git</code> <span class="m-copy">⧉</span></div>
      <div class="m-file">📄 README.md</div>`),
    'claude-session': term(`<span class="m-prompt">~/proyectos/mi-primera-app $</span> claude\n\n<span class="m-accent">✻ Claude Code</span>  ${dim('/help para ayuda')}\n\n<span class="m-you">&gt; Quiero una página para mi negocio de tamales…</span>\n\n● Este es mi plan:\n  1. Crear index.html con el menú\n  2. Agregar estilos para celular\n\n${hl('Do you want to create index.html?  ❯ Yes')}`),
    'git-push': term(`<span class="m-prompt">$</span> git add .\n<span class="m-prompt">$</span> git commit -m "Primera versión de mi app"\n[main 3f2a1c9] Primera versión de mi app\n 3 files changed, 120 insertions(+)\n<span class="m-prompt">$</span> git push\nTo github.com:maria-lopez-dev/mi-primera-app.git\n   a1b2c3d..3f2a1c9  ${hl('main -> main')}`),
    'render-new': browser('dashboard.render.com', `
      <div class="m-row"><p class="m-h">Overview</p>${b('+ New ▾', 'm-dark m-hl')}</div>
      <div class="m-menu"><div class="m-hl">Static Site</div><div class="m-hl2">Web Service</div><div>Blueprint</div><div>Postgres</div></div>`),
    'render-config': browser('dashboard.render.com › New Web Service', `
      ${f('Name', 'mi-primera-app')}${f('Branch', 'main')}${f('Build Command', 'npm install', true)}${f('Start Command', 'npm start', true)}
      <div class="m-row">${f('Instance Type', 'Free')}${b('Deploy', 'm-dark m-hl')}</div>`),
    'render-env': browser('dashboard.render.com › mi-primera-app › Environment', `
      <p class="m-h">Environment Variables</p>
      <div class="m-row">${f('Key', 'ANTHROPIC_API_KEY', true)}${f('Value', '••••••••••••')}</div>
      ${b('+ Add Environment Variable')} ${b('Save, rebuild, and deploy', 'm-dark m-hl')}`),
    'render-live': browser('dashboard.render.com › mi-primera-app › Events', `
      <div class="m-row"><p class="m-h">mi-primera-app</p><span class="m-live">● Live</span></div>
      <code class="m-link m-hl">https://mi-primera-app.onrender.com</code>
      <div class="m-event">✓ Deploy live for 3f2a1c9: Primera versión de mi app</div>
      <div class="m-event">${dim('… Build successful · Uploading build')}</div>`),
    'claude-web': phone(`
      <p class="m-h">Code</p><div class="m-space"></div>
      <div class="m-field m-hl"><small>Repositorio</small><span>📦 mi-primera-app · main</span></div>
      <div class="m-field"><small>Tarea</small><span>${dim('Describe tu tarea…')}</span></div>
      ${b('Enviar', 'm-accentb m-wide')}`)
  };

  window.SHOTS = {
    'github-cuenta': [{ m: 'github-signup', caption: 'Escribe tu correo, contraseña y un usuario profesional.' }],
    'claude-acceso': [{ m: 'claude-plans', caption: 'Camino A: elige Pro en claude.ai.' }, { m: 'console-keys', caption: 'Camino B: crea tu clave en la Consola.' }],
    'render-cuenta': [{ m: 'render-register', caption: 'Toca “Continuar con GitHub”.' }],
    'terminal': [{ m: 'terminal-open-mac', os: 'mac', caption: 'Así se ve la Terminal en Mac.' }, { m: 'terminal-open-win', os: 'win', caption: 'Así se ve PowerShell en Windows.' }],
    'herramientas': [{ m: 'versions', caption: 'Si ves tres versiones, terminaste.' }],
    'instalar-claude': [{ m: 'claude-version', caption: 'Resultado esperado.' }],
    'login-claude': [{ m: 'claude-login', caption: 'Elige la opción 1 si tienes Claude Pro.' }],
    'git-github': [{ m: 'gh-auth', caption: 'Respuestas correctas para gh auth login.' }],
    'crear-repo': [{ m: 'github-new', caption: 'Nombre corto, Public y con README.' }],
    'clonar': [{ m: 'github-code', caption: 'El botón verde “Code” te da el enlace.' }],
    'construir': [{ m: 'claude-session', caption: 'Claude te explica su plan y pide permiso.' }],
    'subir': [{ m: 'git-push', caption: '“main -> main” significa que ya está en GitHub.' }],
    'render-deploy': [{ m: 'render-new', caption: 'Elige el tipo de servicio.' }, { m: 'render-config', caption: 'Llena los comandos y toca Deploy.' }],
    'variables': [{ m: 'render-env', caption: 'Tu clave va aquí, nunca en el código.' }],
    'actualizar': [{ m: 'render-live', caption: '“Live” = tu app ya está publicada.' }],
    'web': [{ m: 'claude-web', caption: 'Elige el repositorio y escribe la tarea.' }]
  };

  window.renderShots = id => {
    const list = window.SHOTS[id];
    if (!list) return '';
    return `<div class="shots"><p class="shots__label">Así se ve <span>· ilustración</span></p><div class="shots__row">${list.map(s =>
      `<figure class="shot" ${s.os ? `data-os="${s.os}"` : ''}>${s.img ? `<img src="${s.img}" alt="${s.caption}" loading="lazy">` : M[s.m]}<figcaption>${s.caption}</figcaption></figure>`
    ).join('')}</div></div>`;
  };
})();
