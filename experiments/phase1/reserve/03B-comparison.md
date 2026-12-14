# PMD-AI-03B.4–5 · Cierre de recepción y comparación exploratoria

Fecha 2026-12-14. Base 8885304ec2e880ea8fe3375e507417c9c56892be. PR #225.

Cuatro PDF de evaluación recibidos; se empleó la versión completa del cuarto y se conservó la incompleta como antecedente. SHA-256 calculados sobre archivos intactos, matriz visual congelada antes de abrir la clave; custodia privada fuera del repositorio. Hash de matriz previa al desvelado: 6e7ee2f45b614ba0da787b04b3acc2a0842cc553da9edc6d58e4c728f9012316. Los PDF son imágenes sin capa de texto; barras superpuestas ocultan fragmentos. No completar por inferencia las etiquetas ocultas. Los informes declaran revisión individual; aislamiento funcional no acreditado completamente. No se repiten ni simulan dictámenes.

## Matriz tras desvelar
P=PASS, R=PARCIAL, F=FAIL, N=NO_VERIFICABLE, ?=estado oculto. Se distingue valoración del dictamen de comprobación técnica previa.

| Criterio | A 05 | A E1 | B 05 | B E1 |
|---|---|---|---|---|
| 1 Sintaxis y atributos | P | P | P | P |
| 2 Literal exacto | P | R | F | F |
| 3 Literal normalizado | P | P | P | P |
| 4 Jerarquía y dependencia gramatical | R | R | R | ? |
| 5 Cabecera y raíz única | P | P | P | P |
| 6 Numeración original | P | P | P | P |
| 7 Numeración editorial | P | P | P | P |
| 8 Descriptores | P | R | P | P |
| 9 Segmentación | R | R | R | R |
| 10 Puntuación | P | ? | P | P |
| 11 Saltos visuales | P | P | P | P |
| 12 Conjunciones | P | P | P | P |
| 13 Cantidades | P | P | P | P |
| 14 Eco proyectado | P | P | P | P |
| 15 Identidad | N | N | N | N |
| 16 Consumidor TreeTable | N | N | N | N |

En A E1 el texto del informe confirma puntuación conservada sin permitir leer la etiqueta 10. En B E1 se describe alcance implícito de condiciones y excepciones, sin permitir leer la etiqueta 4. En A 05 y B 05 la etiqueta verde de descriptores es parcialmente visible. Envoltura original y Eco físico no verificados. No sumar puntos ni convertir los estados en aprobaciones.

## Comparación y clasificación de causas
- Literal normalizado 4/4, sin pérdida léxica acreditada. Diferencias en criterio 2: A 05 recompone saltos por apartados y declara PASS; A E1 declara PARCIAL; ambos B declaran FAIL por saltos/espacios. La comprobación estática común anterior compara con espacios entre segmentos y obtiene exacto 0/4, normalizado 4/4. Causa: definición/proyección y aplicación no uniforme de rúbrica, no regresión textual demostrada de E1 ni defecto acreditado del motor.
- A: descriptores de E1 incluyen etiquetas adicionales para destinatarios y plazo; el dictamen observa asociación por secuencia y no por relación padre-hijo. Descenso P a R, causa probable regla ambigua/representación; el contrato no obliga inequívocamente a que cada descriptor sea padre. Ambos mantienen condición, obligaciones y excepción como ramas hermanas; alcance común no explícito. A E1 tiene discrepancia mayor sobre ese alcance; no se atribuye causalmente al anexo.
- B: las diferencias de agrupación de audiencia previa y predicados no resuelven su alcance. E1 vincula correctamente el plazo máximo sólo a la prolongación del aislamiento, también presente en 05; no es mejora diferencial acreditada. Numeración, cantidades temporales, saltos y conjunciones conservados. Causa probable regla insuficientemente precisa/representación; no hay error léxico ni semántico de significado demostrado por ello.
- Hipótesis 05-E1 sobre saltos y numeración: ambos prompts pasan los criterios 7, 11, 12 y 13; no se demuestra beneficio diferencial. El anexo no prescribe de forma inequívoca una topología de alcance común. No confundir cumplimiento de sintaxis con dependencia gramatical.
- Evaluadores no ejecutaron consumidor real; no imputar defectos a parser, generador o validador sin evidencia específica. Identidad, envoltura y ejecución real siguen sin acreditar. Dos casos, una salida por variante/caso, configuración no plenamente controlada y valoración entre evaluadores no calibrada: resultado exploratorio, sin ganador ni causalidad.

## Decisión y dependencias
03B.4 recepción y extracción cerradas con reservas; 03B.5 comparación documental exploratoria completada, diagnóstico causal definitivo pendiente de 03B.3 y controles adicionales. Mantener 05 como referencia existente, no promover E1. Antes de diseñar E2, ejecutar consumidor real en Node 24 con dependencias y evidencias privadas, unificar criterio exacto frente a normalizado y explicitar criterios de alcance, asociación de descriptores, severidad y evaluación. Separar hipótesis y ejemplos de regresión de una nueva reserva inédita. No modificar prompt, pin, motor o producción; no fusionar, publicar originales ni iniciar fase 2.