# Enero 2027 — cierre mínimo estudiable

> **Continuidad vigente desde el 30 de diciembre de 2026** · [Índice único de integración y pendientes](saneamiento/README.md). Las prioridades y las tareas siguientes de este documento se conservan como historial.

**Actualización operativa 30-12-2026:** [Cierre Enero 2027 por microtareas](tai-enero-microtareas.md). Base cdcaf20: 489 destinos de estudio + 1 auxiliar, 131 referencias adicionales frente a CHAIN-LITE-29, ninguna eliminada. CI aislada [52641425400](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/52641425400) SUCCESS; no equivale a exportación ni aceptación física. R01 PASS; siguiente R02–R04. W24 pendiente. Sin producción.

Actualización 30-12-2026. Base congelada cdcaf20ce59bf98707c5ee4df0d215e0616969e5. Rama aislada lab/recovery-ci-01. 489 destinos de estudio + 1 auxiliar; 359 referencias anteriores incluidas (358 de estudio); 131 adicionales, ninguna eliminada. 149 IDs documentales incluyendo auxiliar. Registro de IDs comprobado, anclas individuales y cobertura no certificadas. CHAIN-LITE-29: manifiesto recuperado, binario no localizado. W23-L01 persistido; W24 pendiente. Workflow recovery-ci-01.yml creado en 900dd5952772681afb143fa8086769ad21fdcadb; resultado no certificado.
## Microtareas manuales (Instant)
Cada lote conserva evidencia, SHA, resultado PASS/FAIL/BLOCKED, siguiente ID. No repetir pasos PASS sin cambio de base. No Codex, API de pago, nuevos motores, ni producción.
| ID | Acción | Criterio |
|---|---|---|
| R01 | Consultar ejecución push del workflow | ID y conclusión o ausencia registrada |
| R02 | Localizar createSemanticArchive en árbol y pruebas del core | ruta y firma exactas |
| R03 | Recuperar script CHAIN-LITE-29 de biblioteca/historial | código original o ausencia documentada |
| R04 | Verificar pin y preparación core | SHA exacto y prueba |
| R05 | Resolver ruta y fuentes con índice existente | 489 destinos + auxiliar |
| R06 | Validar anclas 1–100 | informe por destino |
| R07 | Validar anclas 101–200 | informe por destino |
| R08 | Validar anclas 201–300 | informe por destino |
| R09 | Validar anclas 301–400 | informe por destino |
| R10 | Validar anclas 401–489 | informe por destino |
| R11 | Separar históricos y revisar cableado/NIST y RMAN/JDBC | incidencias explícitas, sin duplicar |
| R12 | Preparar adaptador de ejecución del exportador existente | sin nuevo motor |
| R13 | Ejecutar exportación piloto | contenido real, identidad, marcas |
| R14 | Ejecutar exportación completa | XMind y ledger |
| R15 | Verificar ZIP, lectura nativa, IDs, enlaces y literalidad | resultados y SHA256 |
| R16 | Recuperar artefacto y entregar | archivo descargable verificado |
| R17 | Aceptación física Windows/TCL | usuario confirma apertura y legibilidad |
| R18 | Construir wiki aislada y probar recorrido | build y navegación sin roturas |
| R19 | Preparar publicación para aprobación | sin desplegar producción |
| R20 | W24: auditar 2023 en tandas de 15 preguntas | 135 grupos/540 opciones, plantilla y anulaciones |
| R21 | Continuar W25–W51 según manifiesto existente | no inventar alcance; lotes de 5 preguntas |
## Orden de lotes
A R01–R04; B R05–R07; C R08–R11; D R12–R15; E R16–R19; F R20–R21. Si un paso bloquea, avanzar en pasos independientes y registrar bloqueo. Entregar candidato estudiable antes de certificación exhaustiva; no confundir cobertura con completitud ni garantizar aprobado.

## Checkpoint R02/R04 — 30-12-2026
R02 PASS: CI 52641425400 job 162903927127 logs identify src/lib/xmind-pmd.mjs:18 createSemanticArchive(core,pmd,title,promptVersion,styles=new Map(),sourceHash,{formatVersion,rows,syntheticRoot=false,rootId,topicIds,generic=false}={}); tests/architecture.test.mjs:70–82; table-xmind-roundtrip.mjs:63 generic consumer. R04 PASS: prepare:tt05 compiled pin 0a9b5ec5e495a1da5f8539da6e59ff9823c359be; navigation:check, test:navigation, semantic:check all successful. R03 pending original script retrieval. Next R03/R05; no export yet.

## R05 PASS
Run 52644811571 SUCCESS, commit 208d3f269008f8cabff9afffbe5f8906b4c2078c. 490 references resolved, missing=[]; 489 study + auxiliary. Artifact 18196459560 recovery-targets, SHA256 f9ac9d1bf5cefffbd9d02bffbd30b38d8428bd6ed2de8111bc6890f5d61ddc24. Anchor validation R06–R10 pending; R03 pending.

