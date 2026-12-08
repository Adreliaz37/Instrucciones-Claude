# Ruta Claude · Instituto del Progreso Latino

App web (responsive, instalable en el celular) para estudiantes del Instituto del Progreso Latino:

- **Paso a paso**: 18 pasos en 6 módulos — cuentas (GitHub, Claude/API key, Render), instalación de Git, Node.js, GitHub CLI y Claude Code, crear y clonar el repositorio, construir con Claude, subir a GitHub y desplegar en Render. Comandos para Mac y Windows con botón de copiar. El progreso se guarda en el dispositivo.
- **Materiales**: enlaces oficiales filtrables, hoja de comandos y glosario.
- **Recordatorios**: pendientes locales, notificaciones y exportación a calendario (.ics).
- **Ayuda**: solución a los errores más comunes.

## Editar contenido
Todo el texto vive en `js/content.js` (`STEPS`, `MATERIALS`, `CHEATS`, `GLOSSARY`, `FAQ`). Edita, haz `git push` y Render publica solo.

## Deploy
Sitio estático, sin build. `render.yaml` define el servicio (Render → New → Blueprint), o crea un **Static Site** con Publish Directory `.` y Build Command vacío.

## Local
```bash
python3 -m http.server 8080
```
