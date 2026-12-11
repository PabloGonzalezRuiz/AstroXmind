# PMD-AI-CONSUMER-04 — native archive experiment

Base a5ce85a803a3b06c054cd14ce13b9be85601f788. Pin da322a39c85a583df1020c8d2f07d68e88767965 unchanged. No merge or production activation.

## Art40 byte diagnosis

Fixture blob 3c0011801606b2f6f4c51f0982282708555319bb: 2022 UTF-8 bytes, no final LF. SHA-256 4a9062b776bdca0bf545186aaeffe9dcbd4fb6b994a9c38096f87ff43855730a. Adding exactly LF yields 2023 bytes and SHA-256 8d13ae5f3673dc93f0cf41b3b6504f47809c06c85acdcc50e433795b095bcf10, identical to CONSUMER-03 recovered digest. Calculated independently; repeat in CI. No change to fixture.

## Native boundary

Pinned native-writer.ts (blob 610af972b1d90f783ca151aa5626e8b58df7c755) implements appendNativeTopics against existing ZIP, preserving non-content entries; no general candidate exporter. native-treetable-pmd.ts (41fc13d40b727c877bb8b36326d1f57aa4097e45) binds export/restore to archive digest and existing topology; no new archive export. Historical Node exportXMindFile expects legacy IR, maps SDK-generated IDs and has unsupported styles/resources/structures. Native reader (212e3a506f9267a3cd0fdd05a8ee90c3fd5368c2) exposes raw native topic, parent and collection with bounded ZIP validation.

## Prototype and limitations

Create minimal synthetic root/ZIP; use real appendNativeTopics to add descendants with explicit IDs and notes. Then isolated JSON packaging of native marker resources (canonical PNG functions/digests from core), custom marker groups, observed arabic numbering extension and manifest. This packaging is not a general native writer API. Root uses TreeTable toptitle, descendants attached, native titles preserve BR as LF; original literal number-only nodes may trigger ENUM_AMBIGUOUS_PREFIX in native projection, record diagnostics rather than claiming native direct markdown parity. Native role markers support descriptor and original numbering; arbitrary numbering formats fail closed. Whole-label bold and readable semantics remain per-node notes, not native visual/TTS implementation. Notes use versioned author decoration and attrs, no whole-document snapshot; inverse traverses actual native tree and checks title, markers, numbering, structure and identity/order via restricted bridge. No arbitrary edits or identity stability across revisions. No claim that Desktop opens/saves this synthetic container or preserves note/marker data. No actual Desktop appearance, editable formatting, native numbering display or audio test.

## Tests prepared

Art40 and Art13 A/B frozen, verify hashes, real pinned API candidate validation, append, native reader and projection, IDs/parents/order, original/descriptive marker classification, BR counts, reconstruction tree/document/Eco and legal checks. Six adverse mutations title, missing note, missing original marker, missing TreeTable, missing editorial numbering and reorder. CI step scoped to this draft branch. Evidence tags PMDAICONSUMER04_LF, NATIVE, NEGATIVE. Pending CI results; do not certify until logs retrieved. No changes to production, pin, approvals or rules.

## Evidencia CI verificada — 2a61ad865cb507839045c8c7248d2c25f6bb3be8

CI 48898033178 y Wiki 48898033128 SUCCESS; job 150381569647. LF confirmado: 2022 bytes + 1 LF produce exactamente hash recuperado 8d13ae5f3673dc93f0cf41b3b6504f47809c06c85acdcc50e433795b095bcf10.

| Caso | Nodos | Original | Editorial | Descriptor | BR | SHA-256 ZIP del ensayo |
|---|---:|---:|---:|---:|---:|---|
| Art40 | 26 | 2 | 16 | 0 | 20 | bbb98ec4104a894be1e4dbc80c7d093e3e9ef8b9d9b71523aabbc8aaf2fa7d04 |
| Art13 A | 36 | 4 | 10 | 6 | 5 | 55bfd2692edcad7b6c4797c2843263c9472d2d49e0a70a7ad137c76d0ac4d0bf |
| Art13 B | 35 | 4 | 10 | 1 | 3 | b92fc4ce6b45b1aef75a97bb83527aafcb337642f52119b0c399544e81e256d9 |

97 nodos; treeEqual, ecoEqual, legal, documentEqual true en los tres. Reader diagnostics [] en los tres. Proyección nativa: 2+4+4 ENUM_AMBIGUOUS_PREFIX en nodos de número aislado. No ocultar ni resolver cambiando el pin: la reconstrucción experimental usa metadatos de nodo y no equivale a una proyección directa libre de diagnósticos. ByteEqual true Art13 A/B, Art40 solo LF. Seis mutaciones rechazadas (title, missing-note, marker, tree-structure, numbering, order). Ningún fallo de ensayo que requiera corrección. No se guardaron los ZIP de aquella ejecución.

## Aceptación física — pendiente

Nuevo paso experimental de CI guarda Art40.xmind y manifest.json en RUNNER_TEMP solo tras las aserciones, y sube artefacto Art40-native-physical con retención 14 días. Cambios 0ec53adc y 6a89210 exclusivamente en test/workflow de rama. El hash válido para descarga es el de su propio manifest y logs, no necesariamente el ZIP del ensayo anterior (metadatos ZIP). No afirmar artefacto disponible hasta comprobar upload y ejecución del nuevo SHA.

Protocolo Desktop 26.05.01107 (registrar versión real):
1. Descargar ZIP de artefacto, extraer y conservar Art40.xmind original y manifest.json. No abrir/guardar encima del original.
2. Abrir Art40.xmind en Desktop. Registrar si abre sin reparación o errores; capturar vista completa, estructura TreeTable y títulos.
3. Inspeccionar apartados 1 y 2, jerarquía, numeraciones originales/editoriales, continuaciones sin numeración y saltos de título. Verificar legibilidad; el énfasis y los atributos Eco están en notas, no se presupone representación visual equivalente.
4. Inspeccionar una nota de nodo (prefijo ASTROXMIND-LEGISLATIVE-1). No modificar texto, árbol ni notas. Guardar como Art40-desktop.xmind, cerrar, reabrir. Capturar anomalías.
5. Entregar archivo guardado y manifest original, además de versión y observaciones. Comparar por lector nativo los IDs/parents/orden de 26 nodos, 2 marcadores originales, 16 extensiones editoriales, 20 LF, notas y títulos. Recuperar PMD y comparar literal y plan Eco; no exigir mismo ZIP SHA. Cualquier pérdida o reparación es evidencia de incompatibilidad, no aprobación. No realizar edición arbitraria todavía.

Estado: roundtrip de archivo sintético PASS; Desktop pendiente. No fusionar, publicar ni modificar reglamento, pin, aprobaciones. 
