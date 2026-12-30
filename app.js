import { leerPreguntas, crearTest, opciones, nota, formatoNota, bloques } from './logica.js';

const app = document.getElementById('app');
const TODO = 'Toda la Constitución';
const CLAVE = 'test-constitucion:';
let banco = [];
let test = null; // { nombre, repaso, clave, preguntas, i, aciertos, fallos: [{ p, elegida }] }
let instalar = null;

// El almacenamiento puede estar bloqueado; la app funciona igual, sin guardar.
const guardado = {
  leer(k) { try { return JSON.parse(localStorage.getItem(CLAVE + k)); } catch { return null; } },
  poner(k, v) { try { localStorage.setItem(CLAVE + k, JSON.stringify(v)); } catch { /* sin guardar */ } },
  quitar(k) { try { localStorage.removeItem(CLAVE + k); } catch { /* sin guardar */ } },
};

// Crea elementos con textContent, así el texto de las preguntas nunca se interpreta como HTML.
function el(tag, props = {}, ...hijos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k in e) e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...hijos.filter((h) => h !== null && h !== undefined));
  return e;
}
const boton = (texto, onclick, className = '') => el('button', { type: 'button', onclick, className }, texto);

function mostrar(...hijos) {
  app.replaceChildren(...hijos.filter(Boolean));
  window.scrollTo(0, 0);
}
const enfocar = (e, opciones) => e.focus(opciones);
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

function guardarTest() {
  guardado.poner('en-curso', {
    ...test,
    preguntas: test.preguntas.map((p) => p.pregunta),
    fallos: test.fallos.map((f) => ({ p: f.p.pregunta, elegida: f.elegida })),
  });
}

function recuperarTest() {
  const t = guardado.leer('en-curso');
  if (!t) return null;
  try {
    const buscar = (texto) => {
      const p = banco.find((x) => x.pregunta === texto);
      if (!p) throw new Error('la pregunta ya no existe');
      return p;
    };
    return { ...t, preguntas: t.preguntas.map(buscar), fallos: t.fallos.map((f) => ({ ...f, p: buscar(f.p) })) };
  } catch {
    guardado.quitar('en-curso');
    return null;
  }
}

function empezar(preguntas, nombre, clave) {
  test = { nombre, clave, repaso: !clave, preguntas, i: 0, aciertos: 0, fallos: [] };
  verPregunta();
}

function inicio() {
  const pendiente = recuperarTest();
  const ultimo = guardado.leer('eleccion') ?? { bloque: '', cantidad: 10 };
  const nombres = bloques(banco);
  if (!nombres.includes(ultimo.bloque)) ultimo.bloque = '';

  const select = el('select', { id: 'bloque' },
    el('option', { value: '' }, `${TODO} (${banco.length})`),
    ...nombres.map((b) => el('option', { value: b }, `${b} (${banco.filter((p) => p.bloque === b).length})`)));
  select.value = ultimo.bloque;

  const radios = [10, 25, 50, 0].map((n) => el('label', {},
    el('input', { type: 'radio', name: 'cantidad', value: String(n), checked: n === ultimo.cantidad }),
    el('span', {}, n ? String(n) : 'Todas')));
  const info = el('p', { className: 'suave pequeno', role: 'status' });
  const eleccion = () => ({ bloque: select.value, cantidad: Number(form.elements.cantidad.value) });
  const clave = ({ bloque, cantidad }) => `mejor:${bloque || 'todo'}:${cantidad}`;

  const form = el('form', {
    onchange: actualizar,
    onsubmit(ev) {
      ev.preventDefault();
      const e = eleccion();
      guardado.poner('eleccion', e);
      empezar(crearTest(banco, e), e.bloque || TODO, clave(e));
    },
  },
  el('div', {}, el('label', { htmlFor: 'bloque', className: 'titulo' }, 'Qué quieres practicar'), select),
  el('fieldset', {}, el('legend', {}, 'Número de preguntas'), el('div', { className: 'cantidades' }, ...radios)),
  info,
  el('button', { type: 'submit', className: 'principal' }, 'Empezar test'));

  function actualizar() {
    const e = eleccion();
    const total = crearTest(banco, e).length;
    const mejor = guardado.leer(clave(e));
    info.textContent = `Harás ${plural(total, 'pregunta', 'preguntas')}. ` +
      (mejor === null ? 'Aún no tienes nota en este test.' : `Tu mejor nota en este test: ${formatoNota(mejor)}.`);
  }
  actualizar();

  const respondidas = pendiente?.i;
  const titulo = el('h1', { tabIndex: -1 }, 'Test de la Constitución Española');
  mostrar(
    titulo,
    el('p', { className: 'suave entrada' }, `${banco.length} preguntas sobre los 169 artículos, el preámbulo y las disposiciones.`),
    pendiente && el('section', { className: 'continuar' },
      el('p', {}, `Tienes un test a medias: ${pendiente.nombre}, ${respondidas} de ${pendiente.preguntas.length} respondidas.`),
      boton('Continuar', () => { test = pendiente; verPregunta(); }, 'principal')),
    form,
    pie(),
  );
}

