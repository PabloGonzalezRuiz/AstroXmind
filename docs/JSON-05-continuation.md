> **Histórico** · Las fechas, prioridades y estados siguientes corresponden al corte original. Consultar el [índice operativo](saneamiento/README.md).

# JSON-05 — Continuidad experimental

Fecha: 2026-12-17. Estado: pendiente de ejecución. Este documento registra decisiones del operador; no acredita implementación ni congelación efectiva.

## Decisiones aprobadas

- Congelar JSON-05 como nueva referencia experimental, registrando versión y SHA-256.
- Conservar JSON-04 como respaldo recuperable.
- Mantener los siete documentos independientes y suministrarlos simultáneamente al modelo.
- Mantener la salida JSON recursiva.
- Integrar el validador y conversor determinista JSON → PMD en el laboratorio, reutilizando el motor existente.
- Preparar la conexión con Gemini mediante la API existente, inicialmente desactivada.

## Reanudación

Consultar AGENTS.md, docs/09-continuation.md y ROADMAP.md; comprobar HEAD real y recuperar los documentos y ejemplos originales JSON-04/05 antes de congelarlos. No reconstruirlos de memoria. Implementar en el laboratorio, verificar fidelidad literal y regresiones automatizadas, y actualizar continuidad y hoja de ruta. No duplicar motores, modificar producción, repetir pruebas físicas innecesarias ni realizar llamadas reales a Gemini. Mantener la API desactivada por defecto.

## Checkpoint

Únicamente documentación de decisiones. No se han ejecutado cambios funcionales, congelaciones, pruebas ni conexiones externas. La próxima sesión debe verificar los artefactos originales y continuar desde el estado real del repositorio.
