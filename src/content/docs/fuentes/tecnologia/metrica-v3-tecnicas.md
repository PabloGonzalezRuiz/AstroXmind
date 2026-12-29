---
navigation:
  id: Fuentes.METRICA.V3.Tecnicas
  parent: Fuentes
  order: 45440
title: "MÉTRICA v3 — Técnicas y prácticas: modelo entidad/relación extendido"
slug: fuentes/tecnologia/metrica-v3-tecnicas
---

Fuente canónica parcial ampliable: [manual oficial de MÉTRICA v3, Técnicas y Prácticas](https://administracionelectronica.gob.es/pae_Home/dam/jcr%3Ada7d91fa-d6bd-467c-be32-a72e27c603b3/METRICA_V3_Tecnicas.pdf#page=63), pp. 61–63. Programa III.1. Solo se recuperan los conceptos necesarios (no es el manual completo).

## Modelo entidad/relación extendido

<h3 id="ref-kb-er-entity">Entidad y tipo de entidad</h3>

✅ 2023 P36 C. Una entidad representa aquello real o abstracto sobre lo que se desea conservar información en la base de datos. El tipo de entidad reúne las características comunes de sus ocurrencias. Una entidad débil depende de otra para su existencia; una regular existe por sí misma. Ejemplo: EMPLEADO, con una ocurrencia por empleado.

<h3 id="ref-kb-relational-domain">Dominio</h3>

⚠ P36 B (afirmación alterada). Conjunto nombrado de valores homogéneos admisibles. En MÉTRICA tiene existencia independiente de entidades, relaciones y atributos. Ejemplo: conjunto de fechas válidas. Un dominio puede utilizarse para varios atributos.

<h3 id="ref-kb-er-attributes">Atributo</h3>

⚠ P36 A (afirmación alterada). Propiedad que identifica o describe el tipo de entidad; se define sobre **un** dominio. Ejemplo: fecha de alta de EMPLEADO sobre el dominio fecha.

<h3 id="ref-kb-relational-key">Identificador principal, clave candidata y superclave</h3>

⚠ P36 D (definición incompleta). El manual describe el identificador principal como grupo mínimo de atributos que identifica de manera unívoca cada ocurrencia. En el modelo relacional, una superclave garantiza unicidad; una clave candidata es una superclave **mínima por inclusión** (ningún atributo se puede retirar manteniendo unicidad). Puede haber varias y una es elegida como primaria. D omite minimalidad: describe una condición necesaria, no una definición suficiente de clave candidata; no negar que una candidata identifica unívocamente. Véase [Elmasri y Navathe, §5.2.2](https://eecs.csuohio.edu/~sschung/cis430/Fundamentals-of-Database-Systems-Pearson-2015-Ramez-Elmasri-Shamkant-B.-Navathe.pdf).

[Volver a la pregunta 36](doc:TAI.Examen.Y2023.S1#ref-q-a50a93a336d0ea48e8fcb089b0bafb144281bb5259184fbacddc7ae3fec421e7) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
