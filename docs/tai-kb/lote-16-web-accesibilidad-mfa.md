# Lote 16
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false.

## kb-wsdl
WSDL 2.0 describe servicios web en XML: interfaz abstracta (operaciones y mensajes), binding concreto y servicio/endpoints. SOAP define mensajería con envelope; HTTP métodos y estados; WebSocket comunicación bidireccional. https://www.w3.org/TR/wsdl20/
## kb-http-methods
Seguro significa semántica esencialmente de lectura, no ausencia absoluta de efectos secundarios. GET, HEAD, OPTIONS, TRACE seguros e idempotentes. PUT y DELETE idempotentes pero no seguros; POST, CONNECT y PATCH no garantizan idempotencia. Idempotencia: efecto pretendido de repetir solicitudes idénticas igual al de una sola, no necesariamente misma respuesta. Relación contextual kb-http-status y kb-js-fetch. RFC 9110 https://www.rfc-editor.org/rfc/rfc9110
## kb-rd1112-art3
Resumen provisional del contenido preguntado: incluye información textual/no textual, documentos y formularios descargables, multimedia pregrabada, interacción bidireccional y procesos de identificación, autenticación, firma y pago. No confundir alcance con excepciones específicas. Vincular al artículo 3 canónico al importar RD 1112/2018; no duplicar literal normativo. Fuente pendiente de cotejo BOE https://www.boe.es/eli/es/rd/2018/09/07/1112/con. Relación contextual kb-html-semantics.
## kb-mfa
Factores conocimiento (contraseña), posesión (token, tarjeta), inherencia (biometría). Iris y huella son dos modalidades del mismo factor, no MFA por sí solas. Contraseña más token OTP o biometría combina categorías; tarjeta más biometría también si tarjeta acredita posesión. MFA no implica automáticamente resistencia al phishing. Relacionar kb-password-strength y kb-pharming.
## Ampliaciones canónicas
kb-html-structure: DOCTYPE antes del elemento html, no dentro de head/body; en sintaxis HTML pueden preceder comentarios y espacios permitidos, por lo que primera línea es simplificación del examen. Frecuencia ordinaria 2.
kb-xml-wellformed: exactamente un elemento documento; prólogo, comentarios e instrucciones de procesamiento no son raíces adicionales. Frecuencia ordinaria 2.
## METADATA-01
| Unidad | A | B | Provisional A | Evidencia |
|---|---|---|---|---|
| kb-wsdl | 50 | 51 | a | hash coincide |
| kb-http-methods | 51 | 50 | c | hash coincide |
| kb-html-structure | 52 | 53 | a | texto parcial B coincide |
| kb-xml-wellformed | 53 | 52 | d | hash coincide |
| kb-rd1112-art3 | 54 | 55 | b | texto y opciones coinciden |
| kb-mfa | 55 | 54 | b | hash coincide |
IDs Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N. UID A/B respectivamente:
- 50/51: q-8a7d3e64882733c23b33743e9110def47331b7f65cca9396aa07d7f76e5dc0a5 / q-82156c75abb7aac6c08d905c73710647dd3d336f2847f43618884810f96a63d4
- 51/50: q-ae5fd73b749ee8af5599a32eb40b2a12273139d2ef7f99097f321a9bcab55b14 / q-a6c9beca4c94ffee43517a04a7d6c7922d2659c6f30f14e026593c30f563405e
- 52/53: q-ccc82927681050b85e4b63d68531b2b1a3c7b0a1c742d0dac9458f2cdcd8da15 / q-2420eafe45d91cfc41b201c1f96dd6890374af0ec35b982ebbf9ab9f57448496
- 53/52: q-5b9d55afacff7537a2295dd6363ae304a10b6da78e47813f8e9e3319b0789c27 / q-6f796a8ba5ed0791a011371275c8b7ddcb00eee6d003b5e4c87a1bebc2bda79c
- 54/55: q-bf5885a121a7a78a4cf0afc933c2c986dadb38aa7666c5fcc2c64f73220eaee8 / q-c69240f24f8453217b5daaa404dc183b1eb66195884c8ccf9c88b9211c5d3e2d
- 55/54: q-d8c5e7b4fe1a8b93cb848f5d9c10accfb4b8c082e2e3042fd417082d86290598 / q-89b361ea09e4b88ad7cdc2b7baf2701381197b074940414a27afb585a3fb1156
Origen directo, nuevas unidades frecuencia ordinaria 1, reserva 0, un año, cero certificadas. Códigos editoriales pendientes; B sin plantilla. Asociaciones candidatas III.6/III.7/III.8/IV.5. Fuentes no abiertas. Siguiente A44–49. Sin producción.

## CERT-04D — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. Primera parte ordinaria. IDs Libre-2026-2026Libre1Mod1/Mod2:primera parte:0:N. Hash y grupo idénticos en cada pareja. A provisional; B missing.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 50/51 | q-8a7d3e64882733c23b33743e9110def47331b7f65cca9396aa07d7f76e5dc0a5 | q-82156c75abb7aac6c08d905c73710647dd3d336f2847f43618884810f96a63d4 | a |
| 51/50 | q-ae5fd73b749ee8af5599a32eb40b2a12273139d2ef7f99097f321a9bcab55b14 | q-a6c9beca4c94ffee43517a04a7d6c7922d2659c6f30f14e026593c30f563405e | c |
| 52/53 | q-ccc82927681050b85e4b63d68531b2b1a3c7b0a1c742d0dac9458f2cdcd8da15 | q-2420eafe45d91cfc41b201c1f96dd6890374af0ec35b982ebbf9ab9f57448496 | a |
| 53/52 | q-5b9d55afacff7537a2295dd6363ae304a10b6da78e47813f8e9e3319b0789c27 | q-6f796a8ba5ed0791a011371275c8b7ddcb00eee6d003b5e4c87a1bebc2bda79c | d |
| 54/55 | q-bf5885a121a7a78a4cf0afc933c2c986dadb38aa7666c5fcc2c64f73220eaee8 | q-c69240f24f8453217b5daaa404dc183b1eb66195884c8ccf9c88b9211c5d3e2d | b |
| 55/54 | q-d8c5e7b4fe1a8b93cb848f5d9c10accfb4b8c082e2e3042fd417082d86290598 | q-89b361ea09e4b88ad7cdc2b7baf2701381197b074940414a27afb585a3fb1156 | b |
