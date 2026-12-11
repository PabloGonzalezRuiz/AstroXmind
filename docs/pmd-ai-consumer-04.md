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
