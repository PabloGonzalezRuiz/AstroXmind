---
navigation:
  id: Fuentes.NIST.FIPS186
  parent: Fuentes
  order: 44320
title: "NIST — Digital Signature Standard"
slug: fuentes/tecnologia/nist-fips186
---

[Fuente candidata](https://csrc.nist.gov/pubs/fips/186-5/final). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

<span id="ref-kb-ecdsa"></span>

## ECDSA

Firma digital basada en curvas elípticas; firma con clave privada y verifica con pública. No cifra el mensaje. La protección del número secreto por mensaje k, aleatorio o derivado de forma determinista según el esquema, es esencial: su exposición o generación defectuosa puede revelar la clave privada. El valor de firma (r, s) no es ese secreto. [FIPS 186-5 §§6.3–6.4](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf).

<h2 id="ref-ecdsa-2023-p69">ECDSA: naturaleza del algoritmo</h2>

✅ 2023 P69 A. Elliptic Curve Digital Signature Algorithm: algoritmo de firma digital de clave pública basado en curvas elípticas. Firma con clave privada, verifica con pública, protege integridad y autentica al firmante bajo las condiciones de confianza aplicables; no cifra el documento. C y D atribuyen categorías falsas: una organización reguladora es una entidad que dicta normas o supervisa, mientras que un protocolo de enlace define intercambios de tramas en el enlace. Ninguna de esas categorías define ECDSA, ni se nombra un organismo o protocolo específico. [NIST FIPS 186-5 §§2.2, 6](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf) · [Ficha del estándar](https://csrc.nist.gov/pubs/fips/186-5/final). IV.12. [Volver a la pregunta 69](doc:TAI.Examen.Y2023.S1#ref-q-1f60f5559959d8f36dcfc8fc0414a1cd2ecd14f047af8e5c2d7b302ef97ec9ea) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

⚠ 2023 supuesto II P11 A. ECDSA es el algoritmo de firma, no el algoritmo de huella SHA-384. [Volver a la pregunta 11](doc:TAI.Examen.Y2023.S5#ref-q-7315db8abc3ed5e5cb0365c8fbc3cb291c587d39fc1b9edee3bd97360c3dfd3e) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h3 id="ref-network-cabling-contrast">Cableado estructurado frente a algoritmo de firma</h3>

⚠ P69 B. ANSI/TIA-568 es un ejemplo real de familia de normas para cableado estructurado de telecomunicaciones (componentes, instalación, prestaciones y topología); no es la expansión de ECDSA ni un nombre citado por el distractor. [TIA-568](https://tiaonline.org/standard/tia-568/). IV.7. [Volver a la pregunta 69](doc:TAI.Examen.Y2023.S1#ref-q-1f60f5559959d8f36dcfc8fc0414a1cd2ecd14f047af8e5c2d7b302ef97ec9ea) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-dsa">DSA · firma digital histórica</h2>

⚠ 2023 supuesto II P11 D. Digital Signature Algorithm es un algoritmo de firma basado en logaritmo discreto, no función hash. [FIPS 186-5 introducción y anexo D](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf): no aprobado para generar nuevas firmas; permite verificar firmas previas. Estudiar diferencia histórica, no recomendar para nuevos sistemas. [Volver a la pregunta 11](doc:TAI.Examen.Y2023.S5#ref-q-7315db8abc3ed5e5cb0365c8fbc3cb291c587d39fc1b9edee3bd97360c3dfd3e) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
