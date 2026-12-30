// Lógica del test, sin nada de pantalla, para poder probarla por separado.

export function leerPreguntas(texto) {
  const preguntas = [];
  let bloque = '';
  let actual = null;
  const error = (n, m) => new Error(`preguntas.txt, línea ${n}: ${m}`);

  const cerrar = (n) => {
    if (!actual) return;
    if (!actual.pregunta) throw error(n, 'falta la pregunta (?)');
    if (!actual.correcta) throw error(n, `falta la respuesta correcta (+) en «${actual.pregunta}»`);
    if (actual.incorrectas.length !== 3) throw error(n, `hacen falta 3 respuestas incorrectas (-) en «${actual.pregunta}»`);
    preguntas.push(actual);
    actual = null;
  };

  const lineas = texto.replace(/^\uFEFF/, '').split(/\r?\n/);
  lineas.forEach((cruda, i) => {
    const linea = cruda.trim();
    const n = i + 1;
    if (!linea || linea[0] === ';') return;
    const valor = linea.slice(1).trim();
    if (linea[0] === '#') { cerrar(n); bloque = valor; return; }
    if (linea[0] === '@') {
      cerrar(n);
      actual = { bloque, ref: valor, pregunta: '', correcta: '', incorrectas: [], explicacion: '' };
      return;
    }
    if (!actual) throw error(n, 'cada pregunta debe empezar con una línea @');
    if (linea[0] === '?') actual.pregunta = valor;
    else if (linea[0] === '+') {
      if (actual.correcta) throw error(n, 'solo puede haber una respuesta correcta (+)');
      actual.correcta = valor;
    } else if (linea[0] === '-') actual.incorrectas.push(valor);
    else if (linea[0] === '>') actual.explicacion = valor;
    else throw error(n, `no se entiende «${linea}»`);
  });
  cerrar(lineas.length);
  return preguntas;
}

export function mezclar(lista, azar = Math.random) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export const bloques = (preguntas) => [...new Set(preguntas.map((p) => p.bloque))];

// bloque vacío = toda la Constitución; cantidad 0 = todas las preguntas.
export function crearTest(preguntas, { bloque = '', cantidad = 0 } = {}, azar = Math.random) {
  const elegidas = mezclar(bloque ? preguntas.filter((p) => p.bloque === bloque) : preguntas, azar);
  return cantidad ? elegidas.slice(0, cantidad) : elegidas;
}

export const opciones = (p, azar = Math.random) => mezclar([p.correcta, ...p.incorrectas], azar);

// Nota sobre 10 con un decimal. Los fallos no restan.
export const nota = (aciertos, total) => (total ? Math.round((aciertos / total) * 100) / 10 : 0);

export const formatoNota = (n) => String(n).replace('.', ',');
