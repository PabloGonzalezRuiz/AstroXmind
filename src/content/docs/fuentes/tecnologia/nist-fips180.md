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

✅ 2023 supuesto II P11 C. SHA-384 es una función hash SHA-2; ECDSA y DSA son algoritmos de firma; MD5 es un hash criptográficamente roto. La compatibilidad concreta de AutoFirma 1.8.2 queda pendiente de manual histórico. [NIST FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final).
