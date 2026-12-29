---
navigation:
  id: Fuentes.ETSI.PAdES
  parent: Fuentes
  order: 44350
title: "ETSI — PAdES"
slug: fuentes/tecnologia/etsi-pades
---

[Fuente candidata](https://www.etsi.org/deliver/etsi_en/319100_319199/31914201/). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## PAdES

Firma avanzada integrada en PDF; perfiles baseline B, T, LT y LTA. El formato por sí solo no determina que la firma sea cualificada.

<h2 id="ref-kb-signature-pades-contraste">Formatos de firma y firmantes múltiples</h2>

- PAdES es PDF Advanced Electronic Signatures: firma integrada en PDF; no es un formato propietario avanzado de Office.
- CAdES utiliza CMS; XAdES utiliza XML. Detached: el documento está separado; enveloping: el objeto firmado está dentro del elemento de firma; enveloped: la firma se integra en el documento firmado.
- Cofirma: firmantes paralelos sobre el mismo contenido; contrafirma: un firmante firma otra firma. Diferenciar formato de firma y condición jurídica de firma cualificada.
La pregunta CPS 2023, teoría, 70 es negativa: d es la alternativa incorrecta.

Fuentes: [Referencia 1](https://www.etsi.org/deliver/etsi_TR/102900_102999/102923/01.01.01_60/tr_102923v010101p.pdf) · [Referencia 2](https://www.etsi.org/deliver/etsi_sr/001600_001699/001604/01.01.01_60/sr_001604v010101p.pdf).

<h2 id="ref-signature-2023-p70">Cofirma y formatos de firma</h2>

✅ 2023 P70 D (incorrecta). PAdES significa PDF Advanced Electronic Signatures: firmas digitales integradas en PDF, apoyadas en ISO 32000. No es «Propietario Avanzado» ni el formato propio de Microsoft Office. El [portal oficial de firma electrónica](https://firmaelectronica.gob.es/ciudadanos/cosas-deberias-saber/formatos-firma) asocia los formatos de firma de Microsoft Office y Open Office con OOXML y ODF, respectivamente. [ETSI EN 319 142-1 §4.1](https://www.etsi.org/deliver/etsi_en/319100_319199/31914201/01.03.01_60/en_31914201v010301p.pdf). No se deduce la condición legal cualificada solo del formato. IV.12. [Volver a la pregunta 70](doc:TAI.Examen.Y2023.S1#ref-q-aec27300bf80a272e66d3056ac8d8554d9aea6da3c31ec282ab425e9ad605af7) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-signature-cosign">Cofirma y contrafirma</h3>

⚠ P70 A. En cofirma varios firmantes firman el contenido al mismo nivel, sin que una firma deba acreditar la firma anterior; el orden conceptual no importa. En contrafirma una firma refrenda otra firma, por lo que existe dependencia. No equivale a que cualquier serialización pueda reordenarse sin validar su integridad. [Portal oficial: firmas múltiples](https://firmaelectronica.gob.es/ciudadanos/cosas-deberias-saber/formatos-firma). [Volver a la pregunta 70](doc:TAI.Examen.Y2023.S1#ref-q-aec27300bf80a272e66d3056ac8d8554d9aea6da3c31ec282ab425e9ad605af7) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-signature-xades">XAdES — firma avanzada XML</h3>

⚠ P70 B. XML Advanced Electronic Signatures amplía XML Signature con propiedades cualificadoras firmadas y no firmadas; la estructura de firma es XML, sin que el original deba ser texto XML o estar en ese fichero. [ETSI EN 319 132-1 v1.2.1 §1](https://www.etsi.org/deliver/etsi_EN/319100_319199/31913201/01.02.01_60/en_31913201v010201p.pdf) · [Portal oficial](https://firmaelectronica.gob.es/ciudadanos/cosas-deberias-saber/formatos-firma). [Volver a la pregunta 70](doc:TAI.Examen.Y2023.S1#ref-q-aec27300bf80a272e66d3056ac8d8554d9aea6da3c31ec282ab425e9ad605af7) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-xades-placement">XAdES — relación firma y documento</h3>

⚠ P70 C. La clasificación distingue tres disposiciones, no siempre una posición dentro del propio fichero:

| Modalidad | Relación entre firma y contenido |
| --- | --- |
| Detached (despegada) | Contenido externo al elemento Signature; puede estar fuera del fichero o ser un nodo hermano. |
| Enveloping (envolvente) | El objeto firmado está dentro del elemento Object de Signature. |
| Enveloped (envuelta) | Signature se inserta en el documento XML firmado; la firma no se incluye a sí misma en su cálculo. |

El portal divulgado por la Administración usa la expresión del enunciado; W3C precisa el caso externo. Se mantiene la respuesta oficial D, sin convertir la formulación general de C en una regla absoluta. [W3C XML Signature 1.1, terminología](https://www.w3.org/TR/xmldsig-core/) · [Portal oficial](https://firmaelectronica.gob.es/ciudadanos/cosas-deberias-saber/formatos-firma). [Volver a la pregunta 70](doc:TAI.Examen.Y2023.S1#ref-q-aec27300bf80a272e66d3056ac8d8554d9aea6da3c31ec282ab425e9ad605af7) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
