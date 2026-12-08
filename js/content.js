/* =========================================================
   Contenido de la Ruta Claude · Instituto del Progreso Latino
   Para editar textos, pasos o materiales, cambia este archivo.
   ========================================================= */

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Bloque de comando copiable. os: 'all' | 'mac' | 'win' */
const cmd = (text, os = 'all', label = '') =>
  `<div class="code" data-os="${os}">
     <div class="code__bar"><span>${label || (os === 'mac' ? 'Terminal (Mac)' : os === 'win' ? 'PowerShell (Windows)' : 'Terminal')}</span>
     <button type="button" class="copy" data-copy>Copiar</button></div>
     <pre><code>${esc(text)}</code></pre></div>`;

const tip = (html, kind = 'tip') => `<div class="callout callout--${kind}">${html}</div>`;
const ext = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt} ↗</a>`;

window.MODULES = [
  { id: 'prep',    name: 'Preparación',      icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>', desc: 'Lo que necesitas antes de comenzar.' },
  { id: 'cuentas', name: 'Tus cuentas',      icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/></svg>', desc: 'GitHub, Claude y Render: crea tus accesos.' },
  { id: 'compu',   name: 'Tu computadora',   icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>', desc: 'Instala Git, Node.js y Claude Code.' },
  { id: 'proyecto',name: 'Tu proyecto',      icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/></svg>', desc: 'Crea el repositorio y construye con Claude.' },
  { id: 'deploy',  name: 'Publicar',         icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2M9 15l-3-3c2-6 7-9 15-9 0 8-3 13-9 15z"/><circle cx="15" cy="9" r="1.5"/></svg>', desc: 'Despliega en Render y comparte tu enlace.' },
  { id: 'extra',   name: 'Siguiente nivel',  icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>', desc: 'Claude Code en la web y buenas prácticas.' }
];

window.STEPS = [
  /* ---------------- PREPARACIÓN ---------------- */
  {
    id: 'antes', module: 'prep', time: '5 min',
    title: 'Antes de empezar',
    summary: 'Revisa que tienes todo lo necesario.',
    body: `
      <p>Este recorrido te lleva desde una computadora vacía hasta una aplicación publicada en internet. No necesitas saber programar: vas a aprender trabajando con Claude.</p>
      <h3>Necesitas</h3>
      <ul class="checklist">
        <li>Una computadora <strong>Mac</strong> o <strong>Windows 10/11</strong> (con permiso para instalar programas).</li>
        <li>Un <strong>correo electrónico</strong> que revises seguido. Usa el mismo para todas las cuentas.</li>
        <li>Acceso a <strong>Claude</strong>: una suscripción (Pro, Max o la del instituto) <em>o</em> una tarjeta para comprar créditos de API. Lo vemos en el paso 3.</li>
        <li>Unas <strong>2–3 horas</strong>. Puedes hacerlo en varias sesiones: tu progreso se guarda.</li>
      </ul>
      ${tip('<strong>Elige tu sistema arriba.</strong> Toca <b>Mac</b> o <b>Windows</b> en la barra superior y los comandos de esta guía se ajustan a tu computadora.', 'info')}
      <h3>Cómo usar esta guía</h3>
      <ol>
        <li>Lee el paso completo antes de hacerlo.</li>
        <li>Toca <b>Copiar</b> en los comandos en lugar de escribirlos a mano.</li>
        <li>Al terminar, toca <b>Marcar como hecho</b> y pasa al siguiente.</li>
      </ol>`
  },

  /* ---------------- CUENTAS ---------------- */
  {
    id: 'github-cuenta', module: 'cuentas', time: '5 min',
    title: 'Crea tu cuenta de GitHub',
    summary: 'Donde vive tu código en la nube.',
    body: `
      <p><strong>GitHub</strong> es como un Google Drive para código: guarda tus proyectos, cada versión y cada cambio. Render toma tu código directamente de ahí.</p>
      <ol>
        <li>Entra a ${ext('https://github.com/signup', 'github.com/signup')}.</li>
        <li>Escribe tu correo, una contraseña segura y un <strong>nombre de usuario</strong>. Elige uno profesional (ej. <code>maria-lopez-dev</code>): aparecerá en tus enlaces.</li>
        <li>Confirma tu correo con el código que te envían.</li>
        <li>Elige el plan <strong>Free</strong>. Es suficiente para toda la clase.</li>
        <li>Recomendado: activa la verificación en dos pasos en <em>Settings → Password and authentication</em>.</li>
      </ol>
      ${tip('<strong>Anota tu usuario de GitHub.</strong> Lo vas a necesitar varias veces en esta guía.')}`
  },
  {
    id: 'claude-acceso', module: 'cuentas', time: '10 min',
    title: 'Consigue tu acceso a Claude (cuenta o API key)',
    summary: 'Suscripción de Claude o clave de API.',
    body: `
      <p>Claude Code necesita saber quién eres y cómo se paga su uso. Hay <strong>dos caminos</strong>; elige uno.</p>
      <div class="options">
        <div class="option option--rec">
          <span class="badge">Recomendado para empezar</span>
          <h3>A. Cuenta de Claude con suscripción</h3>
          <p>Pagas una cuota mensual fija (Pro, Max) o usas el acceso de equipo que te asigne el instituto. No hay sorpresas en el costo.</p>
          <ol>
            <li>Entra a ${ext('https://claude.ai', 'claude.ai')} y crea tu cuenta con tu correo.</li>
            <li>Si el instituto te dio acceso de equipo, acepta la invitación que llegó a tu correo.</li>
            <li>Si no, elige un plan en <em>Settings → Billing</em>.</li>
          </ol>
        </div>
        <div class="option">
          <h3>B. API key (pago por uso)</h3>
          <p>Compras créditos y pagas según lo que uses. También la necesitas si tu <strong>app</strong> va a usar a Claude por dentro (un chatbot, por ejemplo).</p>
          <ol>
            <li>Entra a ${ext('https://console.anthropic.com', 'console.anthropic.com')} (la Consola de Anthropic) y crea tu cuenta.</li>
            <li>Ve a <em>Settings → Billing</em> y agrega créditos (empieza con poco, ej. $5–$10).</li>
            <li>Ve a <em>Settings → API Keys → Create Key</em>. Ponle un nombre como <code>clase-idpl</code>.</li>
            <li><strong>Copia la clave en ese momento</strong> (empieza con <code>sk-ant-</code>). Solo se muestra una vez. Guárdala en tu administrador de contraseñas.</li>
          </ol>
        </div>
      </div>
      ${tip('<strong>Tu API key es como la llave de tu casa.</strong> Nunca la pegues en tu código, en un chat, en WhatsApp ni en GitHub. Si crees que alguien la vio, bórrala en la Consola y crea otra. Más adelante te enseñamos dónde va (en Render, como variable de entorno).', 'warn')}`
  },
  {
    id: 'render-cuenta', module: 'cuentas', time: '3 min',
    title: 'Crea tu cuenta de Render',
    summary: 'El servicio que publica tu app.',
    body: `
      <p><strong>Render</strong> toma el código que está en GitHub y lo convierte en una página web con un enlace real (como <code>mi-app.onrender.com</code>).</p>
      <ol>
        <li>Entra a ${ext('https://dashboard.render.com/register', 'dashboard.render.com/register')}.</li>
        <li>Toca <strong>GitHub</strong> para registrarte con tu cuenta de GitHub. Así quedan conectadas desde el inicio.</li>
        <li>Autoriza a Render cuando GitHub lo pida.</li>
        <li>Completa tu perfil. El plan <strong>Hobby (gratis)</strong> es suficiente para la clase.</li>
      </ol>
      ${tip('En el plan gratis, si nadie visita tu app por un rato, Render la “duerme”. La próxima visita tarda alrededor de un minuto en despertarla. Es normal.', 'info')}`
  },

  /* ---------------- COMPUTADORA ---------------- */
  {
    id: 'terminal', module: 'compu', time: '5 min',
    title: 'Abre la terminal',
    summary: 'La ventana donde escribes comandos.',
    body: `
      <p>La <strong>terminal</strong> es una ventana donde le das instrucciones a tu computadora escribiendo. Parece intimidante, pero solo vas a copiar y pegar.</p>
      <div data-os="mac">
        <h3>En Mac</h3>
        <ol>
          <li>Presiona <kbd>⌘ Cmd</kbd> + <kbd>Espacio</kbd>, escribe <strong>Terminal</strong> y presiona <kbd>Enter</kbd>.</li>
          <li>Para pegar: <kbd>⌘ Cmd</kbd> + <kbd>V</kbd>. Para ejecutar: <kbd>Enter</kbd>.</li>
        </ol>
      </div>
      <div data-os="win">
        <h3>En Windows</h3>
        <ol>
          <li>Toca el botón de Inicio, escribe <strong>PowerShell</strong> y ábrelo.</li>
          <li>Para pegar: clic derecho o <kbd>Ctrl</kbd> + <kbd>V</kbd>. Para ejecutar: <kbd>Enter</kbd>.</li>
        </ol>
      </div>
      <p>Prueba tu primer comando. Te dice en qué carpeta estás:</p>
      ${cmd('pwd')}
      ${tip('<strong>Regla de oro:</strong> después de instalar un programa, <b>cierra la terminal y ábrela otra vez</b> para que lo reconozca.')}`
  },
  {
    id: 'herramientas', module: 'compu', time: '15 min',
    title: 'Instala Git, Node.js y GitHub CLI',
    summary: 'Las herramientas base de todo proyecto.',
    body: `
      <p>Vas a instalar tres herramientas:</p>
      <ul>
        <li><strong>Git</strong>: guarda versiones de tu código.</li>
        <li><strong>Node.js</strong>: ejecuta aplicaciones de JavaScript (la mayoría de nuestros proyectos).</li>
        <li><strong>GitHub CLI (<code>gh</code>)</strong>: conecta tu computadora con GitHub sin complicaciones.</li>
      </ul>
      <div data-os="mac">
        <h3>1. Instala Homebrew (el “App Store” de la terminal)</h3>
        ${cmd('/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', 'mac')}
        <p>Te pedirá la contraseña de tu Mac (no se ven las letras al escribir, es normal). Al final, <strong>copia y ejecuta los comandos de “Next steps”</strong> que aparecen en pantalla.</p>
        <h3>2. Instala las tres herramientas</h3>
        ${cmd('brew install git node gh', 'mac')}
      </div>
      <div data-os="win">
        <h3>Instala las tres herramientas con winget</h3>
        <p>Ejecuta estos comandos uno por uno en PowerShell. Acepta si Windows pide permiso.</p>
        ${cmd('winget install --id Git.Git -e', 'win')}
        ${cmd('winget install --id OpenJS.NodeJS.LTS -e', 'win')}
        ${cmd('winget install --id GitHub.cli -e', 'win')}
        ${tip('Si <code>winget</code> no existe, descarga los instaladores: ' + ext('https://git-scm.com/download/win', 'Git') + ', ' + ext('https://nodejs.org/es', 'Node.js LTS') + ' y ' + ext('https://cli.github.com', 'GitHub CLI') + '. Acepta las opciones por defecto.', 'info')}
      </div>
      <h3>Comprueba que todo quedó</h3>
      <p>Cierra y vuelve a abrir la terminal. Luego:</p>
      ${cmd('git --version\nnode --version\ngh --version')}
      <p>Si ves tres números de versión, ¡listo! ✅</p>`
  },
  {
    id: 'instalar-claude', module: 'compu', time: '5 min',
    title: 'Instala Claude Code',
    summary: 'Tu compañero de programación en la terminal.',
    body: `
      <p><strong>Claude Code</strong> es un asistente que vive en tu terminal. Lee tus archivos, escribe código, ejecuta comandos y te explica lo que hace, todo en español si se lo pides.</p>
      <div data-os="mac">${cmd('curl -fsSL https://claude.ai/install.sh | bash', 'mac')}</div>
      <div data-os="win">${cmd('irm https://claude.ai/install.ps1 | iex', 'win')}
        ${tip('En Windows, Claude Code necesita <strong>Git for Windows</strong> (lo instalaste en el paso anterior).', 'info')}</div>
      <p>Cierra y abre la terminal. Verifica:</p>
      ${cmd('claude --version')}
      <details class="more"><summary>¿Prefieres instalarlo con npm?</summary>
        <p>Si ya tienes Node.js, también funciona:</p>${cmd('npm install -g @anthropic-ai/claude-code')}
        <p>Si algo falla, el comando <code>claude doctor</code> revisa tu instalación.</p>
      </details>`
  },
  {
    id: 'login-claude', module: 'compu', time: '3 min',
    title: 'Inicia sesión en Claude Code',
    summary: 'Conecta Claude Code con tu cuenta.',
    body: `
      <p>Ejecuta Claude por primera vez:</p>
      ${cmd('claude')}
      <ol>
        <li>Elige el tema de colores que prefieras.</li>
        <li>Elige cómo iniciar sesión:
          <ul>
            <li><strong>Cuenta de Claude</strong> si escogiste el camino A (suscripción o equipo).</li>
            <li><strong>Anthropic Console</strong> si escogiste el camino B (API key con créditos).</li>
          </ul></li>
        <li>Se abre tu navegador. Inicia sesión y autoriza. Regresa a la terminal.</li>
        <li>Para salir de Claude Code escribe <code>/exit</code> o presiona <kbd>Ctrl</kbd> + <kbd>C</kbd> dos veces.</li>
      </ol>
      ${tip('<strong>Pídele que te hable en español.</strong> Escribe: <em>“Responde siempre en español y explícame cada paso como si fuera principiante.”</em>')}
      ${tip('Para cambiar de cuenta más adelante usa <code>/login</code> o <code>/logout</code> dentro de Claude Code.', 'info')}`
  },
  {
    id: 'git-github', module: 'compu', time: '5 min',
    title: 'Conecta Git con tu cuenta de GitHub',
    summary: 'Tu nombre en cada cambio y permiso para subir.',
    body: `
      <h3>1. Dile a Git quién eres</h3>
      <p>Usa tu nombre y <strong>el mismo correo de GitHub</strong>:</p>
      ${cmd('git config --global user.name "Tu Nombre"\ngit config --global user.email "tucorreo@ejemplo.com"\ngit config --global init.defaultBranch main')}
      <h3>2. Inicia sesión en GitHub desde la terminal</h3>
      ${cmd('gh auth login')}
      <p>Responde así (usa las flechas y <kbd>Enter</kbd>):</p>
      <ul>
        <li><em>Where do you use GitHub?</em> → <strong>GitHub.com</strong></li>
        <li><em>Preferred protocol</em> → <strong>HTTPS</strong></li>
        <li><em>Authenticate Git with your GitHub credentials?</em> → <strong>Yes</strong></li>
        <li><em>How would you like to authenticate?</em> → <strong>Login with a web browser</strong></li>
      </ul>
      <p>Copia el código de 8 letras que aparece, presiona <kbd>Enter</kbd> y pégalo en la página que se abre.</p>
      <p>Comprueba:</p>
      ${cmd('gh auth status')}
      ${tip('Si ves <em>“Logged in to github.com account …”</em>, tu computadora ya puede subir código a GitHub. ✅')}`
  },

  /* ---------------- PROYECTO ---------------- */
  {
    id: 'crear-repo', module: 'proyecto', time: '5 min',
    title: 'Crea tu repositorio en GitHub',
    summary: 'La carpeta en la nube para tu app.',
    body: `
      <p>Un <strong>repositorio</strong> (o “repo”) es la carpeta de tu proyecto en GitHub. Una app = un repositorio.</p>
      <h3>Opción 1 · Desde la página de GitHub</h3>
      <ol>
        <li>En ${ext('https://github.com/new', 'github.com/new')} escribe un nombre corto, sin espacios: <code>mi-primera-app</code>.</li>
        <li>Agrega una descripción (opcional).</li>
        <li>Elige <strong>Public</strong> (o Private si tu instructor lo indica).</li>
        <li>Marca <strong>Add a README file</strong>.</li>
        <li>Toca <strong>Create repository</strong>.</li>
      </ol>
      <h3>Opción 2 · Desde la terminal (más rápido)</h3>
      ${cmd('gh repo create mi-primera-app --public --add-readme')}
      ${tip('Si el instructor comparte un <strong>repositorio de plantilla</strong>, entra a él y toca <b>Use this template → Create a new repository</b>. Así empiezas con la estructura de la clase.', 'info')}`
  },
  {
    id: 'clonar', module: 'proyecto', time: '5 min',
    title: 'Trae el repositorio a tu computadora (clonar)',
    summary: 'Descarga tu repo para trabajar en él.',
    body: `
      <p><strong>Clonar</strong> es descargar el repositorio a tu computadora, conectado con GitHub para que puedas subir cambios después.</p>
      <h3>1. Crea una carpeta para todos tus proyectos</h3>
      <div data-os="mac">${cmd('mkdir -p ~/proyectos && cd ~/proyectos', 'mac')}</div>
      <div data-os="win">${cmd('mkdir $HOME\\proyectos -Force; cd $HOME\\proyectos', 'win')}</div>
      <h3>2. Clona tu repositorio</h3>
      <p>Cambia <code>TU-USUARIO</code> por tu usuario de GitHub:</p>
      ${cmd('git clone https://github.com/TU-USUARIO/mi-primera-app.git\ncd mi-primera-app')}
      <details class="more"><summary>¿Dónde encuentro el enlace para clonar?</summary>
        <p>En la página de tu repositorio, toca el botón verde <strong>&lt;&gt; Code</strong>, pestaña <strong>HTTPS</strong>, y copia el enlace que termina en <code>.git</code>.</p>
        <p>O con GitHub CLI: <code>gh repo clone TU-USUARIO/mi-primera-app</code></p>
      </details>
      ${tip('<strong>Siempre trabaja dentro de la carpeta del proyecto.</strong> Si cierras la terminal, regresa con <code>cd ~/proyectos/mi-primera-app</code>.')}`
  },
  {
    id: 'construir', module: 'proyecto', time: '30–60 min',
    title: 'Construye tu app con Claude Code',
    summary: 'Describe lo que quieres y construyan juntos.',
    body: `
      <p>Desde la carpeta de tu proyecto, abre Claude Code:</p>
      ${cmd('claude')}
      <h3>1. Crea la memoria del proyecto</h3>
      <p>Escribe <code>/init</code>. Claude crea un archivo <code>CLAUDE.md</code> con las reglas del proyecto. Puedes editarlo y agregar cosas como <em>“Responde siempre en español”</em>.</p>
      <h3>2. Pide tu app con un buen prompt</h3>
      <p>Mientras más claro, mejor resultado. Usa esta plantilla:</p>
      ${cmd(`Quiero construir una aplicación web llamada [NOMBRE].
Es para [QUIÉN LA VA A USAR] y sirve para [QUÉ PROBLEMA RESUELVE].

Funciones principales:
1. [función 1]
2. [función 2]
3. [función 3]

Requisitos:
- Que se vea profesional y funcione bien en celular.
- En español.
- Que se pueda publicar en Render (dime si es Static Site o Web Service
  y cuáles son el Build Command y el Start Command).
- Si usa una API key, léela de una variable de entorno, nunca en el código.

Antes de escribir código, explícame tu plan en pasos cortos.`, 'all', 'Prompt para Claude')}
      <h3>3. Trabaja en conversación</h3>
      <ul>
        <li>Claude te pedirá permiso antes de crear archivos o ejecutar comandos. <strong>Lee lo que va a hacer</strong> y acepta si estás de acuerdo.</li>
        <li>Para probar en tu computadora, pídele: <em>“¿Cómo la veo en mi navegador?”</em> Normalmente es abrir <code>http://localhost:3000</code> o similar.</li>
        <li>Si algo no te gusta, dilo con detalle: <em>“El botón azul es muy pequeño en el celular, hazlo más grande.”</em></li>
        <li>Si aparece un error, cópialo completo y pégaselo a Claude.</li>
      </ul>
      ${tip('<strong>Comandos útiles dentro de Claude Code:</strong> <code>/help</code> (ayuda), <code>/clear</code> (empezar conversación nueva), <code>Esc</code> (detener lo que está haciendo), <code>/exit</code> (salir).', 'info')}`
  },
  {
    id: 'subir', module: 'proyecto', time: '5 min',
    title: 'Guarda y sube tu código a GitHub',
    summary: 'add → commit → push.',
    body: `
      <p>Guardar en GitHub tiene tres pasos. Piensa en una caja de mudanza:</p>
      <ol class="metaphor">
        <li><strong><code>git add</code></strong> — metes las cosas en la caja.</li>
        <li><strong><code>git commit</code></strong> — cierras la caja y le pones una etiqueta.</li>
        <li><strong><code>git push</code></strong> — envías la caja a GitHub.</li>
      </ol>
      ${cmd('git add .\ngit commit -m "Primera versión de mi app"\ngit push')}
      <p>Recarga la página de tu repositorio en GitHub: ¡ahí está tu código! 🎉</p>
      <h3>O pídeselo a Claude</h3>
      <p>Dentro de Claude Code puedes escribir:</p>
      ${cmd('Haz commit de todos los cambios con un mensaje claro en español y súbelos a GitHub.', 'all', 'Prompt para Claude')}
      ${tip('<strong>Antes de subir, revisa que no haya secretos.</strong> El archivo <code>.env</code> (donde van las claves) debe estar en <code>.gitignore</code>. Pregúntale a Claude: <em>“¿Hay alguna clave o contraseña en los archivos que voy a subir?”</em>', 'warn')}`
  },

  /* ---------------- DEPLOY ---------------- */
  {
    id: 'render-deploy', module: 'deploy', time: '10 min',
    title: 'Despliega tu app en Render',
    summary: 'Conecta tu repo y publica.',
    body: `
      <ol>
        <li>Entra a ${ext('https://dashboard.render.com', 'dashboard.render.com')}.</li>
        <li>Toca <strong>+ New</strong> y elige el tipo de servicio:</li>
      </ol>
      <div class="options">
        <div class="option">
          <h3>Static Site</h3>
          <p>Para páginas que no necesitan servidor: HTML/CSS/JS, React, Vite. <strong>Gratis y no se duerme.</strong></p>
          <ul>
            <li><b>Build Command:</b> <code>npm install && npm run build</code> (o vacío si es HTML puro)</li>
            <li><b>Publish Directory:</b> <code>dist</code>, <code>build</code> o <code>.</code></li>
          </ul>
        </div>
        <div class="option">
          <h3>Web Service</h3>
          <p>Para apps con servidor: Node/Express, Python/Flask, apps que usan la API de Claude.</p>
          <ul>
            <li><b>Build Command:</b> <code>npm install</code></li>
            <li><b>Start Command:</b> <code>npm start</code></li>
            <li><b>Instance Type:</b> Free</li>
          </ul>
        </div>
      </div>
      <ol start="3">
        <li>Elige tu repositorio de la lista. Si no aparece, toca <strong>Configure account</strong> y dale acceso a Render en GitHub.</li>
        <li>Escribe un <strong>Name</strong> (será parte del enlace), deja <strong>Branch: main</strong>.</li>
        <li>Llena los comandos según el tipo (arriba). Si no sabes cuáles, pregúntale a Claude: <em>“¿Qué Build Command y Start Command pongo en Render?”</em></li>
        <li>Toca <strong>Deploy</strong>. Verás los <em>logs</em> mientras se construye.</li>
        <li>Cuando diga <strong>Live</strong> ✅, toca el enlace <code>https://tu-app.onrender.com</code>. ¡Tu app está en internet!</li>
      </ol>
      ${tip('<strong>Para Web Services en Node:</strong> tu servidor debe escuchar en el puerto que Render le da: <code>app.listen(process.env.PORT || 3000)</code>. Si no, verás el error “No open ports detected”.', 'info')}
      <details class="more"><summary>Avanzado: deploy con <code>render.yaml</code> (Blueprint)</summary>
        <p>Pídele a Claude que cree un archivo <code>render.yaml</code> en tu repo. Luego en Render: <strong>+ New → Blueprint</strong> y eliges el repo. Render lee la configuración del archivo, sin llenar formularios.</p>
      </details>`
  },
  {
    id: 'variables', module: 'deploy', time: '5 min',
    title: 'Configura tus claves secretas (variables de entorno)',
    summary: 'Dónde va tu API key de forma segura.',
    body: `
      <p>Si tu app usa a Claude por dentro (o cualquier otro servicio), necesita la API key. <strong>Nunca va en el código</strong>: va en Render como <strong>variable de entorno</strong>.</p>
      <h3>En Render</h3>
      <ol>
        <li>Abre tu servicio → menú <strong>Environment</strong>.</li>
        <li>Toca <strong>+ Add Environment Variable</strong>.</li>
        <li><b>Key:</b> <code>ANTHROPIC_API_KEY</code> &nbsp; <b>Value:</b> tu clave <code>sk-ant-…</code></li>
        <li>Toca <strong>Save, rebuild, and deploy</strong>.</li>
      </ol>
      <h3>En tu computadora (para probar)</h3>
      <p>Crea un archivo llamado <code>.env</code> en la carpeta del proyecto:</p>
      ${cmd('ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui', 'all', '.env')}
      <p>Y asegúrate de que <code>.gitignore</code> contenga la línea <code>.env</code> para que <strong>nunca</strong> se suba a GitHub.</p>
      ${tip('<strong>¿Subiste una clave por error?</strong> Bórrala de inmediato en la Consola de Anthropic (Settings → API Keys) y crea una nueva. Borrar el archivo no basta: queda en el historial de GitHub.', 'warn')}`
  },
  {
    id: 'actualizar', module: 'deploy', time: '5 min',
    title: 'Actualiza tu app y revisa los logs',
    summary: 'Cada push publica una nueva versión.',
    body: `
      <p>Render tiene <strong>Auto-Deploy</strong>: cada vez que subes cambios a la rama <code>main</code>, publica la nueva versión sola.</p>
      <h3>El ciclo de trabajo diario</h3>
      <ol class="cycle">
        <li><code>cd ~/proyectos/mi-primera-app</code></li>
        <li><code>git pull</code> — trae lo más reciente</li>
        <li><code>claude</code> — pide los cambios</li>
        <li>Prueba en tu computadora</li>
        <li><code>git add . && git commit -m "..." && git push</code></li>
        <li>Revisa Render → <strong>Events</strong> → espera <em>Live</em></li>
      </ol>
      <h3>Si el deploy falla</h3>
      <ol>
        <li>En Render abre <strong>Logs</strong> y busca las líneas en rojo.</li>
        <li>Copia el error y pégaselo a Claude: <em>“Render falló con este error, ¿cómo lo arreglo?”</em></li>
        <li>Aplica el arreglo, haz push otra vez.</li>
      </ol>
      ${tip('Puedes volver a una versión anterior en Render desde <strong>Events → Rollback</strong> si algo sale mal.', 'info')}`
  },

  /* ---------------- EXTRA ---------------- */
  {
    id: 'web', module: 'extra', time: '5 min',
    title: 'Claude Code en la web (sin instalar nada)',
    summary: 'Trabaja desde cualquier navegador o celular.',
    body: `
      <p>Si no estás en tu computadora, puedes usar Claude Code desde el navegador o la app de Claude en tu celular.</p>
      <ol>
        <li>Entra a ${ext('https://claude.ai/code', 'claude.ai/code')} con tu cuenta de Claude.</li>
        <li>Conecta tu cuenta de GitHub cuando lo pida.</li>
        <li>Elige tu repositorio y escribe lo que quieres hacer.</li>
        <li>Claude trabaja en la nube y sube los cambios a GitHub (en una rama nueva o con un <em>pull request</em>).</li>
        <li>Cuando los cambios llegan a <code>main</code>, Render publica solo.</li>
      </ol>
      ${tip('Ideal para cambios rápidos desde el celular: <em>“Cambia el título de la página principal a …”</em>.')}
      <p><a class="btn btn--accent" href="#celular">Ver la guía en 4 pantallas 📱</a></p>`
  },
  {
    id: 'final', module: 'extra', time: '2 min',
    title: '¡Lo lograste! Lista final',
    summary: 'Confirma que todo está en su lugar.',
    body: `
      <div class="celebrate">🎉</div>
      <p>Completaste la ruta. Revisa esta lista antes de presentar tu app:</p>
      <ul class="checklist">
        <li>Mi código está en GitHub (veo los archivos en la página del repo).</li>
        <li>Mi app dice <strong>Live</strong> en Render y el enlace abre.</li>
        <li>Se ve bien en el celular.</li>
        <li>Ninguna clave secreta está en GitHub.</li>
        <li>El <code>README.md</code> explica qué hace mi app (pídeselo a Claude).</li>
        <li>Compartí mi enlace con mi instructor.</li>
      </ul>
      ${tip('<strong>Siguiente reto:</strong> agrega una función nueva a tu app y repite el ciclo: Claude → commit → push → Render. Así trabajan los desarrolladores profesionales.')}`
  }
];

window.MATERIALS = [
  { cat: 'Emprendimiento', title: 'Introducción al Emprendimiento (presentación)', desc: 'Estructuras de negocio, EIN, licencias, seguro, crédito (5 C) y certificaciones. PDF, 19 MB.', url: '/materiales/introduccion-al-emprendimiento.pdf', type: 'Presentación' },
  { cat: 'Emprendimiento', title: 'Mapa del modelo de negocio de Airbnb', desc: 'Diagrama de cómo Airbnb conecta huéspedes, anfitriones y experiencias, y cómo cobra comisiones. Fuente: Gary Fox.', url: 'https://www.garyfox.co/airbnb-business-model/', type: 'Caso de estudio' },
  { cat: 'Emprendimiento', title: 'Airbnb en pocas palabras', desc: 'Ejemplo con números: en una reserva de $100, cuánto paga el huésped y cuánto recibe el anfitrión. Fuente: FourWeekMBA.', url: 'https://fourweekmba.com/airbnb-business-model/', type: 'Caso de estudio' },
  { cat: 'Claude', title: 'Documentación de Claude Code', desc: 'Guía oficial: instalación, comandos y buenas prácticas.', url: 'https://code.claude.com/docs/en/overview', type: 'Guía' },
  { cat: 'Claude', title: 'Inicio rápido de Claude Code', desc: 'Tu primera sesión, paso a paso (en inglés).', url: 'https://code.claude.com/docs/en/quickstart', type: 'Guía' },
  { cat: 'Claude', title: 'Claude Code en la web', desc: 'Usa Claude Code desde el navegador o el celular.', url: 'https://claude.ai/code', type: 'Herramienta' },
  { cat: 'Claude', title: 'Consola de Anthropic (API keys)', desc: 'Crea y administra tus claves de API y créditos.', url: 'https://console.anthropic.com', type: 'Herramienta' },
  { cat: 'GitHub', title: 'Primeros pasos con GitHub', desc: 'Documentación oficial en español.', url: 'https://docs.github.com/es/get-started', type: 'Guía' },
  { cat: 'GitHub', title: 'GitHub CLI', desc: 'Descarga y manual de la herramienta gh.', url: 'https://cli.github.com', type: 'Herramienta' },
  { cat: 'GitHub', title: 'Descargar Git', desc: 'Instaladores para Mac, Windows y Linux.', url: 'https://git-scm.com/downloads', type: 'Descarga' },
  { cat: 'Render', title: 'Static Sites en Render', desc: 'Cómo publicar sitios estáticos.', url: 'https://render.com/docs/static-sites', type: 'Guía' },
  { cat: 'Render', title: 'Web Services en Render', desc: 'Cómo publicar apps con servidor.', url: 'https://render.com/docs/web-services', type: 'Guía' },
  { cat: 'Render', title: 'Variables de entorno en Render', desc: 'Dónde guardar claves secretas.', url: 'https://render.com/docs/configure-environment-variables', type: 'Guía' },
  { cat: 'Render', title: 'Plan gratis de Render', desc: 'Qué incluye y sus límites.', url: 'https://render.com/docs/free', type: 'Guía' },
  { cat: 'Render', title: 'Blueprints (render.yaml)', desc: 'Configura el deploy desde un archivo.', url: 'https://render.com/docs/blueprint-spec', type: 'Avanzado' },
  { cat: 'Herramientas', title: 'Node.js', desc: 'Descarga la versión LTS.', url: 'https://nodejs.org/es', type: 'Descarga' },
  { cat: 'Herramientas', title: 'Homebrew (Mac)', desc: 'Administrador de programas para Mac.', url: 'https://brew.sh/es/', type: 'Descarga' },
  { cat: 'Herramientas', title: 'Visual Studio Code', desc: 'Editor de código gratuito y recomendado.', url: 'https://code.visualstudio.com', type: 'Descarga' }
];

window.CHEATS = [
  { t: 'Ir a mi proyecto', c: 'cd ~/proyectos/mi-primera-app' },
  { t: 'Abrir Claude Code', c: 'claude' },
  { t: 'Traer cambios de GitHub', c: 'git pull' },
  { t: 'Ver qué cambió', c: 'git status' },
  { t: 'Guardar y subir', c: 'git add . && git commit -m "Describe tu cambio" && git push' },
  { t: 'Clonar un repositorio', c: 'git clone https://github.com/TU-USUARIO/TU-REPO.git' },
  { t: 'Crear repo desde la terminal', c: 'gh repo create mi-app --public --add-readme' },
  { t: 'Revisar instalación de Claude', c: 'claude doctor' },
  { t: 'Actualizar Claude Code', c: 'claude update' },
  { t: 'Instalar dependencias', c: 'npm install' },
  { t: 'Correr la app localmente', c: 'npm run dev' }
];

window.GLOSSARY = [
  ['Terminal', 'Ventana donde le das instrucciones a la computadora escribiendo comandos.'],
  ['Repositorio (repo)', 'La carpeta de un proyecto, guardada en GitHub con todo su historial.'],
  ['Clonar', 'Descargar un repositorio de GitHub a tu computadora, conectado para subir cambios.'],
  ['Commit', 'Una “foto” guardada de tu código en un momento, con un mensaje que explica el cambio.'],
  ['Push / Pull', 'Push sube tus commits a GitHub. Pull trae los cambios de GitHub a tu computadora.'],
  ['Rama (branch)', 'Una línea de trabajo paralela. La principal se llama main.'],
  ['Deploy', 'Publicar tu app en un servidor para que cualquiera pueda abrirla con un enlace.'],
  ['API', 'La forma en que un programa habla con otro servicio (por ejemplo, tu app hablando con Claude).'],
  ['API key', 'Contraseña secreta que identifica a tu app ante un servicio. Nunca se comparte.'],
  ['Variable de entorno', 'Un valor (como una API key) que se configura fuera del código, por ejemplo en Render.'],
  ['CLAUDE.md', 'Archivo con instrucciones del proyecto que Claude Code lee cada vez que empieza.'],
  ['Build', 'El proceso de preparar tu código para publicarlo.'],
  ['localhost', 'Tu propia computadora funcionando como servidor, para probar antes de publicar.'],
  ['Logs', 'El registro de lo que pasa en tu app o en el deploy. Ahí aparecen los errores.']
];

window.FAQ = [
  { q: 'Dice “command not found: claude” o “claude no se reconoce”', a: `<p>Cierra la terminal por completo y ábrela de nuevo. Si sigue igual, reinstala con el comando del paso “Instala Claude Code” y ejecuta <code>claude doctor</code>.</p>` },
  { q: 'Windows: “la ejecución de scripts está deshabilitada”', a: `<p>Abre PowerShell y ejecuta este comando una sola vez, luego intenta de nuevo:</p>${cmd('Set-ExecutionPolicy -Scope CurrentUser RemoteSigned', 'all', 'PowerShell')}` },
  { q: '“git” o “node” no se reconoce como comando', a: `<p>La instalación no terminó o la terminal no se reinició. Cierra y abre la terminal. Si persiste, reinstala desde el paso “Instala Git, Node.js y GitHub CLI”.</p>` },
  { q: 'Al hacer push: “Authentication failed” o “Permission denied”', a: `<p>Tu computadora no está conectada con GitHub. Ejecuta:</p>${cmd('gh auth login')}<p>y sigue el paso “Conecta Git con tu cuenta de GitHub”. También confirma que el repo es tuyo o que te dieron acceso.</p>` },
  { q: 'Al hacer push: “rejected… fetch first” o “non-fast-forward”', a: `<p>Hay cambios en GitHub que no tienes en tu computadora. Tráelos primero y luego sube:</p>${cmd('git pull --rebase\ngit push')}` },
  { q: 'Render: “Build failed”', a: `<p>Abre <strong>Logs</strong> en Render y busca la primera línea en rojo. Las causas más comunes: el Build Command está mal, falta un archivo <code>package.json</code>, o el Publish Directory no existe. Copia el error y pégaselo a Claude.</p>` },
  { q: 'Render: “No open ports detected” o la app no responde', a: `<p>En un Web Service, tu servidor debe usar el puerto de Render: <code>process.env.PORT</code>. Pídele a Claude: <em>“Haz que el servidor escuche en process.env.PORT para Render.”</em></p>` },
  { q: 'Mi app de Render tarda mucho en abrir', a: `<p>En el plan gratis, los Web Services se “duermen” si nadie los usa por un rato. La primera visita tarda cerca de un minuto. Los Static Sites no tienen este problema.</p>` },
  { q: 'Mi app dice que la API key no es válida', a: `<p>Revisa en Render → Environment que el nombre sea exactamente <code>ANTHROPIC_API_KEY</code> (o el que use tu código), que no tenga espacios, y que tu cuenta de la Consola tenga créditos. Después de cambiarla, haz <strong>Manual Deploy</strong>.</p>` },
  { q: 'Claude Code me pide permiso para todo', a: `<p>Es por seguridad: así siempre sabes qué va a cambiar. Cuando confíes en un tipo de acción, puedes elegir la opción de no volver a preguntar para ese comando en este proyecto.</p>` },
  { q: 'Me perdí. ¿Cómo vuelvo a empezar un proyecto?', a: `<p>Tu código en GitHub está seguro. Puedes borrar la carpeta local y clonar de nuevo con <code>git clone</code>. Tu progreso en esta guía se mantiene.</p>` }
];
