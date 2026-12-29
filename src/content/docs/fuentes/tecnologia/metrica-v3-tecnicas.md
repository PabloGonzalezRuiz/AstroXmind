---
navigation:
  id: Fuentes.METRICA.V3.Tecnicas
  parent: Fuentes
  order: 45440
title: "MÉTRICA v3 — Técnicas y prácticas"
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

## Diagrama de clases — relaciones

⚠ Pregunta 45 de 2023 ANULADA por CPS; no se atribuye acierto a ninguna letra. El enunciado coincide con la explicación de agregación del manual oficial; composición es un caso particular de agregación. Se conserva el contraste sin inferir causa administrativa de anulación. Son conceptos del programa III.4, no obsoletos: esta pregunta no suma aciertos ni peso de frecuencia puntuable, otras apariciones se contrastarán en sus lotes. [MÉTRICA v3, Técnicas y Prácticas, Diagrama de clases, pp. 13–16](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf#page=14).

<h3 id="ref-kb-oop-generalization">Herencia (generalización/especialización)</h3>

Relación «es un»: subclase deriva atributos/métodos de una superclase. Ejemplo: bicicleta es un vehículo. UML: triángulo hueco hacia el tipo general.

<h3 id="ref-kb-oop-association">Asociación</h3>

Vínculo estructural entre clases; puede especificar roles, multiplicidad y navegabilidad. Ejemplo: alumno se matricula en asignatura. UML: línea continua; no implica por sí sola propiedad de partes.

<h3 id="ref-kb-oop-aggregation">Agregación</h3>

Relación jerárquica todo–parte. La agregación compartida suele representarse con rombo hueco en el extremo del todo; la semántica detallada depende del modelo. Ejemplo: equipo y sus miembros. La definición de MÉTRICA coincide conceptualmente con D, pero la pregunta está anulada.

<h3 id="ref-kb-oop-composition">Composición</h3>

Caso particular de agregación con propiedad más fuerte. UML: rombo relleno en el todo; una parte-objeto pertenece como máximo a un compuesto a la vez y, mientras pertenezca a él, se destruye con él. Puede retirarse previamente si el modelo lo permite; UML no prescribe creación simultánea ni toda la semántica temporal. [OMG UML 2.5.1 §9.5.3](https://www.omg.org/spec/UML/2.5.1/PDF). No confundir con una simple asociación ni afirmar que composición y agregación sean mutuamente excluyentes en la taxonomía de MÉTRICA.

[Volver a la pregunta 45](doc:TAI.Examen.Y2023.S1#ref-q-a1446dd5671443ba0e654c663dc3c2cc05937d8f8c9bb0a4085b0f769c5a9988) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Diagrama de flujo de datos

<h3 id="ref-kb-dfd">DFD</h3>

⚠ 2023 P46 C. Técnica para modelar procesos y cómo transforman y hacen circular los datos, con entidades externas, procesos, almacenes y flujos. Descompone sucesivamente procesos de lo general a lo detallado y mantiene consistencia entre niveles. No es un diagrama de interacción entre objetos de un escenario específico. [MÉTRICA v3, pp. 34–36](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf#page=35). [Volver a la pregunta 46](doc:TAI.Examen.Y2023.S1#ref-q-22209242996440d90b820ca8dfb0d8cd7b0a403c89b58d42c5d70125bd7d7a10) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Prácticas

<h3 id="ref-metrica-diagrama-representacion">Diagrama de representación</h3>

⚠ 2023 P46 B. Es una práctica **real** de MÉTRICA v3 (p.131): representación gráfica libre de una situación concreta para la que no hay una técnica/práctica específica. Se describe lo representado y, si hace falta, la notación utilizada. Ejemplo del manual: mapa de navegación entre pantallas de una aplicación. No es el nombre de la técnica que desarrolla un escenario de caso de uso. [MÉTRICA v3, p.131](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf#page=132). [Volver a la pregunta 46](doc:TAI.Examen.Y2023.S1#ref-q-22209242996440d90b820ca8dfb0d8cd7b0a403c89b58d42c5d70125bd7d7a10) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-theory-2023-p58">Integración en MÉTRICA v3</h2>

✅ 2023 P58 D. Las pruebas de integración verifican el ensamblaje e interfaces entre componentes; las de sistema comprueban el sistema integrado, las de implantación su operación en el entorno previsto y las de regresión efectos no deseados de cambios. [MÉTRICA v3, Técnicas, p. 144](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf#page=145).

<h2 id="ref-theory-2023-p59">CSI 6.1: manuales de usuario</h2>

✅ 2023 P59 D. El participante indicado es el Equipo del Proyecto, no usuarios expertos, consultor ni equipo de formación. [MÉTRICA v3, Construcción, p. 15](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Construccion_del_Sistema_de_Informacion.pdf#page=15).
