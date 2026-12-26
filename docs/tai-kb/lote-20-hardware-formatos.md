# Lote 20
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false. Banco bank.json; A provisional, B sin plantilla.

## kb-hdmi-bandwidth
Informática/Hardware/Interfaces. HDMI 2.1 máximo bruto 48 Gbit/s (FRL cuatro carriles de 12); HDMI 2.0 máximo 18 Gbit/s; HDMI 1.4 máximo 10,2 Gbit/s. Ancho útil menor por codificación; no todos los dispositivos 2.1 implementan máximo. No confundir Gbit/s con GB/s.

## kb-raid-levels
Informática/Hardware/Almacenamiento. RAID 0 distribución sin redundancia, tolerancia cero; RAID 1 espejo, en espejo de dos discos tolera uno; RAID 5 paridad distribuida, mínimo tres discos, tolera uno, capacidad (N-1)S; RAID 6 doble paridad, mínimo cuatro, tolera dos, capacidad (N-2)S; RAID 10 espejos distribuidos, mínimo cuatro en configuración convencional, tolerancia depende de qué discos fallen. S capacidad del menor disco. RAID no sustituye backup; referencias contextuales kb-backup-321 y kb-lvm-xfs, sin sumar frecuencia.

## kb-ipp
Informática/Hardware/Periféricos/Impresión. Internet Printing Protocol: protocolo de aplicación abierto para consultar capacidades, enviar y gestionar trabajos de impresión sobre HTTP; puerto habitual TCP 631, IPPS usa TLS. No es formato de documento, compresión ni interfaz USB. RFC 8010/8011.

## kb-csv
Informática/Formatos de datos. RFC 4180: registros separados por CRLF, último salto opcional, cabecera opcional, campos separados por coma; campos con comas, comillas o saltos entre comillas dobles; comilla interna duplicada. MIME text/csv. Ejemplo: "Ruiz, Pablo","Dijo ""hola""". Dialectos reales pueden usar otros delimitadores. Referencia https://www.rfc-editor.org/rfc/rfc4180

## kb-json-types
Informática/Formatos de datos. RFC 8259: object, array, number, string, true, false, null. Booleanos true/false; no undefined, Date, function, NaN ni Infinity. Claves de objeto cadenas entre comillas dobles; arrays ordenados; objetos conceptualmente no ordenados; sin comentarios ni comas finales en JSON estándar. Un valor raíz puede ser escalar. Referencias contextuales kb-js-fetch y kb-xml-wellformed, sin sumar frecuencia. https://www.rfc-editor.org/rfc/rfc8259

## kb-android-kernel
Informática/Sistemas operativos/Móviles. Android usa kernel Linux, gestiona procesos, memoria, drivers y seguridad; HAL abstrae hardware, ART ejecuta aplicaciones, framework ofrece APIs. No confundir ART con kernel ni Android con distribución GNU/Linux de escritorio. Relación contextual kb-ios-sandbox y unidades Linux existentes.

## METADATA-01
| Unidad | A | B | Provisional A | UID A | UID B |
|---|---|---|---|---|---|
| kb-hdmi-bandwidth | 26 | 27 | d | q-566894cdc5d74952200dddb804458e514c3f510612cd42f4df24722150d56510 | q-2559f51876c3817e629973d19ad04fe2f707c7d7b0a5166d52c180733f3f2890 |
| kb-raid-levels | 27 | 26 | b | q-a83eb301e1c5a759692562bdd27592cd34fc21cef9aaccfd13f54b25cbd0acd6 | q-eff531953cb416520d9b51f912cebd74aeeebafb01cffe983b94272fb1ecc4cb |
| kb-ipp | 28 | 25 | a | q-e422368d93bee5b3d232f0b7d630786653e97a077c872ad7277fda4e7aa70cb9 | q-92ebaefff4640626fc5945d65583c3335abd67c727aa980cf7f037727e487314 |
| kb-csv | 29 | 30 | b | q-b6e0356495ea51390d3b8f55342c3301133e5f071bf35b3ba738a4305757fab9 | q-bf48a9f3b954e6cb4332fa353a884dc48a3de171005ffa1cf8e60e4efb0e543a |
| kb-json-types | 30 | 29 | c | q-4a2d175d852799540c5bd7631990f10e7c0cc2475ee6f6ca10aa23d0f1c6306e | q-fa3bfe9126ee1f2d55b7387e08c88e137071addf03090b252b9ae036819b4a38 |
| kb-android-kernel | 31 | 32 | c | q-4151d58c629134f46d41bbe58d0526081bd4a6e137a712371e756f2978a83a52 | q-8f1ced38baef1763782c4e272475095b9c6dbf4573775131552fa8fbab042902 |
IDs Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N. Seis hashes coincidentes, origen directo, frecuencia ordinaria 1 por unidad, reserva 0, un año, cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas II.2/II.3/II.4, verificar programa. Recorridos global y anual candidatos. Fuentes técnicas no consultadas directamente. Siguiente A20–25, SSD A25/B28 localizado por hash. Sin producción.

## CERT-04D — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. Primera parte ordinaria. IDs Libre-2026-2026Libre1Mod1/Mod2:primera parte:0:N. Hash y grupo idénticos en cada pareja. A provisional; B missing.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 26/27 | q-566894cdc5d74952200dddb804458e514c3f510612cd42f4df24722150d56510 | q-2559f51876c3817e629973d19ad04fe2f707c7d7b0a5166d52c180733f3f2890 | d |
| 27/26 | q-a83eb301e1c5a759692562bdd27592cd34fc21cef9aaccfd13f54b25cbd0acd6 | q-eff531953cb416520d9b51f912cebd74aeeebafb01cffe983b94272fb1ecc4cb | b |
| 28/25 | q-e422368d93bee5b3d232f0b7d630786653e97a077c872ad7277fda4e7aa70cb9 | q-92ebaefff4640626fc5945d65583c3335abd67c727aa980cf7f037727e487314 | a |
| 29/30 | q-b6e0356495ea51390d3b8f55342c3301133e5f071bf35b3ba738a4305757fab9 | q-bf48a9f3b954e6cb4332fa353a884dc48a3de171005ffa1cf8e60e4efb0e543a | b |
| 30/29 | q-4a2d175d852799540c5bd7631990f10e7c0cc2475ee6f6ca10aa23d0f1c6306e | q-fa3bfe9126ee1f2d55b7387e08c88e137071addf03090b252b9ae036819b4a38 | c |
| 31/32 | q-4151d58c629134f46d41bbe58d0526081bd4a6e137a712371e756f2978a83a52 | q-8f1ced38baef1763782c4e272475095b9c6dbf4573775131552fa8fbab042902 | c |
