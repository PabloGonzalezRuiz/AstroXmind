# PMD-AI-CONSUMER-01 — compatibilidad experimental

Base AstroXmind 7eb71565d2375913fee58dee25ffb97555872077. Rama aislada; no fusionar/publicar. MET-01 y SEM-BLIND vigentes. Sin cambio de reglamento, pin, editor, aprobaciones o fuentes.

## Matriz de contratos

| Capa | Contrato |
|---|---|
| renderLab | Renderiza TreeTable y coteja plan Eco con fuente legal normalizando espacios. Perfil explícito compact-legislative-root-01 exige raíz única heading, título esperado y lectura de cabecera temática; excluye esta del cotejo. Legado permanece por defecto. |
| inspectProposal | Hashes, estructura básica, cabecera, numeración original y fidelidad; siempre draft/review-only. No equivale a aprobación ni a validador exhaustivo PMD. |
| TreeTable / Eco | HTML y plan de lectura del consumidor real; no ensayo de audio o aceptación física en esta rama. |
| xmind-md-ts | En pin da322a39c85a583df1020c8d2f07d68e88767965, src/pmd/candidate-validation.ts (blob 92fd4a0d07825fc20131e172a3eab061f0c0207d) define validatePmdCandidateStructure(input: unknown) y validatePmdConvergentCandidate(input: unknown). El primero verifica esquema JSON, IDs, referencias, cobertura de hijos directos TreeTable, recursos, estilos y digest PMD. El segundo reconstruye el candidato desde PMD y catálogo y compara igualdad. src/pmd/convergent.ts define parsePmdConvergent(source, sourcePath?, options?) y cobertura. No verifican literal BOE ni V06. |
| TT05 | scripts/prepare-tt05-core.mjs empaqueta solo puente nativo y funciones ZIP; no exporta validadores convergentes. Ensayo sintético de archivo vinculado, sin conversión compacta completa ni XMind Desktop. |

Fuentes: https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/da322a39c85a583df1020c8d2f07d68e88767965/src/pmd/candidate-validation.ts y src/core-api.ts del mismo SHA. Búsqueda literal validatePmdCandidate sin resultados; nombres comprobados por lectura directa del código, no asumir API homónima.

## Regresiones preparadas

Reutilización de funciones #194 y casos congelados A/B #195 con SHA-256 original. Reutilización de test de roundtrip nativo sintético de #194; no repetir inventario constitucional histórico. Art40 fixture existente: comparación diferencial perfil explícito/legado, plan Eco, apartados hijos y nueve mutaciones (título, raíz extra, cabecera ilegible, heading adicional, número, procedencia, literal, puntuación, salto de nivel). Los casos son desarrollo expuesto, no holdout. Mantener pruebas legacy de Art76 y demás existentes.

## Estado

Implementación experimental y pruebas preparadas; resultados CI de esta revisión pendientes. No habilitar perfil en UI, generador o persistencia. No acreditar compatibilidad compacta a nativo ni generalización. Siguiente: recuperar logs, diagnosticar divergencias, diseñar ensayo separado de API convergente real con fixture documental y adaptador explícito solo si procede. Evaluación V06 y auditoría de bundle PMD-AI externo pendientes.

## Evidencia CI verificada — head aadbfe3a35796f960449e647f05e96d9ebd80174

- CI 48893996378 y Wiki 48893996400 SUCCESS; job 150367669813, controles semánticos 46/46, build 353/353, integridad semántica SUCCESS. Chromium especializado omitido por condiciones de workflow; no repetir aceptación física ni certificar navegador/audio nuevo.
- TTROOT01B_WEB: cabecera, estructura, literal y numeración true; legado true. TTROOT01B_NATIVE: pin da322a39c85a583df1020c8d2f07d68e88767965, roundtrip y edición de título true, diagnostics [].
- SEMLAB13B2: fuente SHA-256 3f8462fcceb214966b8cd3c47b990380f52ca454b9ad5a5ab51c9f245bdbf7e1; A 76653173e3ddaa5786b3d666bd13508f28bf9c229a7ec6f9eac8084cae004b6a y B 015959cec8e5ced0fd21b6a8a120e061c0e1a6439fade8a2f791c8ce5df0e7bf, estructura/cabecera/literal/numeración true; B conserva tres grupos 1.,2.,null. Ambos draft/review-only; no evaluación V06.
- PMDAICONSUMER01_ART40: fuente 25968183a0c7ccd7c0ff06b643b45d8add81b2cc3c88da8b3f6fee53c56c391f, PMD 4a9062b776bdca0bf545186aaeffe9dcbd4fb6b994a9c38096f87ff43855730a; cuatro controles true; legado header=false/faithful=false; 26 segmentos Eco, dos originales, draft/review-only.
- PMDAICONSUMER01_NEGATIVE 9/9 detectados: wrong-title, extra-root, unreadable-header, extra-heading (header); wrong-number, wrong-origin (numbering); altered-literal, altered-punctuation (faithful); skipped-level (structure). Extra-heading y wrong-origin conservan faithful=true, por lo que todas las puertas deben evaluarse conjuntamente.
- No fallos demostrados en este ensayo; no correcciones funcionales ni fusión. La evidencia corresponde al SHA probado, no al commit documental posterior.

## Siguiente ensayo propuesto: PMD-AI-CONSUMER-02 (no ejecutado)

Usar rama experimental separada desde revisión validada, sin cambiar el pin ni el bundle productivo. Obtener el núcleo fijado por SHA mediante el procedimiento ya existente; preparar fixture documental PMD oficial del mismo núcleo y ejecutar su API pública parsePmdConvergent y validatePmdConvergentCandidate con candidato original y mutaciones independientes (digest fuente, ID duplicado, cobertura TreeTable, divergencia semántica del candidato). Registrar versión, hashes, cobertura, diagnósticos, comandos y resultados. Probar explícitamente entrada compacta Art40/Art13 como diferencial, sin presuponer que el parser documental la acepta; si falla, clasificar frontera de gramática y no alterar reglamento ni introducir un adaptador ad hoc. Si acepta, contrastar identidad, topología, atributos, numeración, texto y lectura con el consumidor, sin declarar reversibilidad nativa hasta roundtrip real. Mantener separación entre literal BOE, candidato convergente y juicio pedagógico V06. No habilitar perfil en producción, no modificar aprobaciones, no fusionar laboratorios.
