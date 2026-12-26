# Lote 15 — Pruebas y Linux
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false.

## kb-testing-tools
Avocado: framework de pruebas automatizadas; Cucumber: BDD con escenarios Gherkin; TestLink: gestión de casos y planes de prueba; OneTrust: privacidad, gobernanza y cumplimiento, no herramienta orientada a pruebas de software. Relación contextual kb-java-junit-exceptions.
## kb-pull-request
Propuesta de integrar cambios de rama origen en destino, con revisión, discusión y CI; no es comando Git ni implica fusión automática. Relacionar kb-git-fetch, kb-git-data-model y kb-github-workflows sin incrementar sus frecuencias.
## kb-testing-types
Regresión verifica efectos adversos de cambios; caja blanca examina estructura interna, caja negra comportamiento observable; unitarias prueban componentes aislados; integración verifica interfaces; aceptación comprueba necesidades del usuario. Relación contextual JUnit.
## kb-filesystem-interoperability
exFAT permite lectura/escritura nativa en Windows y macOS y archivos superiores a 4 GiB; FAT32 limita tamaño individual a 4 GiB menos un byte. No confundir límites de herramientas de formateo con capacidad del formato. APFS/HFS+ propios del ecosistema Apple; ReFS de Microsoft. exFAT carece de journaling convencional.
## kb-linux-tail
tail -f sigue datos añadidos a fichero; GNU tail -F sigue nombre y reintenta tras rotación; tail -n 20 muestra últimas 20 líneas. journalctl -f sigue journal. Relación contextual auditd.
## kb-linux-cron
Campos minuto hora día del mes mes día de semana; 0 5 8 11 * ejecuta a las 05:00 cada 8 de noviembre, según zona horaria del servicio. crontab -e edita, -l lista. En cron tradicional si ambos campos día están restringidos se aplica OR; comprobar implementación. No confundir con temporizadores systemd.
## METADATA-01
| Unidad | A | B | Solución | Evidencia |
|---|---|---|---|---|
| kb-testing-tools | 56 | 58 | d | B completo, A pendiente |
| kb-pull-request | 57 | 57 | b | hash coincidente, A provisional |
| kb-testing-types | 58 | 56 | a | hash coincidente, A provisional |
| kb-filesystem-interoperability | 59 | 61 | a | A parcial, B completo, técnica |
| kb-linux-tail | 60 | 60 | b | hash coincidente, A provisional |
| kb-linux-cron | 61 | 59 | b | texto y opciones coinciden, A provisional |
IDs: Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N; A56 candidato pendiente. UID A57 q-777d4f9965a8d7d4de7ab317e6a4dff27b460c50aea8c7b3d609e95608bf8f8a; A58 q-7d341a61162f6bf95efea184436bcf92b7d6352c3324af2842bc1ba5d462b51e; A59 q-e950683950f71c08f600a41417721fc21bbae44199e23de934819ed5b2a8dcde; A60 q-6bc71487af34790b98b863de4367c60889b188856e85c5b03ee0f3c583a12dc6; A61 q-8419f44fb6655fbcf0a0d884817c3f7097c9a8d6282159a5aacc6b65118d406b; B58 q-1da90c8958b77d10634016b8d4928d9b27262452af366aefb99b6a5e3626a6c2; B57 q-f3726f48028f486dcdb315399bcaa5f6c3bddc71a3a288fbc3f31015108f690b; B56 q-f0fc924cd32325a1a657f46af3a2bce12754ffe96b51b3d370f77f751aaa99a6; B61 q-30bfa6bd15248afbd78208a5c1d165acc9001472664ec8cfa862322eedca3640; B60 q-0e6e5585cb95e1358576955ac5177f96a67108e5c47f6dd824e5187fdd0dbcae; B59 q-bebed3b3357fae199c88ffb6a20d379aecb0c8efcefaf20d27e72943d4d2e113.
Origen directo, frecuencia ordinaria candidata 1 por unidad, reserva 0, un año, cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas III.9, IV.1. Fuentes técnicas no consultadas, comandos no ejecutados. Siguiente A50–55, recuperar enunciados y equivalencias antes de redactar. Sin producción.

## CERT-04C — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. T=primera parte, II=supuesto II; 0=ordinaria, 1=reserva. Todas las parejas tienen content_hash y duplicate_group idénticos. A provisional, B missing en banco.

| Sección/reserva:A/B | UID A | UID B | A provisional |
|---|---|---|---|
| T0:56/58 | q-4ca393dff04d4b85fb09ea05a1b07b977777bf6063fd010236804a58bdddec50 | q-1da90c8958b77d10634016b8d4928d9b27262452af366aefb99b6a5e3626a6c2 | d |
| T0:57/57 | q-777d4f9965a8d7d4de7ab317e6a4dff27b460c50aea8c7b3d609e95608bf8f8a | q-f3726f48028f486dcdb315399bcaa5f6c3bddc71a3a288fbc3f31015108f690b | b |
| T0:58/56 | q-7d341a61162f6bf95efea184436bcf92b7d6352c3324af2842bc1ba5d462b51e | q-f0fc924cd32325a1a657f46af3a2bce12754ffe96b51b3d370f77f751aaa99a6 | a |
| T0:59/61 | q-e950683950f71c08f600a41417721fc21bbae44199e23de934819ed5b2a8dcde | q-30bfa6bd15248afbd78208a5c1d165acc9001472664ec8cfa862322eedca3640 | a |
| T0:60/60 | q-6bc71487af34790b98b863de4367c60889b188856e85c5b03ee0f3c583a12dc6 | q-0e6e5585cb95e1358576955ac5177f96a67108e5c47f6dd824e5187fdd0dbcae | b |
| T0:61/59 | q-8419f44fb6655fbcf0a0d884817c3f7097c9a8d6282159a5aacc6b65118d406b | q-bebed3b3357fae199c88ffb6a20d379aecb0c8efcefaf20d27e72943d4d2e113 | b |
