import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { leerPreguntas, crearTest, opciones, nota, formatoNota, bloques } from '../logica.js';

const banco = leerPreguntas(readFileSync(new URL('../preguntas.txt', import.meta.url), 'utf8'));
const ejemplo = '# B\n@ Art. 1\n? P\n+ a\n- b\n- c\n- d\n> e\n';

test('lee una pregunta completa, también con saltos de línea de Windows', () => {
  const esperado = [{ bloque: 'B', ref: 'Art. 1', pregunta: 'P', correcta: 'a', incorrectas: ['b', 'c', 'd'], explicacion: 'e' }];
  assert.deepEqual(leerPreguntas(ejemplo), esperado);
  assert.deepEqual(leerPreguntas('\uFEFF' + ejemplo.replaceAll('\n', '\r\n')), esperado);
});

test('avisa de la línea cuando una pregunta está mal escrita', () => {
  assert.throws(() => leerPreguntas(ejemplo.replace('- d\n', '')), /3 respuestas incorrectas/);
  assert.throws(() => leerPreguntas(ejemplo.replace('- b', '+ b')), /línea 5: solo puede haber una/);
  assert.throws(() => leerPreguntas(ejemplo.replace('+ a\n', '')), /falta la respuesta correcta/);
});

test('el banco cubre los 169 artículos, el preámbulo y las disposiciones', () => {
  const refs = new Set(banco.map((p) => p.ref));
  const faltan = Array.from({ length: 169 }, (_, i) => `Art. ${i + 1}`).filter((r) => !refs.has(r));
  assert.deepEqual(faltan, []);
  for (const r of ['Preámbulo', 'Disp. adicional 1.ª', 'Disp. transitoria 5.ª', 'Disp. derogatoria', 'Disp. final']) assert.ok(refs.has(r), r);
});

test('cada artículo está en el título que le corresponde', () => {
  const limites = [[9, 'Preámbulo'], [55, 'Título I ·'], [65, 'Título II ·'], [96, 'Título III ·'], [107, 'Título IV ·'], [116, 'Título V ·'],
    [127, 'Título VI ·'], [136, 'Título VII ·'], [158, 'Título VIII ·'], [165, 'Título IX ·'], [169, 'Título X ·']];
  for (const p of banco) {
    const n = Number(p.ref.match(/^Art\. (\d+)$/)?.[1]);
    if (n) assert.ok(p.bloque.startsWith(limites.find(([max]) => n <= max)[1]), `${p.ref} en ${p.bloque}`);
  }
});

test('no hay preguntas ni opciones repetidas, y todas tienen explicación', () => {
  assert.equal(new Set(banco.map((p) => p.pregunta)).size, banco.length);
  for (const p of banco) {
    assert.equal(new Set(opciones(p)).size, 4, p.pregunta);
    assert.ok(p.explicacion, p.pregunta);
  }
});

test('el test respeta el bloque y la cantidad, sin repetir ni alterar el banco', () => {
  const antes = banco.map((p) => p.pregunta);
  const t = crearTest(banco, { cantidad: 25 });
  assert.equal(new Set(t).size, 25);
  assert.equal(crearTest(banco).length, banco.length);
  const b = bloques(banco)[2];
  assert.ok(crearTest(banco, { bloque: b }).every((p) => p.bloque === b));
  assert.deepEqual(banco.map((p) => p.pregunta), antes);
});

test('la respuesta correcta sale en las cuatro posiciones', () => {
  const n = [0, 0, 0, 0];
  for (let i = 0; i < 4000; i++) n[opciones(banco[0]).indexOf(banco[0].correcta)]++;
  for (const x of n) assert.ok(x > 800 && x < 1200, String(n));
});

test('calcula la nota sobre 10', () => {
  assert.equal(nota(7, 10), 7);
  assert.equal(formatoNota(nota(2, 3)), '6,7');
  assert.equal(nota(0, 0), 0);
});
