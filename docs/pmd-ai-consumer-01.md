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