function pie() {
  const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return el('footer', { className: 'pie suave pequeno acciones' },
    !instalada && instalar ? boton('Instalar la aplicación', async () => {
      const aviso = instalar;
      instalar = null;
      await aviso.prompt();
      inicio();
    }) : null,
    !instalada && ios ? el('p', {}, 'Para instalarla: abre esta página en Safari, pulsa Compartir y elige «Añadir a pantalla de inicio».') : null,
    el('p', {}, 'Preguntas según el texto vigente tras la reforma del artículo 69.3 (BOE de 20 de mayo de 2026). Es material de estudio, sin valor oficial.'));
}

function verPregunta() {
  if (test.i >= test.preguntas.length) { resultado(); return; }
  const p = test.preguntas[test.i];
  const total = test.preguntas.length;
  const ultima = test.i === total - 1;

  const correccion = el('div', { className: 'correccion', role: 'status' });
  const siguiente = boton(ultima ? 'Ver resultado' : 'Siguiente', verPregunta, 'principal');
  siguiente.hidden = true;
  const avance = el('progress', { max: total, value: test.i, 'aria-label': 'Preguntas respondidas' });

  const botones = opciones(p).map((texto, n) => {
    const letra = el('span', { className: 'letra' }, 'ABCD'[n]);
    const b = el('button', { type: 'button', className: 'opcion' }, letra, el('span', {}, texto));
    b.onclick = () => responder(texto);
    return { b, letra, texto };
  });

  function responder(elegida) {
    const acierto = elegida === p.correcta;
    for (const { b, letra, texto } of botones) {
      b.disabled = true;
      if (texto === p.correcta) { b.classList.add('bien'); letra.textContent = '✓'; }
      else if (texto === elegida) { b.classList.add('mal'); letra.textContent = '✗'; }
    }
    if (acierto) test.aciertos++; else test.fallos.push({ p, elegida });
    test.i++;
    guardarTest();
    avance.value = test.i;
    correccion.append(
      el('strong', { className: acierto ? 'bien-texto' : 'mal-texto' }, acierto ? 'Correcto' : `Incorrecto. Era: ${p.correcta}`),
      el('p', {}, p.explicacion));
    siguiente.hidden = false;
    enfocar(siguiente, { preventScroll: true });
    siguiente.scrollIntoView({ block: 'nearest' });
  }

  const enunciado = el('h2', { className: 'pregunta', tabIndex: -1 }, p.pregunta);
  mostrar(
    el('div', { className: 'barra' },
      el('span', { className: 'suave' }, `Pregunta ${test.i + 1} de ${total}`),
      boton('Salir', inicio, 'enlace')),
    avance,
    el('p', { className: 'suave pequeno' }, p.bloque),
    enunciado,
    el('div', { className: 'opciones' }, ...botones.map((x) => x.b)),
    correccion,
    siguiente,
  );
  enfocar(enunciado);
}

function resultado() {
  const { preguntas, aciertos, fallos, nombre, clave, repaso } = test;
  const n = nota(aciertos, preguntas.length);
  guardado.quitar('en-curso');
  let record = false;
  if (!repaso) {
    const mejor = guardado.leer(clave);
    record = mejor !== null && n > mejor;
    if (mejor === null || n > mejor) guardado.poner(clave, n);
  }
  const erradas = fallos.map((f) => f.p);
  const titulo = el('h1', { tabIndex: -1 }, repaso ? 'Repaso terminado' : 'Tu resultado');
  mostrar(
    titulo,
    el('p', { className: 'nota' }, formatoNota(n), el('small', {}, ' / 10')),
    el('p', { className: 'resultado' }, `${plural(aciertos, 'acierto', 'aciertos')} y ${plural(fallos.length, 'fallo', 'fallos')}. ${nombre}.${record ? ' Es tu mejor nota.' : ''}`),
    el('div', { className: 'acciones' },
      fallos.length ? boton('Repasar solo los fallos', () => empezar(crearTest(erradas), 'Repaso de fallos', null), 'principal') : null,
      boton('Repetir todo', () => empezar(crearTest(preguntas), nombre, clave)),
      boton('Volver al inicio', inicio)),
    fallos.length ? el('section', { className: 'lista-fallos' },
      el('h2', {}, 'Tus fallos'),
      el('ul', { className: 'fallos' }, ...fallos.map(({ p, elegida }) => el('li', {},
        el('p', { className: 'suave pequeno' }, p.ref),
        el('p', { className: 'enunciado' }, p.pregunta),
        el('p', { className: 'mal-texto' }, `✗ Tu respuesta: ${elegida}`),
        el('p', { className: 'bien-texto' }, `✓ Correcta: ${p.correcta}`),
        el('p', { className: 'suave' }, p.explicacion))))) : null,
  );
  enfocar(titulo);
}

window.addEventListener('beforeinstallprompt', (ev) => {
  ev.preventDefault();
  instalar = ev;
  app.querySelector('.pie')?.replaceWith(pie());
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* sin modo sin conexión */ });
}

try {
  const r = await fetch('preguntas.txt');
  if (!r.ok) throw new Error('no se ha podido descargar preguntas.txt');
  banco = leerPreguntas(await r.text());
  inicio();
} catch (e) {
  mostrar(el('h1', {}, 'No se han podido cargar las preguntas'),
    el('p', { className: 'entrada' }, `Motivo: ${e.message}`),
    boton('Reintentar', () => location.reload(), 'principal'));
}
