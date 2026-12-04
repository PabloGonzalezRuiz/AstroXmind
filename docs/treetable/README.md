# TREETABLE-AI-01 — Generación inteligente de tablas árbol

Estado: investigación abierta; ninguna regla ni salida aceptada. Base: 7b03ec06. No modifica el componente, programa, catálogo ni artículos originales.

## Objetivo
Convertir texto arbitrario en Markdown anidado apto para TreeTable mediante un prompt versionado que aprenda los criterios de elaboración de Pablo González Ruiz. Separar análisis lingüístico, representación neutral y adaptadores Astro/XMind. No confundir estilo visual con segmentación.

## Documentación prevista
- [Especificación técnica](01-especificacion-tecnica.md): contrato real del componente y adaptadores, pendiente de cotejo.
- [Investigación de estilo](02-investigacion-estilo.md): evidencias nativas, contraste literal, incertidumbres.
- [Reglas de transformación](03-reglas-transformacion.md): reglas identificadas, ejemplos positivos y negativos, estado de aceptación.
- [Prompt generador](04-prompt-generador.md): candidato ejecutable, versionado.
- [Prompt validador](05-prompt-validador.md): auditoría independiente.
- [Casos de prueba](06-casos-de-prueba.md): entrada, referencia, candidato, cobertura, correcciones.
- [Historial de aprendizaje](07-historial-aprendizaje.md): decisiones expresas del usuario.
Los enlaces salvo el generador son destinos previstos, todavía no creados.

## Método
Examinar Constitución nativa (arts. 1–9, 14–55, 56–68, 97–99), cotejar con Markdown oficial de la revisión base y buscar otros mapas pertinentes. Distinguir evidencia nativa, artefactos de importación, posible elaboración asistida y decisiones expresas. No publicar originales privados. Registrar por regla ejemplos, contraejemplos, procedencia y confianza. No asumir que una tabla existente es aceptada ni literal.

## Validación
Ensayar artículos 10 y 81 sin modificar sus páginas. Conservar literal aparte; verificar cobertura por apartado, orden de lectura, negaciones, coordinación, alcance, condiciones, excepciones, plazos y referencias. Comprobar sintaxis con parser y renderizador reales antes de declarar compatibilidad. Separar pruebas automáticas de revisión humana. Incorporar correcciones al prompt y repetir regresiones. No aplicar masivamente sin autorización.

## Integración futura
Vincular desde documentación técnica TreeTable al generador y validador cuando estén revisados. La IA produce estructura, el motor representa; no introducir dependencias del proveedor de IA en el componente.