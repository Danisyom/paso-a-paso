# P03 — Paso a Paso

**Estado:** v0.1.0 · publicada (29 dic 2026)
**Enlace para instalar:** https://danisyom.github.io/paso-a-paso/
**Repositorio:** https://github.com/Danisyom/paso-a-paso

## Qué es

Una app web instalable (PWA) para Android que te acompaña con **rutinas pequeñas, aficiones para probar sin culpa, un diario emocional y herramientas de calma**. Está hecha para Daniel y nace de lo que le funciona: estudia matemáticas 20 min, le gusta la compu/IA, quiere salir más, controlar las series y animarse a pedir ayuda psicológica.

**No es una app para exigirte ni para castigarte.** No hay rachas perfectas, no hay días “reprobados” y no te regaña si no haces algo. La idea es que un paso pequeño cuente y que puedas volver al día siguiente sin reiniciar.

> Es una app aparte de **Mi Semana** (P02). Ahí están tus finanzas; aquí tus hábitos y tu bienestar. Así el dinero no se mezcla con lo emocional y cada app hace una cosa.

## Pantallas

### 🏠 Hoy
- **Hero con fecha, saludo, frase del día y tu porqué** (editable en Ajustes).
- **Semana visual:** 7 días, marcando los días en que apareciste. No hay racha que se rompa ni se reinicie.
- **Check-in de ánimo:** 5 caras. Si eliges ánimo bajo, aparece un mensaje amable y accesos directos a Apoyo y al “modo mínimo”.
- **Tus 4 anclas:**
  1. 🧠 **Matemáticas · 20 min** — con enlace a tu app 2 Minutos.
  2. 🚶 **Salir de casa · 10–20 min** — caminar cuenta.
  3. 🎨 **Afición del día** — se puede cambiar; al terminarla puedes calificarla.
  4. 🛡️ **Gestión valiente** — una cosa que da pena (psicólogo, Smart Fit, moto, INEA, pedir compañía).
- **Modo mínimo:** si el día pesa, eliges una sola cosa: respirar 1 min, salir 5 min o escribir una línea. Con eso el día ya cuenta.
- **Ocio con hora:** límite de 30, 45 o 60 min. Al terminar avisa (con la app abierta) y propone una pausa de 10 min. Si cierras la app, usa la alarma del teléfono.
- **Recordatorio suave:** si ya pasó tu hora (por defecto 9:00) y aún no haces nada, aparece un aviso al abrir la app. No es notificación con la app cerrada.

### 🎨 Aficiones
- **29 aficiones** en 5 categorías: Crear (IA/computa), Manos/Arte, Cuerpo/Salir, Oficio/Curiosidad y Cuidar/Mente.
- Filtros, **Sorpréndeme** y “Elegir para hoy”.
- Puedes calificar cada una: **Me gustó / Normal / Me aburrió**. Si una te aburre dos días, la cambias; las que te aburren dejan de sugerirse.
- Se guarda cuántas has probado y cuáles ya probaste.

### 📝 Diario
- Ánimo, energía (1–5) y tres preguntas: **¿Qué hice hoy que me ayudó?**, **¿Qué necesito mañana?** y una nota libre.
- Se guarda automáticamente en el teléfono y muestra los días anteriores.

### 🌿 Apoyo
- **Respiración 4–6:** círculo animado, 4 segundos inhalas y 6 exhalas; 4 ciclos.
- **Anclaje 5-4-3-2-1:** guía paso a paso para volver al presente.
- **Frases para lo que da pena:** psicólogo, Smart Fit, INEA, pedir compañía y pedir un momento de calma; botón para copiar y ajustar.
- **Ayuda profesional:** Línea de la Vida (800 911 2000) y 911, con recordatorio de que la app no sustituye terapia. Si tienes IMSS, clínica o DIF, también puedes pedir orientación.

### ⚙️ Ajustes
- Nombre, tu porqué, hora de recordatorio.
- **Exportar / importar respaldo JSON** (sin cuentas ni servidores).
- Instalar app (cuando el navegador lo permite), actualizar app y borrar todos los datos.

## Privacidad y límites

- **Todo es local:** localStorage en tu teléfono. Sin cuentas, sin anuncios, sin enviar datos a ningún servidor.
- **No es terapia ni diagnóstico.** Es un apoyo para rutinas, registro emocional y calma. Si el malestar es constante, te cuesta disfrutar de las cosas o te aíslas, habla con un psicólogo o profesional de salud mental. En crisis, llama a la Línea de la Vida (800 911 2000) o al 911.
- **Los recordatorios se ven al abrir la app**; no suenan con la app cerrada. Para eso usa la alarma del Reloj del teléfono.
- **El temporizador de ocio** avisa mientras la app está abierta (o al volver a ella); no es un bloqueo del teléfono.
- **Los datos se guardan por teléfono.** Si cambias de dispositivo o borras los datos del navegador, exporta antes tu respaldo.

## Cómo instalarla en el teléfono

1. Abre **https://danisyom.github.io/paso-a-paso/** en Chrome Android.
2. Menú **⋮** → **Instalar app** (o **Agregar a pantalla principal**).
3. Confirma **Paso a Paso**. Aparecerá con su icono propio.
4. Ábrela una vez con internet; después funciona sin conexión.

Si ya la tenías instalada y no ves la versión nueva, abre **https://danisyom.github.io/paso-a-paso/update.html** en el mismo navegador. Se limpia la caché vieja y tus datos se conservan.

## Actualizar la versión publicada

El repo está conectado a GitHub Pages (rama `main`, raíz). Para publicar cambios: editar la app, copiar los archivos a `publicar/`, hacer `commit` y `push` a `main`. GitHub Pages reconstruye el sitio en uno o dos minutos. El service worker usa red primero; al abrir la app con internet se actualiza sola (si hace falta, usa `update.html`).

## Estructura

```
P03-paso-a-paso/
├─ README.md / FICHA.md
├─ app/                 código fuente (PWA sin build)
│  ├─ index.html, styles.css, app.js
│  ├─ manifest.webmanifest, sw.js, update.html
│  └─ icons/
├─ publicar/            copia lista para GitHub Pages (incluye .git)
└─ pruebas/             pruebas y capturas
```

## Probar en la laptop

```powershell
$py = "C:\Users\larad\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"
& $py -m http.server 8090 --bind 127.0.0.1 --directory "Proyectos\P03-paso-a-paso\app"
```

Luego abre `http://127.0.0.1:8090/`. (La PWA necesita `localhost` o HTTPS para el service worker.)

## Verificación

- **Playwright (390×844):** bienvenida; 29 aficiones y filtros; elegir afición y feedback; 4 anclas; día completo; cambiar afición; ánimo bajo y modo mínimo; diario y persistencia; respiración; anclaje; copiar frase; temporizador (inicio y vencimiento); ajustes; exportar e importar respaldo; recarga offline; 0 errores de consola y 0 respuestas HTTP ≥400.
- **Móvil pequeño (360×640):** sin desbordes horizontales en Hoy, Aficiones, Diario y Apoyo.
- **Service worker:** activo; la app recarga sin internet.
- **En vivo (GitHub Pages):** manifest `standalone` con 3 iconos, service worker controlador activo, `#hoy` con 4 anclas, marcado de un ancla persistente tras recargar **sin red** y 0 errores de consola o respuestas ≥400.
