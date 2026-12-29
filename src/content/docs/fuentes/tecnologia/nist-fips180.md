---
navigation:
  id: Fuentes.NIST.FIPS180
  parent: Fuentes
  order: 44310
title: "NIST — Secure Hash Standard"
slug: fuentes/tecnologia/nist-fips180
---

[Fuente candidata](https://csrc.nist.gov/pubs/fips/180-4/upd1/final). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

<span id="ref-kb-hash-integrity"></span>

## Integridad mediante hash

SHA-256 produce un resumen de 256 bits. Comparar con un resumen de confianza permite detectar cambios; un hash sin autenticación no protege frente a sustitución deliberada de ambos valores.

<h2 id="ref-hash-2023-sii11">Huella SHA-384</h2>

✅ 2023 supuesto II P11 C. **AutoFirma 1.8.2** permite SHA384: verificado en el código original de la etiqueta v1.8.2 (commit b614eff7a4494359c85dc65afbf2480a6098dfc8), [PreferencesPanelGeneral.java](https://github.com/ctt-gob-es/clienteafirma/blob/b614eff7a4494359c85dc65afbf2480a6098dfc8/afirma-simple/src/main/java/es/gob/afirma/standalone/ui/preferences/PreferencesPanelGeneral.java#L330-L339) y [PreferencesManager.java](https://github.com/ctt-gob-es/clienteafirma/blob/b614eff7a4494359c85dc65afbf2480a6098dfc8/afirma-simple/src/main/java/es/gob/afirma/standalone/ui/preferences/PreferencesManager.java#L137-L145). El desplegable ofrece SHA1, SHA512, SHA384 y SHA256; la presencia de SHA1 histórica no implica que sea recomendable. SHA-384 (SHA-2) produce una huella de 384 bits, [FIPS 180-4 §6.5](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf). No es algoritmo de firma independiente: se combina con mecanismo de firma y clave.
  
- A: [ECDSA](doc:Fuentes.NIST.FIPS186#ref-ecdsa-2023-p69) algoritmo de firma de curva elíptica, no huella.
- B: [MD5](doc:Fuentes.NIST.FIPS180#ref-kb-md5) hash de 128 bits no apto para firmas por colisiones.
- D: [DSA](doc:Fuentes.NIST.FIPS186#ref-kb-dsa) algoritmo de firma, retirado para nuevas firmas en FIPS 186-5.

IV.12. [Volver a la pregunta 11](doc:TAI.Examen.Y2023.S5#ref-q-7315db8abc3ed5e5cb0365c8fbc3cb291c587d39fc1b9edee3bd97360c3dfd3e) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-md5">MD5 · huella histórica no apta para firmas</h2>

⚠ 2023 supuesto II P11 B. Message Digest 5 produce 128 bits; colisiones conocidas invalidan su uso para firmas o integridad criptográfica adversarial. [RFC 6151 §2](https://www.rfc-editor.org/rfc/rfc6151.html). No confundir checksum no adversarial con seguridad. [Volver a la pregunta 11](doc:TAI.Examen.Y2023.S5#ref-q-7315db8abc3ed5e5cb0365c8fbc3cb291c587d39fc1b9edee3bd97360c3dfd3e) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
