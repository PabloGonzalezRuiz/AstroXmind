# Auditoría operativa y hoja de ruta — 2026-12-10

## Evidencia comprobada
Astro main f810688964d387abb587821a528394cae900edf7: CI 48624333091 success. PR #189 HEAD 01bddb352f9f83517c04aea9e782d44a4e42f994: CI 48650874189 y Wiki 48650874030 success; jobs Build and validate y standalone lab success; Chromium omitido en CI ordinario; integridad semántica success. Pages de este main no confirmado en esta consulta. TS main integrado 9015c22ae6c72e9a0e0f23aada482e8fab5ee876: CI 48644470431, licencias 48644470423 y preflight sin publicar 48644470436 success. No mover pin Astro da322a39. No afirmar inspección independiente de ZIP de auditorías históricas ni ausencia de riesgo residual.

Manifiesto ai/semantic/v1/manifest.json: comprobados seis paths, tres presentes (README, docs/pmd-treetable-implemented.md, docs/semantic-prompt.md); tres 404 (catalog.json, examples.md, validation.md). Paquete no ejecutable todavía. Art159 A: literal 200/200 palabras y puntuación normalizada, respuesta preservada 1fe56ceb; falta evaluación formal con motor. No abrir histórico. Investigación recuperada a574c49a. No nueva llamada a IA.

PR abiertas devueltas por búsqueda: 22. Revisar #185/#186 por solapamiento con banco aislado, #168 GitHub Models fuera de prioridad, #169/#138 por persistencia y fuentes, #172/#140/#109 por documentación obsoleta. Resto conservar y reconciliar por diff, no fusionar/cerrar indiscriminadamente. No reabrir tareas aceptadas sin regresión demostrada.

## Hoja de ruta vinculante
| Orden | ID | Entrega / puerta de aceptación | Estado |
|---|---|---|---|
| P0.1 | PMD-AI-BANCO-01 | Completar catálogo, ejemplos sintéticos positivos/negativos/contraejemplos y validación; derivar de contrato vigente, no inventar sintaxis | Siguiente |
| P0.2 | PMD-AI-PACK-01 | Empaquetador reproducible, hashes, entrada literal separada, JSON Schema; entregar adjuntos texto al chat temporal y mensajes roles para GPT-OSS | Pendiente |
| P0.3 | PMD-AI-EVAL-01 | Configuración Promptfoo real y aserciones offline con validadores existentes; verificar ejecución contra A y negativos | Pendiente |
| P0.4 | PMD-AI-TRIAL-01 | B: paquete completo + Art159, sesiones aisladas, respuestas congeladas, comparar A/B sin objetivo histórico | Pendiente |
| P0.5 | PMD-AI-RULES-01 | Inferir reglas generales, distinguir incumplimiento/ambigüedad/ausencia/conflicto/motor, tests de casos distintos y regresiones | Iterativo |
| P0.6 | PMD-AI-PROVIDERS-01 | Adaptadores Groq/GPT-OSS y Gemini, prueba real autorizada, cuotas y errores; no GitHub Models | Pendiente acceso |
| P0.7 | PMD-AI-GENERALIZE-01 | Repeticiones y reserva independiente; 100% puertas deterministas, revisión semántica; no optimizar hacia copia exacta Art159 | Pendiente |
| P1 | SEM-SOURCE/PERSIST/REVIEW | Fuente separada, identidad, guardado atómico, aprobación por revisión, integrar banco estable sin cambios automáticos a aprobados | Aplazado |
| P2 | SEM-BATCH | Escalar por artículo, control de cuota, revisión individual, exclusión de aprobados | Bloqueado por P0/P1 |
| P3 | CIRCUITO-TCL / COVER-01 | Pregunta-temario-wiki-estudio-XMind, corpus TAI | Aplazado |
| P4 | TT-06.5 / AI-INBOX / Matrix / Tree | Aceptaciones y mejoras pendientes, no repetir pruebas ya aceptadas | Abierto aplazado |

Controles críticos de compilación, semántica, seguridad e identidad obligatorios; OBS diagnóstico no bloqueante según política 2026-12-08. Incidencias críticas reales pueden interrumpir prioridad. No releases públicos, no Aurora, no lotes antes de puertas. Las prioridades antiguas quedan como historial. Auditoría de repositorio y controles remotos, no prueba física ni revisión exhaustiva línea por línea. 
