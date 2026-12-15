# DEV-CONTEXT-01

Ejecutar `node scripts/dev-context.mjs` desde la raíz; opcionalmente pasar SHA completo de la base del lote. Genera JSON compacto sin recorrer la historia. `docs/dev-checkpoint.json` opcional: campos `sha`, `objective`, `next`, `results`. Los resultados sólo aparecen si el SHA coincide; la tarea y siguiente paso de un checkpoint stale son orientativos. No guarda secretos ni contenido de documentos. Las pruebas enumeradas son candidatas, no sustituyen CI ni OBS-GATE. Sin checkpoint se informa missing y objetivo/siguiente paso nulos. No modificar SEM-STORAGE-01 ni Aurora.
