(function () {
  'use strict';

  var STORAGE_KEY = 'paso-a-paso-v1';
  var APP_VERSION = '0.1.0';
  var DEFAULT_WHY = 'Quiero construir una vida segura y tranquila, y demostrarme que puedo cumplirme cosas.';
  var ANCHOR_KEYS = ['math', 'outside', 'hobby', 'management'];

  /* ============================================================
     CONTENIDO
     ============================================================ */

  var MOODS = [
    { value: 1, face: '😞', label: 'Muy mal' },
    { value: 2, face: '😕', label: 'Bajo' },
    { value: 3, face: '😐', label: 'Normal' },
    { value: 4, face: '🙂', label: 'Bien' },
    { value: 5, face: '😄', label: 'Muy bien' }
  ];

  var MOOD_MESSAGES = {
    1: 'Gracias por decirlo. Hoy no tienes que resolver todo. Un paso mínimo o descansar también cuenta.',
    2: 'Hoy pesa. Elige solo lo mínimo; no tienes que rendir ni demostrar nada.',
    3: 'Está bien. Un paso pequeño puede cambiar el día; elige uno.',
    4: 'Qué bueno. Aprovecha para algo que disfrutes, sin convertirlo en obligación.',
    5: 'Me alegra. Disfrútalo; también puedes guardar un poco de esta energía para mañana.'
  };

  var MINIMAL_STEPS = [
    { id: 'air', icon: '🌬️', title: 'Respirar 1 minuto', desc: 'Inhala 4, exhala 6. Una sola vez.' },
    { id: 'out', icon: '🚪', title: 'Salir 5 minutos', desc: 'A la puerta o a la esquina. No es una caminata larga.' },
    { id: 'line', icon: '✍️', title: 'Escribir una línea', desc: 'Cómo estás o qué necesitas. Sin editarla.' }
  ];

  var GROUNDING_STEPS = [
    { n: 5, title: '5 cosas que ves', prompt: 'Mira alrededor y nombra 5 cosas que ves. Sin prisa.' },
    { n: 4, title: '4 cosas que tocas', prompt: 'Toca 4 cosas cercanas y fíjate en su textura o temperatura.' },
    { n: 3, title: '3 cosas que oyes', prompt: 'Escucha 3 sonidos distintos, aunque sean de la calle o de la casa.' },
    { n: 2, title: '2 cosas que hueles', prompt: 'Encuentra 2 olores que puedas notar ahora.' },
    { n: 1, title: '1 cosa que saboreas', prompt: 'Nota un sabor o el simple sabor de tu boca. Estás aquí.' }
  ];

  var CATEGORIES = {
    create: { name: 'Crear', sub: 'IA / compu', icon: '💻' },
    hands: { name: 'Manos / Arte', sub: 'iPad, cocina, fotos', icon: '🎨' },
    body: { name: 'Cuerpo / Salir', sub: 'movimiento y calle', icon: '🏃' },
    craft: { name: 'Oficio / Curiosidad', sub: 'electricidad, economía', icon: '🔧' },
    care: { name: 'Cuidar / Mente', sub: 'bajar el ruido', icon: '🌿' }
  };
  var CATEGORY_ORDER = ['create', 'hands', 'body', 'craft', 'care'];

  var HOBBIES = [
    // Crear
    { id: 'ia-ideas', cat: 'create', icon: '💡', title: 'Pide a la IA 3 ideas de proyecto pequeño y elige 1', time: '20 min', desc: 'Empieza por lo que te gusta: compu, IA, economía o fútbol.' },
    { id: 'app-cambio', cat: 'create', icon: '📱', title: 'Cambia algo de tu app 2 Minutos', time: '20–30 min', desc: 'Color, texto o un nivel. Solo un cambio pequeño.' },
    { id: 'hoja-gastos', cat: 'create', icon: '📊', title: 'Haz una hoja de cálculo para tus gastos o tu deuda', time: '20–30 min', desc: 'Números claros, sin juzgarte.' },
    { id: 'ia-truco', cat: 'create', icon: '🤖', title: 'Aprende un truco de IA y explícalo en 5 líneas', time: '15–20 min', desc: 'Si puedes explicarlo, ya es tuyo.' },
    { id: 'cartel', cat: 'create', icon: '🖼️', title: 'Diseña un cartel o post sencillo', time: '20–30 min', desc: 'Sobre tu equipo, tu moto o algo que te importe.' },
    { id: 'automatiza', cat: 'create', icon: '⚙️', title: 'Automatiza una tarea repetitiva con IA', time: '20–30 min', desc: 'Una lista, un recordatorio, algo que te ahorre tiempo.' },
    { id: 'ideas-app', cat: 'create', icon: '📝', title: 'Escribe 5 ideas de app útil para tu trabajo', time: '15–20 min', desc: 'Piensa como alguien que crea, no solo que usa.' },
    // Manos / Arte
    { id: 'dibujo-objeto', cat: 'hands', icon: '✏️', title: 'Dibujo en iPad: copia un objeto de tu cuarto', time: '15–20 min', desc: 'No tiene que quedar bonito; es práctica.' },
    { id: 'dibujo-lineas', cat: 'hands', icon: '🌀', title: 'Dibujo libre: líneas y formas, sin borrar', time: '15 min', desc: 'Soltar la mano y el miedo al ridículo.' },
    { id: 'dibujo-futbol', cat: 'hands', icon: '⚽', title: 'Dibuja una escena de tu equipo o de la Selección', time: '20 min', desc: 'Une dos cosas que te gustan.' },
    { id: 'cocina', cat: 'hands', icon: '🍳', title: 'Cocina algo sencillo que te guste', time: '20–30 min', desc: 'Cuidarte también es crear.' },
    { id: 'rincon', cat: 'hands', icon: '🪴', title: 'Ordena o decora un rincón de tu cuarto', time: '20 min', desc: 'Un espacio pequeño que te guste más.' },
    { id: 'fotos', cat: 'hands', icon: '📷', title: 'Toma fotos de texturas o lugares y edítalas', time: '20 min', desc: 'Mirar distinto lo de todos los días.' },
    // Cuerpo / Salir
    { id: 'caminata', cat: 'body', icon: '🚶', title: 'Caminata de 20 min fuera de casa', time: '20–30 min', desc: 'Sin rumbo fijo. Solo salir.' },
    { id: 'rutina-casa', cat: 'body', icon: '🧘', title: 'Rutina en casa 10 min + caminata 10 min', time: '20 min', desc: 'Moverte sin gym y sin pena.' },
    { id: 'smartfit', cat: 'body', icon: '🏋️', title: 'Smart Fit 15–20 min en hora con poca gente', time: '20–30 min', desc: 'Entra, haz algo corto y vete. No tienes que hablar con nadie.' },
    { id: 'trote', cat: 'body', icon: '🏃', title: 'Trote suave o caminata rápida', time: '15–20 min', desc: 'Subir la energía sin exigirte.' },
    { id: 'lugar-nuevo', cat: 'body', icon: '🗺️', title: 'Sal a un lugar distinto: parque, tienda o plaza', time: '20–30 min', desc: 'Romper la rutina de la casa.' },
    { id: 'caminar-musica', cat: 'body', icon: '🎧', title: 'Camina con música o un podcast', time: '15–20 min', desc: 'Haz que salir sea más fácil.' },
    // Oficio / Curiosidad
    { id: 'elec-seguridad', cat: 'craft', icon: '⚡', title: 'Electricidad: video corto de seguridad + 3 reglas', time: '15–20 min', desc: 'Entender los riesgos antes de tocar.' },
    { id: 'elec-tablero', cat: 'craft', icon: '🔌', title: 'Electricidad: partes de un tablero', time: '15–20 min', desc: 'Base del oficio, sin presión.' },
    { id: 'elec-herramientas', cat: 'craft', icon: '🧰', title: 'Electricidad: herramientas básicas y para qué sirven', time: '15 min', desc: 'Saber qué existe sin comprar todavía.' },
    { id: 'economia-gastos', cat: 'craft', icon: '🪙', title: 'Economía: registra gastos de hoy y la deuda de la moto', time: '15–20 min', desc: 'Números claros para decidir.' },
    { id: 'economia-articulo', cat: 'craft', icon: '📰', title: 'Economía: lee un artículo corto y escribe 3 ideas aplicables', time: '15–20 min', desc: 'Pasar de ver a usar la información.' },
    { id: 'presupuesto', cat: 'craft', icon: '🧾', title: 'Finanzas: presupuesto de la semana', time: '20 min', desc: 'Decidir con datos, no con culpa.' },
    { id: 'pregunta-oficio', cat: 'craft', icon: '👂', title: 'Pregunta a alguien de confianza una duda de su oficio', time: '10–15 min', desc: 'Solo si te nace. Sin compromiso.' },
    // Cuidar / Mente
    { id: 'escribir-sentir', cat: 'care', icon: '📓', title: 'Escribe 5 líneas de cómo te sientes', time: '10 min', desc: 'No para resolverlo; para sacarlo de la cabeza.' },
    { id: 'respirar', cat: 'care', icon: '🌬️', title: 'Respiración o meditación 5 min', time: '5 min', desc: 'Bajar el ruido un momento.' },
    { id: 'ordenar-espacio', cat: 'care', icon: '🧹', title: 'Limpia tu espacio de trabajo 10 min', time: '10 min', desc: 'Empezar con orden.' }
  ];

  var MANAGEMENTS = [
    { id: 'psi-mensaje', icon: '🗣️', title: 'Escribe un mensaje pidiendo informes de psicólogo', desc: 'Solo escribirlo; todavía no lo envías.', script: 'psicologo' },
    { id: 'psi-enviar', icon: '📤', title: 'Envía el mensaje o llama para pedir informes', desc: 'Un mensaje corto basta; no tienes que contar tu vida.', script: 'psicologo' },
    { id: 'smartfit', icon: '🏋️', title: 'Averigua cómo cancelar Smart Fit o agenda una visita corta', desc: 'App, recepción o mensaje. Una pregunta, no una explicación.', script: 'smartfit' },
    { id: 'moto', icon: '🏍️', title: 'Revisa el saldo de la moto y tu póliza de seguro', desc: 'Solo mirar los números; no tienes que vender ni decidir hoy.', script: null },
    { id: 'inea', icon: '📄', title: 'Da seguimiento a INEA: responde o llama', desc: 'Ya te respondieron; apunta cuál es el siguiente paso.', script: 'inea' },
    { id: 'acompanar', icon: '🤝', title: 'Pide a alguien de confianza que te acompañe a caminar o hacer un trámite', desc: 'Solo si te nace. Un ratito, no toda la tarde.', script: 'acompanar' }
  ];

  var SCRIPTS = {
    psicologo: {
      title: 'Para pedir informes de psicólogo',
      text: 'Hola, quiero información para una consulta de psicología. ¿Atienden en línea o presencial y cuál es el costo? Gracias.'
    },
    smartfit: {
      title: 'Para cancelar o preguntar por Smart Fit',
      text: 'Hola, quiero cancelar mi plan; ¿me apoyas con el proceso?'
    },
    inea: {
      title: 'Para dar seguimiento a INEA',
      text: 'Buen día, envié un correo sobre mi certificado/examen y ya recibí respuesta. Quiero confirmar cuál es el siguiente paso y qué necesito llevar. Gracias.'
    },
    acompanar: {
      title: 'Para pedir compañía sin sentir que molestas',
      text: 'Oye, ¿me acompañas un rato a caminar o a hacer un trámite? No quiero hacerlo solo y no necesito que te quedes todo el día.'
    },
    espacio: {
      title: 'Para pedir un momento de calma',
      text: 'Necesito un rato a solas para respirar y ordenar mi cabeza. En un rato vuelvo.'
    }
  };

  var QUOTES = [
    'No necesitas ganas para empezar; necesitas cinco minutos.',
    'Hoy no tienes que ser valiente con todo. Solo con una cosa pequeña.',
    'Salir de casa también es avanzar.',
    'Cambiar de afición no es fracaso: es conocerte.',
    'Un día de descanso no borra lo que ya hiciste.',
    'La confianza se construye con promesas pequeñas que te cumples.',
    'No estás atrasado; estás empezando desde donde estás.',
    'El dinero y la calma se construyen con hábitos repetidos.',
    'No tienes que sentirte listo. Puedes empezar con miedo.',
    'Cuidar de ti no es perder el tiempo.',
    'Las series te esperan; la vida también. Elige tú cuándo.',
    'Ser constante no es no fallar; es volver.',
    'Hoy solo compite contigo de ayer, no con el mundo.',
    'Tu pasado no decide lo que haces en los próximos 20 minutos.',
    'Un paso torpe sigue siendo un paso.',
    'No tienes que encontrar tu pasión hoy. Solo probar una cosa.',
    'Las ganas aparecen después de empezar, no antes.',
    'Descansar sin culpa también es parte del plan.'
  ];

  var ANCHOR_META = {
    math: { icon: '🧠', title: 'Matemáticas · 20 min', desc: 'Tu app 2 Minutos. Sin prisa; 20 minutos y a otra cosa.' },
    outside: { icon: '🚶', title: 'Salir de casa · 10–20 min', desc: 'Caminar cuenta. No tiene que ser gym ni una gran salida.' }
  };

  /* ============================================================
     ESTADO
     ============================================================ */

  function defaultState() {
    return {
      version: 1,
      settings: { name: 'Daniel', why: DEFAULT_WHY, reminderTime: '09:00', seenWelcome: false },
      days: {},
      hobbyFeedback: {},
      triedHobbies: {},
      managementDone: {},
      timer: null
    };
  }

  function normalizeState(raw) {
    var def = defaultState();
    if (!raw || typeof raw !== 'object') return def;
    var out = def;
    if (raw.settings && typeof raw.settings === 'object') {
      out.settings.name = (typeof raw.settings.name === 'string' && raw.settings.name.trim()) ? raw.settings.name.trim().slice(0, 30) : def.settings.name;
      out.settings.why = (typeof raw.settings.why === 'string') ? raw.settings.why.slice(0, 280) : def.settings.why;
      out.settings.reminderTime = /^\d{2}:\d{2}$/.test(raw.settings.reminderTime || '') ? raw.settings.reminderTime : def.settings.reminderTime;
      out.settings.seenWelcome = !!raw.settings.seenWelcome;
    }
    if (raw.days && typeof raw.days === 'object') {
      Object.keys(raw.days).forEach(function (key) {
        var d = raw.days[key];
        if (!d || typeof d !== 'object') return;
        out.days[key] = {
          mood: (d.mood >= 1 && d.mood <= 5) ? Number(d.mood) : null,
          energy: (d.energy >= 1 && d.energy <= 5) ? Number(d.energy) : null,
          done: {
            math: !!(d.done && d.done.math),
            outside: !!(d.done && d.done.outside),
            hobby: !!(d.done && d.done.hobby),
            management: !!(d.done && d.done.management)
          },
          minimalMode: !!d.minimalMode,
          minimalDone: !!d.minimalDone,
          minimalStep: d.minimalStep || null,
          hobbyId: d.hobbyId || null,
          managementId: d.managementId || null,
          diary: {
            helped: d.diary && typeof d.diary.helped === 'string' ? d.diary.helped.slice(0, 2000) : '',
            need: d.diary && typeof d.diary.need === 'string' ? d.diary.need.slice(0, 2000) : '',
            note: d.diary && typeof d.diary.note === 'string' ? d.diary.note.slice(0, 2000) : ''
          }
        };
      });
    }
    if (raw.hobbyFeedback && typeof raw.hobbyFeedback === 'object') {
      Object.keys(raw.hobbyFeedback).forEach(function (id) {
        var v = raw.hobbyFeedback[id];
        if (getHobby(id) && (v === 'like' || v === 'meh' || v === 'bored')) out.hobbyFeedback[id] = v;
      });
    }
    if (raw.triedHobbies && typeof raw.triedHobbies === 'object') {
      Object.keys(raw.triedHobbies).forEach(function (id) { if (getHobby(id) && raw.triedHobbies[id]) out.triedHobbies[id] = true; });
    }
    if (raw.managementDone && typeof raw.managementDone === 'object') {
      Object.keys(raw.managementDone).forEach(function (id) { if (getManagement(id) && raw.managementDone[id]) out.managementDone[id] = true; });
    }
    if (raw.timer && typeof raw.timer === 'object' && raw.timer.endAt) {
      out.timer = {
        minutes: Number(raw.timer.minutes) || 30,
        startedAt: Number(raw.timer.startedAt) || Date.now(),
        endAt: Number(raw.timer.endAt) || Date.now(),
        done: !!raw.timer.done
      };
    }
    return out;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeState(JSON.parse(raw));
    } catch (e) { /* datos rotos: se empieza limpio */ }
    return defaultState();
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { }
  }

  var state = loadState();
  var ui = { tab: 'hoy', hobbyFilter: 'all' };
  var deferredPrompt = null;
  var swReg = null;
  var toastTimer = null;
  var timerTicker = null;
  var breathState = { running: false, done: false, phase: 'inhale', left: 4, cycles: 0, interval: null };
  var groundStep = -1;

  /* ============================================================
     UTILIDADES
     ============================================================ */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function dayKeyFor(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayKey() { return dayKeyFor(new Date()); }
  function dateFromKey(key) {
    var p = key.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function addDaysKey(key, delta) {
    var d = dateFromKey(key);
    d.setDate(d.getDate() + delta);
    return dayKeyFor(d);
  }
  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < String(s).length; i++) h = ((h << 5) - h + String(s).charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function getHobby(id) {
    for (var i = 0; i < HOBBIES.length; i++) if (HOBBIES[i].id === id) return HOBBIES[i];
    return null;
  }
  function getManagement(id) {
    for (var i = 0; i < MANAGEMENTS.length; i++) if (MANAGEMENTS[i].id === id) return MANAGEMENTS[i];
    return null;
  }
  function formatLongDate(key) {
    try {
      return cap(new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }).format(dateFromKey(key)));
    } catch (e) { return key; }
  }
  function formatShortDate(key) {
    try {
      return cap(new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric', month: 'short' }).format(dateFromKey(key)));
    } catch (e) { return key; }
  }
  function greeting() {
    var h = new Date().getHours();
    if (h < 12) return 'Buenos días';
    if (h < 19) return 'Buenas tardes';
    return 'Buenas noches';
  }
  function toast(msg, ms) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, ms || 3200);
  }
  function buzz(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern || 25); } catch (e) { }
  }

  /* ============================================================
     DÍA, AFICIONES, GESTIONES
     ============================================================ */

  function randomHobby(excludeId) {
    var pool = HOBBIES.filter(function (h) {
      return h.id !== excludeId && state.hobbyFeedback[h.id] !== 'bored';
    });
    if (!pool.length) pool = HOBBIES.filter(function (h) { return h.id !== excludeId; });
    if (!pool.length) pool = HOBBIES.slice();
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  function defaultHobby(key) {
    var pool = HOBBIES.filter(function (h) { return state.hobbyFeedback[h.id] !== 'bored'; });
    if (!pool.length) pool = HOBBIES.slice();
    return pool[hashStr(key + '|hobby') % pool.length].id;
  }

  function defaultManagement(key) {
    var pending = MANAGEMENTS.filter(function (m) { return !state.managementDone[m.id]; });
    if (pending.length) return pending[0].id;
    return MANAGEMENTS[hashStr(key + '|mgmt') % MANAGEMENTS.length].id;
  }

  function nextManagement(excludeId) {
    var pool = MANAGEMENTS.filter(function (m) { return m.id !== excludeId && !state.managementDone[m.id]; });
    if (!pool.length) pool = MANAGEMENTS.filter(function (m) { return m.id !== excludeId; });
    if (!pool.length) pool = MANAGEMENTS.slice();
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  function ensureDay(key) {
    if (!state.days[key]) {
      state.days[key] = {
        mood: null, energy: null,
        done: { math: false, outside: false, hobby: false, management: false },
        minimalMode: false, minimalDone: false, minimalStep: null,
        hobbyId: null, managementId: null,
        diary: { helped: '', need: '', note: '' }
      };
    }
    var d = state.days[key];
    d.done = d.done || {};
    ANCHOR_KEYS.forEach(function (k) { if (typeof d.done[k] !== 'boolean') d.done[k] = false; });
    d.diary = d.diary || { helped: '', need: '', note: '' };
    if (!getHobby(d.hobbyId)) d.hobbyId = defaultHobby(key);
    if (!getManagement(d.managementId)) d.managementId = defaultManagement(key);
    return d;
  }

  function dayActive(key) {
    var d = state.days[key];
    if (!d) return false;
    if (d.minimalDone) return true;
    return !!(d.done && (d.done.math || d.done.outside || d.done.hobby || d.done.management));
  }

  function doneCount(d) {
    var n = 0;
    ANCHOR_KEYS.forEach(function (k) { if (d.done && d.done[k]) n++; });
    return n;
  }

  function weekKeys() {
    var now = new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var offset = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - offset);
    var out = [];
    for (var i = 0; i < 7; i++) {
      var x = new Date(d);
      x.setDate(d.getDate() + i);
      out.push(dayKeyFor(x));
    }
    return out;
  }

  function quoteForDay(key) {
    return QUOTES[hashStr(key + '|quote') % QUOTES.length];
  }

  function reminderDue() {
    var d = ensureDay(todayKey());
    if (dayActive(todayKey())) return false;
    var parts = (state.settings.reminderTime || '09:00').split(':').map(Number);
    var now = new Date();
    return (now.getHours() * 60 + now.getMinutes()) >= (parts[0] * 60 + parts[1]);
  }

  /* ============================================================
     TEMPORIZADOR DE OCIO
     ============================================================ */

  function timerStatus() {
    if (!state.timer) return 'idle';
    if (state.timer.done) return 'done';
    if (Date.now() >= state.timer.endAt) {
      state.timer.done = true;
      saveState();
      return 'done';
    }
    return 'running';
  }

  function remainingText() {
    if (!state.timer) return '00:00';
    var total = Math.max(0, Math.ceil((state.timer.endAt - Date.now()) / 1000));
    return pad(Math.floor(total / 60)) + ':' + pad(total % 60);
  }

  function clearTimerTicker() {
    if (timerTicker) { clearInterval(timerTicker); timerTicker = null; }
  }

  function ensureTimerTicker() {
    clearTimerTicker();
    if (state.timer && !state.timer.done && state.timer.endAt > Date.now()) {
      timerTicker = setInterval(function () {
        if (!state.timer || state.timer.done) { clearTimerTicker(); return; }
        if (Date.now() >= state.timer.endAt) {
          state.timer.done = true;
          clearTimerTicker();
          saveState();
          if (ui.tab === 'hoy') render();
          buzz([80, 60, 80]);
          toast('Se acabó el bloque de pantallas. Pausa de 10 min: agua, estirarte y salir un momento.', 5600);
        } else {
          var el = document.getElementById('timer-display');
          if (el) el.textContent = remainingText();
        }
      }, 1000);
    }
  }

  function startTimer(minutes) {
    state.timer = { minutes: minutes, startedAt: Date.now(), endAt: Date.now() + minutes * 60000, done: false };
    saveState();
    render();
    toast('Temporizador de ' + minutes + ' min listo. Cuando suene, párate.', 3600);
  }

  function stopTimer() {
    state.timer = null;
    clearTimerTicker();
    saveState();
    render();
    toast('Temporizador detenido.');
  }

  /* ============================================================
     RESPIRACIÓN Y ANCLAJE
     ============================================================ */

  function clearBreathInterval() {
    if (breathState.interval) { clearInterval(breathState.interval); breathState.interval = null; }
  }

  function applyBreathUI() {
    if (!breathState.running) return;
    var circle = document.getElementById('breath-circle');
    var text = document.getElementById('breath-text');
    if (circle) {
      circle.classList.remove('inhale', 'exhale');
      circle.classList.add(breathState.phase === 'inhale' ? 'inhale' : 'exhale');
    }
    if (text) {
      text.textContent = (breathState.phase === 'inhale' ? 'Inhala… ' : 'Exhala… ') + breathState.left;
    }
  }

  function startBreath() {
    clearBreathInterval();
    breathState = { running: true, done: false, phase: 'inhale', left: 4, cycles: 0, interval: null };
    render();
    applyBreathUI();
    breathState.interval = setInterval(function () {
      if (!breathState.running) { clearBreathInterval(); return; }
      breathState.left--;
      if (breathState.left <= 0) {
        if (breathState.phase === 'inhale') {
          breathState.phase = 'exhale';
          breathState.left = 6;
        } else {
          breathState.cycles++;
          if (breathState.cycles >= 4) {
            clearBreathInterval();
            breathState = { running: false, done: true, phase: 'inhale', left: 4, cycles: 4, interval: null };
            render();
            toast('Muy bien. Un minuto para ti.');
            return;
          }
          breathState.phase = 'inhale';
          breathState.left = 4;
        }
      }
      applyBreathUI();
    }, 1000);
  }

  function stopBreath(silent) {
    clearBreathInterval();
    breathState = { running: false, done: false, phase: 'inhale', left: 4, cycles: 0, interval: null };
    if (!silent) render();
  }

  /* ============================================================
     RENDER: COMPONENTES
     ============================================================ */

  function renderTopbar(settingsMode) {
    return '' +
      '<header class="topbar">' +
        '<div class="brand">' +
          '<div class="brand-mark" aria-hidden="true">🌿</div>' +
          '<div class="brand-copy"><span class="brand-name">Paso a Paso</span><span class="brand-sub">Rutinas, calma y pequeños avances</span></div>' +
        '</div>' +
        (settingsMode
          ? '<button class="icon-btn" type="button" data-action="go" data-tab="hoy" aria-label="Volver a Hoy">←</button>'
          : '<button class="icon-btn" type="button" data-action="go" data-tab="ajustes" aria-label="Abrir ajustes">⚙️</button>') +
      '</header>';
  }

  function renderWeekStrip() {
    var keys = weekKeys();
    var today = todayKey();
    var letters = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    var active = keys.filter(dayActive).length;
    var cells = keys.map(function (key, i) {
      var cls = 'week-day' + (dayActive(key) ? ' active' : '') + (key === today ? ' today' : '');
      return '<div class="' + cls + '" aria-label="' + esc(formatShortDate(key)) + (dayActive(key) ? ', activo' : '') + '"><span>' + letters[i] + '</span><b>' + dateFromKey(key).getDate() + '</b></div>';
    }).join('');
    return '' +
      '<div class="week-row">' +
        '<div class="week-copy"><strong>' + active + ' de 7 días activos</strong><span>Aparecer cuenta. No busques perfección.</span></div>' +
        '<div class="week-dots" aria-label="Días activos de la semana">' + cells + '</div>' +
      '</div>';
  }

  function renderMood(day) {
    var buttons = MOODS.map(function (m) {
      return '<button class="mood-btn" type="button" data-action="set-mood" data-mood="' + m.value + '" aria-pressed="' + (day.mood === m.value) + '" aria-label="' + esc(m.label) + '"><span class="face" aria-hidden="true">' + m.face + '</span><span class="m-label">' + m.label + '</span></button>';
    }).join('');
    var note = '';
    if (day.mood) {
      note = '<div class="mood-note' + (day.mood <= 2 ? ' low' : '') + '">' + esc(MOOD_MESSAGES[day.mood]) +
        (day.mood <= 2
          ? '<div class="mood-note-actions"><button class="mini-btn coral" type="button" data-action="go" data-tab="apoyo">Abrir apoyo</button><button class="mini-btn ghost" type="button" data-action="minimal-mode">Solo una cosa hoy</button></div>'
          : '') + '</div>';
    }
    return '' +
      '<section class="card mood-card" aria-labelledby="mood-title">' +
        '<div class="mood-head"><h2 id="mood-title">¿Cómo estás hoy?</h2><span>Sin respuestas correctas</span></div>' +
        '<div class="mood-row">' + buttons + '</div>' + note +
      '</section>';
  }

  function renderMinimalCard(day) {
    if (!day.minimalMode) {
      return '' +
        '<button class="minimal-cta" type="button" data-action="minimal-mode">' +
          '<span class="ico" aria-hidden="true">🫧</span>' +
          '<span>Hoy solo puedo con una cosa<small>Versión mínima. Sin culpa.</small></span>' +
        '</button>';
    }
    var options = MINIMAL_STEPS.map(function (s) {
      return '<button class="minimal-option" type="button" data-action="do-minimal" data-step="' + s.id + '" aria-pressed="' + (day.minimalDone && day.minimalStep === s.id) + '"><span class="ico" aria-hidden="true">' + s.icon + '</span><span>' + esc(s.title) + '<small>' + esc(s.desc) + '</small></span></button>';
    }).join('');
    return '' +
      '<section class="minimal-card" aria-labelledby="min-title">' +
        '<p class="eyebrow">Modo mínimo</p>' +
        '<h2 id="min-title">Hoy solo necesitas una cosa</h2>' +
        '<p>Si estás cansado o desanimado, elige la más pequeña. Con esa, el día ya cuenta.</p>' +
        '<div class="minimal-options">' + options + '</div>' +
        (day.minimalDone ? '<div class="minimal-done">Listo. Hoy ya cuenta. No tienes que hacer más.</div>' : '') +
        '<div class="minimal-foot"><button class="mini-btn ghost" type="button" data-action="minimal-off">Ver mis anclas también</button></div>' +
      '</section>';
  }

  function feedbackLabel(v) {
    return v === 'like' ? 'Me gustó' : v === 'meh' ? 'Normal' : v === 'bored' ? 'Me aburrió' : '';
  }

  function renderHobbyFeedback(hobbyId, compact) {
    var fb = state.hobbyFeedback[hobbyId] || '';
    var buttons = [
      ['like', '👍 Me gustó'], ['meh', '😐 Normal'], ['bored', '👎 Me aburrió']
    ].map(function (pair) {
      return '<button class="chip feedback" type="button" data-action="hobby-feedback" data-id="' + esc(hobbyId) + '" data-value="' + pair[0] + '" aria-pressed="' + (fb === pair[0]) + '">' + pair[1] + '</button>';
    }).join('');
    return '<div class="' + (compact ? 'anchor-feedback' : 'hobby-feedback') + '">' +
      (compact ? '<span class="q">¿Cómo estuvo? Así sé qué sugerirte mañana.</span>' : '<span class="hobby-feedback-label">' + (fb ? feedbackLabel(fb) + ' · puedes cambiarlo' : '¿Cómo te cayó?') + '</span>') +
      buttons + '</div>';
  }

  function renderAnchors(day) {
    var mgmt = getManagement(day.managementId) || MANAGEMENTS[0];
    var hobby = getHobby(day.hobbyId) || HOBBIES[0];
    var count = doneCount(day);

    function anchor(key, icon, title, desc, extra, feedback) {
      var done = !!day.done[key];
      return '' +
        '<div class="anchor' + (done ? ' done' : '') + '" data-key="' + key + '">' +
          '<button class="anchor-toggle" type="button" data-action="toggle-anchor" data-key="' + key + '" aria-pressed="' + done + '">' +
            '<span class="anchor-ico" aria-hidden="true">' + icon + '</span>' +
            '<span class="anchor-copy"><span class="anchor-title">' + esc(title) + '</span><span class="anchor-desc">' + esc(desc) + '</span></span>' +
            '<span class="check-bubble" aria-hidden="true">✓</span>' +
          '</button>' +
          (extra ? '<div class="anchor-extra">' + extra + '</div>' : '') +
          (feedback || '') +
        '</div>';
    }

    var mathExtra = '<a class="mini-btn ghost" href="https://danisyom.github.io/2minutos/" target="_blank" rel="noopener">Abrir 2 Minutos ↗</a>';
    var hobbyExtra = '<button class="mini-btn ghost" type="button" data-action="change-hobby">Otra afición</button><button class="mini-btn ghost" type="button" data-action="go" data-tab="aficiones">Ver menú</button>';
    var mgmtExtra = '<button class="mini-btn ghost" type="button" data-action="change-management">Otra gestión</button>' + (mgmt.script ? '<button class="mini-btn ghost" type="button" data-action="go" data-tab="apoyo">Ver frase</button>' : '');
    var hobbyFb = day.done.hobby ? renderHobbyFeedback(day.hobbyId, true) : '';

    return '' +
      '<div class="section-head"><h2>Tus anclas de hoy</h2><span class="side">' + count + ' de 4 · sin prisa</span></div>' +
      '<div class="anchor-list">' +
        anchor('math', ANCHOR_META.math.icon, ANCHOR_META.math.title, ANCHOR_META.math.desc, mathExtra, '') +
        anchor('outside', ANCHOR_META.outside.icon, ANCHOR_META.outside.title, ANCHOR_META.outside.desc, '', '') +
        anchor('hobby', hobby.icon, 'Afición del día · ' + hobby.title, hobby.desc + ' (' + hobby.time + ')', hobbyExtra, hobbyFb) +
        anchor('management', mgmt.icon, 'Gestión valiente · ' + mgmt.title, mgmt.desc, mgmtExtra, '') +
      '</div>';
  }

  function renderTimerCard() {
    var status = timerStatus();
    var body;
    if (status === 'running') {
      body = '<div class="timer-body"><span class="timer-display" id="timer-display">' + remainingText() + '</span><button class="mini-btn" type="button" data-action="timer-stop">Terminar</button></div>' +
        '<p class="timer-desc" style="margin-top:8px">Cuando suene, párate aunque quieras seguir. Luego decides si ves otro bloque.</p>';
    } else if (status === 'done') {
      body = '<div class="timer-done">Se acabó el bloque de pantallas. Pausa de 10 min: toma agua, estírate y sal un momento. Si quieres seguir después, decides tú.</div>' +
        '<div class="tool-actions"><button class="mini-btn" type="button" data-action="timer-clear">Entendido</button></div>';
    } else {
      body = '<div class="timer-body">' +
        '<button class="mini-btn" type="button" data-action="timer-start" data-min="30">30 min</button>' +
        '<button class="mini-btn" type="button" data-action="timer-start" data-min="45">45 min</button>' +
        '<button class="mini-btn" type="button" data-action="timer-start" data-min="60">1 hora</button>' +
        '</div><p class="timer-desc" style="margin-top:8px">Elige un límite antes de darle play a la serie. La alarma suena dentro de la app; si cierras la app, usa la alarma del teléfono.</p>';
    }
    return '' +
      '<section class="card timer-card" aria-labelledby="timer-title">' +
        '<div class="timer-head"><span class="ico" aria-hidden="true">📺</span><div><h2 class="timer-title" id="timer-title">Ocio con hora</h2><p class="timer-desc">Las series no son el enemigo; quitarles el “solo un episodio más” sí ayuda.</p></div></div>' +
        body +
      '</section>';
  }

  function renderHome() {
    var key = todayKey();
    var day = ensureDay(key);
    var quote = quoteForDay(key);
    var name = state.settings.name || 'Daniel';
    var pulse = '';
    if (reminderDue()) {
      pulse = '<div class="reminder-strip" role="status"><span class="ico" aria-hidden="true">🕰️</span><div><strong>Tu recordatorio de las ' + esc(state.settings.reminderTime) + '</strong><span>Hoy solo necesitas un paso. Elige el más pequeño.</span></div></div>';
    }
    var content = '';
    if (day.minimalMode) {
      content = renderMinimalCard(day);
    } else {
      content = renderMinimalCard(day) + renderAnchors(day) + renderTimerCard();
    }
    return '' +
      '<section class="hero" aria-labelledby="hero-title">' +
        '<p class="hero-date">' + esc(formatLongDate(key)) + '</p>' +
        '<h1 id="hero-title">' + greeting() + ', ' + esc(name) + '.</h1>' +
        '<p class="hero-quote">' + esc(quote) + '</p>' +
        (state.settings.why ? '<p class="hero-why">' + esc(state.settings.why) + '</p>' : '') +
        renderWeekStrip() +
      '</section>' +
      renderMood(day) + pulse + content +
      '<p class="foot-note">Un paso cuenta. Si hoy no sale, mañana continúas donde ibas. 🌿</p>';
  }

  /* ============================================================
     RENDER: AFICIONES
     ============================================================ */

  function renderHobbies() {
    var today = ensureDay(todayKey());
    var triedCount = Object.keys(state.triedHobbies).length;
    var filters = [['all', 'Todas']].concat(CATEGORY_ORDER.map(function (k) { return [k, CATEGORIES[k].icon + ' ' + CATEGORIES[k].name]; }));
    var filterHtml = filters.map(function (f) {
      return '<button class="filter-chip" type="button" data-action="filter-hobby" data-filter="' + f[0] + '" aria-pressed="' + (ui.hobbyFilter === f[0]) + '">' + f[1] + '</button>';
    }).join('');
    var list = HOBBIES.filter(function (h) { return ui.hobbyFilter === 'all' || h.cat === ui.hobbyFilter; });
    var cards = list.map(function (h) {
      var isToday = today.hobbyId === h.id;
      var fb = state.hobbyFeedback[h.id] || '';
      var tried = !!state.triedHobbies[h.id];
      var badges = '';
      if (isToday) badges += '<span class="badge today">✦ La de hoy</span>';
      if (tried) badges += '<span class="badge tried">Ya probada</span>';
      if (fb === 'bored') badges += '<span class="badge bored">Te aburrió</span>';
      return '' +
        '<article class="hobby-card' + (isToday ? ' selected' : '') + (fb === 'bored' ? ' bored' : '') + '">' +
          '<div class="hobby-head">' +
            '<span class="hobby-ico" aria-hidden="true">' + h.icon + '</span>' +
            '<div class="hobby-copy">' +
              '<h3 class="hobby-title">' + esc(h.title) + '</h3>' +
              '<div class="hobby-meta"><span>' + esc(CATEGORIES[h.cat].icon + ' ' + CATEGORIES[h.cat].name) + '</span><span>·</span><span>' + esc(h.time) + '</span>' + badges + '</div>' +
            '</div>' +
          '</div>' +
          '<p class="hobby-desc">' + esc(h.desc) + '</p>' +
          '<div class="hobby-actions">' +
            '<button class="mini-btn' + (isToday ? '' : ' primary') + '" type="button" data-action="select-hobby" data-id="' + h.id + '"' + (isToday ? ' disabled' : '') + '>' + (isToday ? 'Es la de hoy' : 'Elegir para hoy') + '</button>' +
          '</div>' +
          renderHobbyFeedback(h.id, false) +
        '</article>';
    }).join('');
    return '' +
      '<h1 class="page-title">Aficiones</h1>' +
      '<p class="page-sub">No tienes que quedarte con una ni encontrar tu pasión hoy. Prueba, cámbiala si te aburre y repite la que te atrape. Has probado <strong>' + triedCount + ' de ' + HOBBIES.length + '</strong>.</p>' +
      '<div class="random-card card">' +
        '<div class="random-copy"><strong>¿No sabes cuál?</strong><span>Te elijo una al azar, sin compromiso.</span></div>' +
        '<button class="mini-btn primary" type="button" data-action="random-hobby">🎲 Sorpréndeme</button>' +
      '</div>' +
      '<div class="filter-row" aria-label="Filtrar aficiones">' + filterHtml + '</div>' +
      '<div class="hobby-list">' + cards + '</div>';
  }

  /* ============================================================
     RENDER: DIARIO
     ============================================================ */

  function renderMoodRow(day) {
    return MOODS.map(function (m) {
      return '<button class="mood-btn" type="button" data-action="set-mood" data-mood="' + m.value + '" aria-pressed="' + (day.mood === m.value) + '" aria-label="' + esc(m.label) + '"><span class="face" aria-hidden="true">' + m.face + '</span><span class="m-label">' + m.label + '</span></button>';
    }).join('');
  }

  function renderDiary() {
    var key = todayKey();
    var day = ensureDay(key);
    var energy = [1, 2, 3, 4, 5].map(function (n) {
      return '<button class="energy-btn" type="button" data-action="set-energy" data-energy="' + n + '" aria-pressed="' + (day.energy === n) + '" aria-label="Energía ' + n + ' de 5">' + n + '</button>';
    }).join('');
    var past = Object.keys(state.days).filter(function (k) {
      if (k >= key) return false;
      var d = state.days[k];
      return d && d.diary && (d.diary.helped || d.diary.need || d.diary.note);
    }).sort().reverse().slice(0, 12);
    var entries = past.map(function (k) {
      var d = state.days[k];
      var mood = MOODS.filter(function (m) { return m.value === d.mood; })[0];
      return '' +
        '<article class="diary-entry">' +
          '<div class="diary-entry-head"><span class="diary-entry-date">' + esc(formatShortDate(k)) + '</span><span class="diary-entry-mood">' + (mood ? mood.face + ' ' + esc(mood.label) + ' · ' : '') + 'energía ' + esc(d.energy || '—') + '/5</span></div>' +
          (d.diary.helped ? '<p><b>Me ayudó:</b> ' + esc(d.diary.helped) + '</p>' : '') +
          (d.diary.need ? '<p><b>Necesito mañana:</b> ' + esc(d.diary.need) + '</p>' : '') +
          (d.diary.note ? '<p>' + esc(d.diary.note) + '</p>' : '') +
        '</article>';
    }).join('');
    return '' +
      '<h1 class="page-title">Diario</h1>' +
      '<p class="page-sub">Dos minutos para escucharte. No es para calificarte; es para saber cómo estás y qué necesitas.</p>' +
      '<section class="card diary-card">' +
        '<span class="prompt-label">¿Cómo te sientes hoy?</span>' +
        '<div class="mood-row">' + renderMoodRow(day) + '</div>' +
        '<span class="prompt-label" style="margin-top:14px; display:block">Energía <span class="prompt-help">(1 = poca, 5 = mucha)</span></span>' +
        '<div class="energy-row" id="diary-energy" role="group" aria-label="Energía de hoy">' + energy + '</div>' +
        '<label class="prompt-label" for="diary-helped">¿Qué hice hoy que me ayudó?</label>' +
        '<textarea class="input" id="diary-helped" maxlength="2000" placeholder="Aunque sea pequeño: salí, respiré, estudié, pedí ayuda…">' + esc(day.diary.helped) + '</textarea>' +
        '<label class="prompt-label" for="diary-need">¿Qué necesito mañana?</label>' +
        '<textarea class="input" id="diary-need" maxlength="2000" placeholder="Una cosa concreta y amable contigo.">' + esc(day.diary.need) + '</textarea>' +
        '<label class="prompt-label" for="diary-note">Una nota libre <span class="prompt-help">(opcional)</span></label>' +
        '<textarea class="input" id="diary-note" maxlength="2000" placeholder="Lo que quieras soltar aquí.">' + esc(day.diary.note) + '</textarea>' +
        '<div class="diary-actions"><button class="save-btn" type="button" data-action="diary-save">Guardar</button><span class="autosave-note">Se guarda solo en este teléfono.</span></div>' +
      '</section>' +
      '<div class="section-head"><h2>Días anteriores</h2><span class="side">' + past.length + '</span></div>' +
      (entries || '<div class="card empty-card"><span class="big" aria-hidden="true">📖</span>Cuando escribas algo hoy, aquí verás tus días anteriores.</div>');
  }

  /* ============================================================
     RENDER: APOYO
     ============================================================ */

  function renderBreathCard() {
    var text = breathState.done ? 'Muy bien. Un minuto para ti.' : (breathState.running ? '' : 'Respira con calma: 4 segundos inhalas, 6 exhalas.');
    var circleText = breathState.running ? (breathState.phase === 'inhale' ? 'Inhala' : 'Exhala') : '🌿';
    var cls = 'breath-circle' + (breathState.running ? ' ' + (breathState.phase === 'inhale' ? 'inhale' : 'exhale') : '');
    return '' +
      '<section class="card tool-card" aria-labelledby="breath-title">' +
        '<h2 id="breath-title">🌬️ Respiración 4–6</h2>' +
        '<p>Para cuando la cabeza va muy rápido. Cuatro ciclos: inhala 4 segundos, exhala 6. No tienes que hacerlo perfecto.</p>' +
        '<div class="breath-stage">' +
          '<div class="' + cls + '" id="breath-circle" aria-hidden="true">' + circleText + '</div>' +
          '<div class="breath-text" id="breath-text" aria-live="polite">' + esc(text) + '</div>' +
        '</div>' +
        '<div class="tool-actions">' +
          (breathState.running
            ? '<button class="btn-soft" type="button" data-action="breath-stop">Detener</button>'
            : '<button class="btn-soft primary" type="button" data-action="breath-start">' + (breathState.done ? 'Otra vez' : 'Empezar') + '</button>') +
        '</div>' +
      '</section>';
  }

  function renderGroundingCard() {
    var inner;
    if (groundStep < 0) {
      inner = '<p>Cuando te sientas desconectado o ansioso, ancla tu atención en lo que tienes alrededor.</p><div class="tool-actions"><button class="btn-soft primary" type="button" data-action="ground-start">Empezar 5-4-3-2-1</button></div>';
    } else if (groundStep >= GROUNDING_STEPS.length) {
      inner = '<div class="grounding-step"><strong>Listo.</strong>Estás aquí, en este momento. No tienes que resolver nada más ahora.</div><div class="tool-actions"><button class="btn-soft" type="button" data-action="ground-reset">Volver a empezar</button></div>';
    } else {
      var step = GROUNDING_STEPS[groundStep];
      inner = '<div class="grounding-step"><strong>' + step.n + ' · ' + esc(step.title) + '</strong>' + esc(step.prompt) + '</div>' +
        '<div class="tool-actions"><button class="btn-soft primary" type="button" data-action="ground-next">' + (groundStep === GROUNDING_STEPS.length - 1 ? 'Terminar' : 'Siguiente') + '</button><span class="autosave-note">' + (groundStep + 1) + ' de ' + GROUNDING_STEPS.length + '</span></div>';
    }
    return '' +
      '<section class="card tool-card" aria-labelledby="ground-title">' +
        '<h2 id="ground-title">🪨 Anclaje 5-4-3-2-1</h2>' + inner +
      '</section>';
  }

  function renderScripts() {
    return Object.keys(SCRIPTS).map(function (key) {
      var s = SCRIPTS[key];
      return '' +
        '<div class="script-card">' +
          '<h3>' + esc(s.title) + '</h3>' +
          '<p class="script-text">«' + esc(s.text) + '»</p>' +
          '<div class="script-row"><span class="autosave-note">Puedes cambiarlo con tus palabras.</span><button class="mini-btn" type="button" data-action="copy-script" data-script="' + key + '">Copiar</button></div>' +
        '</div>';
    }).join('');
  }

  function renderSupport() {
    return '' +
      '<h1 class="page-title">Apoyo</h1>' +
      '<p class="page-sub">Herramientas para cuando la cabeza no para o el cuerpo pide calma. No sustituyen terapia; son un apoyo pequeño para ahora.</p>' +
      renderBreathCard() +
      renderGroundingCard() +
      '<section class="card tool-card" aria-labelledby="scripts-title">' +
        '<h2 id="scripts-title">💬 Frases para lo que da pena</h2>' +
        '<p>No tienes que improvisar ni contar tu vida. Copia, ajusta y envía cuando estés listo.</p>' +
        renderScripts() +
      '</section>' +
      '<section class="card tool-card help-card" aria-labelledby="help-title">' +
        '<h2 id="help-title">🫂 Si necesitas hablar con alguien</h2>' +
        '<p>No tienes que poder solo. Si estás en crisis o piensas en hacerte daño, llama; no hace falta que sea una emergencia “grave” para pedir ayuda.</p>' +
        '<div class="help-links">' +
          '<a class="help-link" href="tel:8009112000">📞 Línea de la Vida · 800 911 2000</a>' +
          '<a class="help-link" href="tel:911">🚨 Emergencias · 911</a>' +
        '</div>' +
        '<p class="help-note">La Línea de la Vida es gratuita y atiende las 24 horas en México. Si tienes IMSS, también puedes pedir orientación en tu clínica; si no, pregunta en el DIF de tu municipio o en una universidad con clínica de psicología. Pedir ayuda no es debilidad.</p>' +
      '</section>';
  }

  /* ============================================================
     RENDER: AJUSTES
     ============================================================ */

  function renderSettings() {
    return '' +
      '<h1 class="page-title">Ajustes</h1>' +
      '<p class="page-sub">La app es tuya. Puedes cambiar cómo te habla, el recordatorio y llevarte tus datos.</p>' +
      '<section class="card settings-card">' +
        '<h2>Tu nombre y tu porqué</h2>' +
        '<label class="field-label" for="set-name">¿Cómo quieres que te hable?</label>' +
        '<input class="input" id="set-name" type="text" maxlength="30" value="' + esc(state.settings.name) + '">' +
        '<label class="field-label" for="set-why">Tu porqué <span class="prompt-help">(aparece en Hoy)</span></label>' +
        '<textarea class="input" id="set-why" maxlength="280" placeholder="¿Para qué quieres construir tus días?">' + esc(state.settings.why) + '</textarea>' +
        '<p class="field-help">Puede ser tan simple como “quiero sentirme más tranquilo conmigo” o “quiero construir algo mío”.</p>' +
        '<div class="settings-actions"><button class="btn-soft primary" type="button" data-action="save-settings">Guardar cambios</button></div>' +
      '</section>' +
      '<section class="card settings-card">' +
        '<h2>Recordatorio suave</h2>' +
        '<label class="field-label" for="set-reminder">Hora del recordatorio</label>' +
        '<input class="input" id="set-reminder" type="time" value="' + esc(state.settings.reminderTime) + '">' +
        '<p class="field-help">Por ahora el recordatorio aparece al abrir la app (y se actualiza si la dejas abierta). Para que suene con la app cerrada, pon una alarma en el Reloj del teléfono con el nombre “Paso a Paso”.</p>' +
        '<div class="settings-actions"><button class="btn-soft" type="button" data-action="save-settings">Guardar recordatorio</button></div>' +
      '</section>' +
      '<section class="card settings-card">' +
        '<h2>Tus datos</h2>' +
        '<div class="settings-row"><div class="settings-row-copy"><strong>Todo se queda en tu teléfono</strong><span>Sin cuentas, sin anuncios, sin servidores. Si borras los datos de la app o cambias de teléfono, exporta antes tu respaldo.</span></div></div>' +
        '<div class="settings-actions">' +
          '<button class="btn-soft" type="button" data-action="export-data">⬇️ Exportar respaldo</button>' +
          '<button class="btn-soft" type="button" data-action="import-data">⬆️ Importar respaldo</button>' +
          '<button class="btn-soft primary" type="button" data-action="install-app" data-install' + (deferredPrompt ? '' : ' hidden') + '>📲 Instalar app</button>' +
          '<a class="btn-soft" href="./update.html" style="text-decoration:none; display:inline-flex; align-items:center">↻ Actualizar app</a>' +
        '</div>' +
        '<p class="field-help">Para instalar en Chrome Android: menú ⋮ → Instalar app o Agregar a pantalla principal.</p>' +
      '</section>' +
      '<section class="card settings-card">' +
        '<h2>Empezar de nuevo</h2>' +
        '<p class="field-help">Borra tus anclas, aficiones, diario y ajustes de este teléfono. No se puede deshacer.</p>' +
        '<div class="settings-actions"><button class="btn-soft danger" type="button" data-action="reset-data">Borrar todos mis datos</button></div>' +
      '</section>' +
      '<p class="version">Paso a Paso · versión ' + APP_VERSION + '<br>Hecha para acompañarte, no para exigirte.</p>';
  }

  function renderBottomNav() {
    var tabs = [
      ['hoy', '🏠', 'Hoy'],
      ['aficiones', '🎨', 'Aficiones'],
      ['diario', '📝', 'Diario'],
      ['apoyo', '🌿', 'Apoyo']
    ];
    return '<nav class="bottom-nav" aria-label="Navegación principal">' +
      tabs.map(function (t) {
        return '<a class="nav-item" href="#' + t[0] + '"' + (ui.tab === t[0] ? ' aria-current="page"' : '') + '><span class="nav-ico" aria-hidden="true">' + t[1] + '</span><span>' + t[2] + '</span></a>';
      }).join('') +
      '</nav>';
  }

  function renderWelcome() {
    if (state.settings.seenWelcome) return '';
    return '' +
      '<div class="welcome-overlay" role="dialog" aria-modal="true" aria-labelledby="welcome-title">' +
        '<div class="welcome-card">' +
          '<div class="welcome-leaf" aria-hidden="true">🌿</div>' +
          '<h2 id="welcome-title">Hola, ' + esc(state.settings.name) + '. Esto no es una app para exigirte.</h2>' +
          '<p>Es un lugar para recordarte que un paso cuenta, incluso los días en que todo pesa.</p>' +
          '<ul class="welcome-list">' +
            '<li><span class="w-ico" aria-hidden="true">🪜</span><span><b>Sin rachas perfectas:</b> si un día no haces nada, al siguiente continúas; no reinicias.</span></li>' +
            '<li><span class="w-ico" aria-hidden="true">🎨</span><span><b>Aficiones para cambiar:</b> si una te aburre, la cambias. No tienes que encontrar tu pasión hoy.</span></li>' +
            '<li><span class="w-ico" aria-hidden="true">🫶</span><span><b>Calma y diario:</b> herramientas para cuando la cabeza no para. No sustituyen terapia.</span></li>' +
          '</ul>' +
          '<button class="save-btn" type="button" data-action="welcome-start">Empezar con un paso</button>' +
          '<p class="welcome-small">Todo se guarda solo en este teléfono. Sin cuentas ni anuncios.</p>' +
        '</div>' +
      '</div>';
  }

  /* ============================================================
     RENDER: PRINCIPAL
     ============================================================ */

  var TAB_TITLES = { hoy: 'Hoy', aficiones: 'Aficiones', diario: 'Diario', apoyo: 'Apoyo', ajustes: 'Ajustes' };

  function tabFromHash() {
    var h = (location.hash || '').replace('#', '');
    return TAB_TITLES[h] ? h : 'hoy';
  }

  function render() {
    var app = document.getElementById('app');
    if (!app) return;
    ensureDay(todayKey());
    saveState();
    var content = '';
    if (ui.tab === 'hoy') content = renderHome();
    else if (ui.tab === 'aficiones') content = renderHobbies();
    else if (ui.tab === 'diario') content = renderDiary();
    else if (ui.tab === 'apoyo') content = renderSupport();
    else if (ui.tab === 'ajustes') content = renderSettings();
    app.innerHTML = renderTopbar(ui.tab === 'ajustes') + content + (ui.tab === 'ajustes' ? '' : renderBottomNav());
    var welcomeRoot = document.getElementById('welcomeRoot');
    if (welcomeRoot) welcomeRoot.innerHTML = renderWelcome();
    ensureTimerTicker();
    if (ui.tab === 'apoyo' && breathState.running) applyBreathUI();
    if (ui.tab === 'hoy' && window.scrollY > 0 && false) { /* no scroll reset en interacciones */ }
  }

  function go(tab) {
    if (!TAB_TITLES[tab]) tab = 'hoy';
    if (location.hash === '#' + tab) {
      ui.tab = tab;
      render();
      window.scrollTo(0, 0);
    } else {
      location.hash = tab;
    }
  }

  /* ============================================================
     ACCIONES
     ============================================================ */

  function toggleAnchor(key) {
    if (ANCHOR_KEYS.indexOf(key) === -1) return;
    var day = ensureDay(todayKey());
    day.done[key] = !day.done[key];
    if (day.done[key]) {
      if (key === 'hobby') state.triedHobbies[day.hobbyId] = true;
      if (key === 'management') state.managementDone[day.managementId] = true;
    }
    saveState();
    render();
    var msg;
    if (day.done[key]) {
      var all = ANCHOR_KEYS.every(function (k) { return day.done[k]; });
      if (all) msg = 'Día completo. Ya puedes descansar sin culpa.';
      else if (key === 'math') msg = 'Hecho. 20 minutos y a otra cosa.';
      else if (key === 'outside') msg = 'Saliste. Eso también es avanzar.';
      else if (key === 'hobby') msg = 'Afición probada. ¿Te gustó? Puedes cambiarla mañana.';
      else msg = 'Gestión hecha. No tenía que ser perfecto.';
      toast(msg);
      buzz(25);
    } else {
      toast('Desmarcado. Puedes volver a marcar cuando quieras.');
    }
  }

  function handleHobbyFeedback(id, value) {
    if (!getHobby(id) || ['like', 'meh', 'bored'].indexOf(value) === -1) return;
    var cur = state.hobbyFeedback[id];
    if (cur === value) delete state.hobbyFeedback[id];
    else state.hobbyFeedback[id] = value;
    var day = ensureDay(todayKey());
    var msg = '';
    if (state.hobbyFeedback[id] === 'bored' && day.hobbyId === id && !day.done.hobby) {
      var old = getHobby(id);
      day.hobbyId = randomHobby(id);
      msg = 'Anotado. Te cambié la afición de hoy por otra; puedes cambiarla otra vez si quieres.';
    } else if (state.hobbyFeedback[id] === 'bored') {
      msg = 'Anotado. Para la próxima te sugeriré otras aficiones.';
    } else if (state.hobbyFeedback[id] === 'like') {
      msg = 'Anotado: te gustó. Puedes repetirla cuando quieras.';
    } else if (state.hobbyFeedback[id] === 'meh') {
      msg = 'Anotado. Ni bien ni mal; puedes probar otra.';
    } else {
      msg = 'Quité tu calificación.';
    }
    saveState();
    render();
    toast(msg);
  }

  function saveDiaryFromDom() {
    var day = ensureDay(todayKey());
    var helped = document.getElementById('diary-helped');
    var need = document.getElementById('diary-need');
    var note = document.getElementById('diary-note');
    if (helped) day.diary.helped = helped.value.slice(0, 2000);
    if (need) day.diary.need = need.value.slice(0, 2000);
    if (note) day.diary.note = note.value.slice(0, 2000);
    saveState();
  }

  function copyScript(key) {
    var s = SCRIPTS[key];
    if (!s) return;
    function done() { toast('Copiado. Puedes pegarlo y ajustarlo a tu manera.'); }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = s.text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove(); done();
      } catch (e) { toast('No pude copiar automáticamente. Mantén presionado el texto para copiarlo.'); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(s.text).then(done).catch(fallback);
    } else fallback();
  }

  function exportData() {
    try {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'paso-a-paso-respaldo-' + todayKey() + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 800);
      toast('Respaldo descargado. Guárdalo donde no se pierda.');
    } catch (e) { toast('No pude exportar. Intenta desde Chrome.'); }
  }

  function handleImportFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !parsed.days || typeof parsed.days !== 'object') {
          toast('Ese archivo no parece un respaldo de Paso a Paso.');
          return;
        }
        if (!confirm('¿Importar este respaldo? Reemplazará los datos actuales de la app.')) return;
        state = normalizeState(parsed);
        state.settings.seenWelcome = true;
        saveState();
        ensureDay(todayKey());
        saveState();
        render();
        toast('Respaldo importado. Tus datos están de vuelta.');
      } catch (e) {
        toast('No pude leer el archivo. Revisa que sea un JSON de respaldo.');
      }
    };
    reader.readAsText(file);
  }

  function resetData() {
    if (!confirm('¿Borrar todos tus anclas, aficiones, diario y ajustes de este teléfono? Esto no se puede deshacer.')) return;
    var keepName = state.settings.name;
    state = defaultState();
    state.settings.name = keepName;
    state.settings.seenWelcome = true;
    clearTimerTicker();
    stopBreath(true);
    groundStep = -1;
    saveState();
    ensureDay(todayKey());
    saveState();
    go('hoy');
    render();
    toast('Listo. Empezamos de nuevo, con calma.');
  }

  function installApp() {
    if (!deferredPrompt) {
      toast('Usa el menú ⋮ de Chrome → Instalar app o Agregar a pantalla principal.');
      return;
    }
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    promptEvent.prompt();
    promptEvent.userChoice.then(function () {
      toast('Si aceptaste, ya puedes abrir Paso a Paso desde tu pantalla de inicio.');
      render();
    }).catch(function () { });
  }

  /* ============================================================
     EVENTOS
     ============================================================ */

  function handleAction(el) {
    var action = el.getAttribute('data-action');
    var day, key, id, val;
    if (action === 'go') { go(el.getAttribute('data-tab')); return; }
    if (action === 'welcome-start') { state.settings.seenWelcome = true; saveState(); render(); return; }
    if (action === 'set-mood') {
      day = ensureDay(todayKey());
      val = Number(el.getAttribute('data-mood'));
      day.mood = day.mood === val ? null : val;
      saveState(); render(); return;
    }
    if (action === 'set-energy') {
      day = ensureDay(todayKey());
      val = Number(el.getAttribute('data-energy'));
      day.energy = day.energy === val ? null : val;
      saveState(); render(); return;
    }
    if (action === 'toggle-anchor') { toggleAnchor(el.getAttribute('data-key')); return; }
    if (action === 'minimal-mode') {
      day = ensureDay(todayKey()); day.minimalMode = true; saveState(); render(); return;
    }
    if (action === 'minimal-off') {
      day = ensureDay(todayKey()); day.minimalMode = false; saveState(); render(); return;
    }
    if (action === 'do-minimal') {
      day = ensureDay(todayKey());
      id = el.getAttribute('data-step');
      if (!MINIMAL_STEPS.some(function (s) { return s.id === id; })) return;
      day.minimalDone = true; day.minimalStep = id; day.minimalMode = true;
      saveState(); render();
      toast(id === 'line' ? 'Hoy ya cuenta. Si quieres, escribe esa línea en Diario.' : 'Hoy ya cuenta. Un paso es un paso.');
      buzz(25); return;
    }
    if (action === 'change-hobby' || action === 'random-hobby') {
      day = ensureDay(todayKey());
      var oldId = day.hobbyId;
      var newId = randomHobby(oldId);
      day.hobbyId = newId;
      if (newId !== oldId && day.done.hobby) day.done.hobby = false;
      saveState(); render();
      toast('Nueva afición para hoy: ' + getHobby(day.hobbyId).title + '.');
      if (ui.tab === 'hoy') { /* se queda en Hoy */ } return;
    }
    if (action === 'select-hobby') {
      day = ensureDay(todayKey());
      id = el.getAttribute('data-id');
      if (!getHobby(id)) return;
      if (day.hobbyId !== id && day.done.hobby) day.done.hobby = false;
      day.hobbyId = id; saveState(); render();
      toast('Elegida para hoy: ' + getHobby(id).title + '.');
      return;
    }
    if (action === 'filter-hobby') { ui.hobbyFilter = el.getAttribute('data-filter') || 'all'; render(); return; }
    if (action === 'hobby-feedback') { handleHobbyFeedback(el.getAttribute('data-id'), el.getAttribute('data-value')); return; }
    if (action === 'change-management') {
      day = ensureDay(todayKey());
      var oldMgmt = day.managementId;
      day.managementId = nextManagement(oldMgmt);
      if (day.managementId !== oldMgmt && day.done.management) day.done.management = false;
      saveState(); render();
      toast('Otra gestión para hoy. Elige la que te pese menos.');
      return;
    }
    if (action === 'timer-start') { startTimer(Number(el.getAttribute('data-min')) || 30); return; }
    if (action === 'timer-stop') { stopTimer(); return; }
    if (action === 'timer-clear') {
      state.timer = null; clearTimerTicker(); saveState(); render();
      toast('Listo. Tú decides cuándo y cuánto.'); return;
    }
    if (action === 'diary-save') {
      saveDiaryFromDom(); render(); toast('Guardado. Gracias por escucharte.'); return;
    }
    if (action === 'breath-start') { startBreath(); return; }
    if (action === 'breath-stop') { stopBreath(); return; }
    if (action === 'ground-start') { groundStep = 0; render(); return; }
    if (action === 'ground-next') { groundStep = Math.min(GROUNDING_STEPS.length, groundStep + 1); render(); return; }
    if (action === 'ground-reset') { groundStep = -1; render(); return; }
    if (action === 'copy-script') { copyScript(el.getAttribute('data-script')); return; }
    if (action === 'save-settings') {
      var nameEl = document.getElementById('set-name');
      var whyEl = document.getElementById('set-why');
      var remEl = document.getElementById('set-reminder');
      state.settings.name = (nameEl && nameEl.value.trim()) ? nameEl.value.trim().slice(0, 30) : 'Daniel';
      state.settings.why = whyEl ? whyEl.value.slice(0, 280) : '';
      state.settings.reminderTime = (remEl && /^\d{2}:\d{2}$/.test(remEl.value)) ? remEl.value : '09:00';
      saveState(); render(); toast('Cambios guardados.'); return;
    }
    if (action === 'export-data') { exportData(); return; }
    if (action === 'import-data') {
      var input = document.getElementById('importFile');
      if (input) { input.value = ''; input.click(); }
      return;
    }
    if (action === 'install-app') { installApp(); return; }
    if (action === 'reset-data') { resetData(); return; }
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
      if (el) {
        e.preventDefault();
        handleAction(el);
        return;
      }
      var nav = e.target && e.target.closest ? e.target.closest('a.nav-item') : null;
      if (nav) { /* deja que el hash cambie; el listener de hashchange renderiza */ }
    });

    document.addEventListener('input', function (e) {
      var el = e.target;
      if (!el || !el.id) return;
      if (el.id === 'diary-helped' || el.id === 'diary-need' || el.id === 'diary-note') {
        var day = ensureDay(todayKey());
        day.diary[el.id.replace('diary-', '')] = el.value.slice(0, 2000);
        saveState();
      }
    });

    window.addEventListener('hashchange', function () {
      var newTab = tabFromHash();
      if (ui.tab === 'apoyo' && newTab !== 'apoyo') {
        clearBreathInterval();
        breathState = { running: false, done: false, phase: 'inhale', left: 4, cycles: 0, interval: null };
      }
      if (newTab !== 'apoyo') groundStep = -1;
      ui.tab = newTab;
      render();
      window.scrollTo(0, 0);
    });

    var importInput = document.getElementById('importFile');
    if (importInput) importInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      handleImportFile(file);
    });

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      var btn = document.querySelector('[data-install]');
      if (btn) btn.hidden = false;
    });

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      toast('¡Instalada! Ya puedes abrir Paso a Paso desde tu pantalla de inicio.');
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        if (swReg) swReg.update().catch(function () { });
        if (ui.tab === 'hoy' && state.timer && !state.timer.done && Date.now() >= state.timer.endAt) render();
        ensureTimerTicker();
      }
    });
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    var hadController = !!navigator.serviceWorker.controller;
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (hadController && !reloading) {
        reloading = true;
        window.location.reload();
      }
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        swReg = reg;
        reg.update().catch(function () { });
      }).catch(function () { });
    });
  }

  function init() {
    ui.tab = tabFromHash();
    if (!location.hash) {
      try { history.replaceState(null, '', '#hoy'); } catch (e) { }
    }
    ensureDay(todayKey());
    saveState();
    bindEvents();
    render();
    ensureTimerTicker();
    registerSW();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
