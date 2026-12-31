---
navigation:
  id: Fuentes.NIST.SP80063B
  parent: Fuentes
  order: 44330
title: "NIST — autenticación"
slug: fuentes/tecnologia/nist-sp800-63b
---

[Fuente candidata](https://pages.nist.gov/800-63-4/sp800-63b.html). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## Contraseñas

La longitud y evitar valores comprometidos son esenciales. SP 800-63B-4 exige mínimo 15 caracteres para factor único y 8 si se admite como parte de MFA; no impone composición ni rotación periódica sin compromiso. Almacenamiento con sal y función de derivación adecuada.

<h2 id="ref-kb-mfa">Autenticación multifactor (MFA)</h2>

- Conocimiento
  - Contraseña
  - PIN
- Posesión
  - Token
  - Teléfono
  - Llave
- Inherencia
  - Huella
  - Iris
  - Biometría
- Regla
  - Al menos dos categorías distintas
  - Huella + iris no son dos factores distintos

[Referencia 1](https://pages.nist.gov/800-63-4/sp800-63b.html) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-kb-password-strength-contraste">Frases de contraseña y recomendaciones históricas</h2>

La CPS de 2026, teoría, pregunta 69, seleccionó construir frases cortas sin sentido como recomendación CCN-CERT. El principio es evitar datos personales o secuencias previsibles y emplear contraseñas suficientemente largas/únicas; no equivale a fijar un mínimo universal de siete caracteres. Diferenciar la letra histórica y el criterio de longitud del NIST SP 800-63B-4.

Fuentes: [Referencia 1](https://www.ccn-cert.cni.es/es/800-guia-esquema-nacional-de-seguridad/534-ccn-stic-821-normas-de-seguridad-en-el-ens-anexo-v/file.html) · [Referencia 2](https://pages.nist.gov/800-63-4/sp800-63b.html).

<h2 id="ref-kb-mfa-contraste">MFA: factores y autenticación por SMS</h2>

La combinación de contraseña (conocimiento) con código recibido en dispositivo bajo control (posesión) puede ser doble factor. Dos modalidades biométricas pertenecen ambas a inherencia y no constituyen dos factores diferentes. NIST restringe la autenticación fuera de banda mediante red telefónica (incluido SMS) por riesgos de SIM swap y otros; debe distinguirse el concepto examinado de la recomendación de seguridad real.

Fuentes: [Referencia 1](https://pages.nist.gov/800-63-4/sp800-63b.html).

<h2 id="ref-mfa-2023-sii9">Doble factor y SMS</h2>

✅ 2023 supuesto II P9 C. Contraseña más código SMS combina conocimiento y posesión cuando se verifica independientemente. SMS solo no implica MFA; es un mecanismo restringido y menos resistente al phishing. A y B no identifican dos factores; D designa uno.

Véase [MFA y factores](doc:Fuentes.NIST.SP80063B#ref-kb-mfa-contraste). C presupone que SMS se añade al factor previo (p. ej. contraseña); ni SMS aislado ni dos contraseñas bastan. NIST 800-63B-4 §3.1.3.3 restringe PSTN y exige alternativas; vigilar cambio de SIM o portabilidad. A y B son expresiones genéricas, no identifican dos factores; D es lo contrario. IV.6. [Volver a la pregunta 9](doc:TAI.Examen.Y2023.S5#ref-q-5ffbf9e1d0777873052c979eb24d6f1ee1ed812165a44754808055b6e862aabd) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
