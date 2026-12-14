# Entrega de microcalibración v3 · 14-12-2026

Base c2f623ad735d4a4cb11ce12fa6ff75ca69071e6d, PR #225. CI 49316973083, job 151749541743: 30+12+1+2+9+4+24+26+16=124/124 PASS en logs definitivos, cero fallos, omitidas o canceladas en batería experimental. Jobs generales success; upload main skipped. No repetir pruebas ya verificadas ni modificar instrumental que ha pasado.

## Evidencia y materialización
Los nueve registros MICRO_EVIDENCE recuperados del job anterior se cotejaron con los nueve fixtures de micro-cases.json y se materializaron en Python fuera del repositorio. Los registros canónicos transcritos coinciden con las huellas FNV-1a por registro calculadas sobre logs recuperados; la lista local de evidencias tiene SHA-256 2ab46ce0cef6895cf48af671ade7b3dc8935f1f490f0a266f1a362a99096270f. El JSON exacto de fixtures reproduce el blob Git 32bc47d88ac820f968ae3609b7ebfa3895f777cc. Los tres documentos de referencia reproducen sus blobs Git fijados y los hashes SHA-256 siguientes:
- 05 íntegro: 2b9e5cc710dff4d54ed977ee3fc8a759d4173f9b881b8131df358184ab1ec99c.
- Rúbrica v1: 791fab866ad1a93ed03635af18775b52db44506962d4b081893f24282ed18f59.
- Complemento v3: c2be475aa7c76b45cdfcbf15439b37f84c7d9f0e3b6ab8f153ffa460df9f3497.

Dos lotes de nueve propuestas, orden aleatorizado independiente y dieciocho códigos criptográficamente aleatorios únicos. Relectura 18/18 de fuente, cuerpo y evidencia JSON; sólo sustituir ID de desarrollo por código. No incluir expectativas, foco, clasificación ni correspondencias en ítems; contrato íntegro y rúbricas reproducidos como referencia de evaluación, no instrucciones de generación. La clave contiene las correspondencias, hashes y referencias autorales; custodia local separada, no publicar. Huellas de entrega:
- R1.txt: 32408 bytes, SHA-256 4be79d33fc2db56c3eab609ebb6cf3321828f7138a0ed0e5efbd2558e2f743d7.
- R2.txt: 32408 bytes, SHA-256 d4383bc99c824111412c227df49982afb7de15c9050d41fa9ecad3493f3a274c.

## Protocolo de recepción
Dos sesiones nuevas separadas, una por TXT, misma configuración declarada, sin consultas ni regeneración. No adjuntar clave. Obtener dictámenes completos Markdown o texto; congelar ambos antes de revelar correspondencias. Evaluar C1a/b, C2a/b, C3, C7a/b, C12a/b, C4/C13 cuando corresponda; permitir NA justificado, distinto de NV; C1b NV en cuerpos sintéticos. Registro único de cada defecto con severidad máxima justificada. No confundir aceptación del consumidor con sintaxis estricta ni evidencia suministrada con ejecución por revisor. Los pares son reconocibles dentro del lote; esto calibra interpretación con evidencia técnica disponible, no detección ciega sin ayuda. No afirmar calibración completa ni simular dictámenes. E2-R1 intacta/inactiva, 05/E1/E2, motor y pin intactos; consumidor privado pendiente. No fusionar, desplegar ni iniciar fase 2.
