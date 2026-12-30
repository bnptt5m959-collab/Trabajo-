# Test de la Constitución Española: diseño

**Qué es.** Una web instalable (PWA), en español, para practicar por cuenta propia con preguntas tipo test sobre toda la Constitución.

**Objetivos**
- Al menos una pregunta por cada uno de los 169 artículos, más preámbulo y disposiciones, según el texto vigente (reformas de 1992, 2011, 2024 y 2026).
- Preguntas de una en una, cuatro opciones, corrección y explicación inmediatas.
- Nota final sobre 10, lista de fallos y repaso solo de los fallos.
- Instalable en móvil y ordenador, y utilizable sin conexión.

**Fuera de alcance.** Cuentas, notas de otras personas, límite de tiempo, penalización por fallo y tiendas de apps.

**Enfoques valorados**
1. Web instalable (elegido): sirve para todos los dispositivos y no tiene coste. Hay que publicarla en una dirección https.
2. App de tienda: exige cuentas de pago y revisión.
3. Programa de ordenador: no sirve para el móvil.

**Decisiones propias**
- HTML, CSS y JavaScript sin dependencias ni compilación.
- Las preguntas están en `preguntas.txt`, un formato que se edita a mano.
- Como el banco es grande, se elige título y número de preguntas.
- El test a medias se guarda en el dispositivo para poder continuarlo.