## R06–R11 execution checkpoint
Workflow commit 8bdbbb952d97e6bafecd959b9eddba9ba46d1432 builds frozen cdcaf20 with heap 2240 MiB and audits rendered anchors in five batches, uploading recovery-anchors.json. Historical labels are candidates only; curricular exclusion requires review. Run status at checkpoint: []. R06–R11 not certified until report inspected. R12 converter signature recovered; adapter not yet implemented. No production changes.

## R12 pilot adapter checkpoint
Commit a5096be9988100a413394b16e6aab8df3d826615 adds isolated pilot invoking createSemanticArchive with original pinned core, explicit source slice, deterministic topic IDs, original source notes and native read count verification. Pilot uses flat literal lines, not final semantic hierarchy; core import path and execution pending verification. R06–R10 run 52713874164 in progress, logs endpoint returned BlobNotFound. R11 historical review pending. R13–R15 not certified.

## Independent pilot checkpoint
7f834ed3627ffd23599b565c325b858c75ea4791 creates recovery-xmind-pilot.yml, decoupling pilot from full wiki build. Runs 52713874164 and 52713982080 passed steps 1–11, build in progress at inspection. No pilot artifact yet; R06–R16 remain pending acceptance. Independent run status: [{"id":52714100859,"status":"in_progress","conclusion":null},{"id":52714100448,"status":"in_progress","conclusion":null}].

## Batch failure recovery
Runs 52713874164 and 52714100859 failed ENOENT due to duplicated src/content/docs prefix on canonical sourcePath. Fixed anchor workflow cd85caf68c4769f3302457592ef268fb0db2315c and pilot 4d45faf7f0ac87c0c720ae820118da6f79b40d21. Path filters prevent documentation commits from restarting workflows. R05 remains PASS; R06–R16 await corrected runs. No production changes.

## Verified anchor and pilot results
R06–R10 PASS: artifact 18225911966 inspected, batches 100/100,100/100,100/100,100/100,89/89, zero failed/unverified. R11 22 historical label candidates, curricular review pending. R12/R13 transport pilot PASS: run 52714334045 SUCCESS, artifact 18225795961 downloaded, RFC4301 4 topics, diagnostics=[], SHA256 5199a18b8f2eb9de6a98081ec4f7f45fcaf5e1dc8ad79da246b34ecb222d788e. Flat pilot only; semantic hierarchy and exam marks still require R14/R15 verification. Next R14 full export, no production.

## R14 full candidate execution
Commit 6e07fd3fdaeab287a1480abdceeead4476000d29 creates recovery-xmind-full.yml. Existing converter, frozen 489 destinations, grouping by route headings, deterministic IDs, literal source notes and exam markers. Native count, unique IDs and source note hash checks included. Markdown projection hierarchy and internal link behavior not certified; R14–R16 pending actual artifact. Runs: [].

## R14–R16 candidate delivered
Run 52714936702 SUCCESS; artifact 18224609590 downloaded and ZIP CRC verified locally. 489 targets, 7 sheets, 3461 topics, 324 marked targets, 308 recorded exam link occurrences, native diagnostics empty. XMind SHA256 2016c16c8f1bcce40246c6c322355624a1a6421b09f593796a09aa863005f40b matches local bytes. R14/R16 PASS for candidate; R15 integrity PASS, semantic hierarchy/internal links not fully certified. R17 physical acceptance pending; R11 curricular review and R18–R21 pending. No production changes.

## Priority switch — user approved
R17 physical acceptance deferred, candidate preserved unchanged. R15 semantic review remains pending. Advance independent R18 isolated wiki build and strategic navigation, then R19 publication preparation without production deployment; continue R20/R21 exam audit independently. Reuse run 52714327590 build and anchor evidence before repeating work. No Codex or paid API.

## Priority override — 2026 first (user approved)
Suspend W24/2023 at e4dc18e; preserve all evidence. R17 remains deferred. Priority: 2026 full exam closure, current syllabus novelties and tribunal evidence, 2024, then 2023. No production, Codex, paid API or new engines. Instant batches of 15 groups: N26-01 recover definitive A/B and bank; N26-02 reconcile existing checkpoints and current route; N26-03–11 audit 135 groups/540 reference options and 270 model occurrences, preserve exact mappings and annulments; N26-12 consolidate and verify; NEW-01 current syllabus novelties; N24-01 resume 2024. Never equate historical route match with semantic certification. Wiki preview may finish independently.

## Anti-duplication override
Prior conversations record DISTRACTORS-13/14 completing 2026 135/135 groups, and 2024/2023 FULL-CLOSE editorial processing. Stop new question-by-question processing and repeated template audits. Recover original FULL-CLOSE manifests, unit files and commits; reconcile existing knowledge to current wiki by identity and provenance, report only actual missing content or broken integration. Prior conversation claims require repository evidence before declaring integration complete. Next: RECOVER-KB-01, then differential integration only.
