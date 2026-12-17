# JSON-05 — Continuidad experimental

17 de diciembre de 2026 · Integración parcial en rama experimental.

## Decisiones aprobadas

- Congelar JSON-05 como nueva referencia experimental, registrando versión y SHA-256.
- Conservar JSON-04 como respaldo recuperable.
- Mantener los siete documentos independientes y suministrarlos simultáneamente al modelo.
- Mantener la salida JSON recursiva.
- Integrar el validador y conversor determinista JSON → PMD en el laboratorio, reutilizando el motor existente.
- Preparar la conexión con Gemini mediante la API existente, inicialmente desactivada.

## Prueba local

Desde la raíz, ejecutar `node --test experiments/json05/gemini.test.mjs` con Node 24 y dependencias instaladas. En experiments/json05, SHA256SUMS.txt identifica los seis TXT comunes, tres objetivos y seis pares JSON/PMD. El ZIP de continuidad conserva JSON-04 completo. convert.mjs adapta Local/validar.mjs de ese respaldo para estos pilotos.

previewGemini requiere activación expresa y transporte inyectado. Envía siete partes en un turno. El esquema recursivo viaja en 03 y la validación es local. renderLab comprueba la lectura antes de devolver una propuesta pendiente de revisión. No escribe en el editor. Solo se ha probado con respuestas archivadas y transporte simulado.

Pendiente localizar la configuración de servidor existente y conectar la interfaz. No se han probado credenciales, modelo, servicio real, CI ni Wiki. No activar ni desplegar automáticamente.
