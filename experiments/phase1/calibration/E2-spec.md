# 03B.6B · Especificación de hipótesis 05-E2 (no es un prompt)

Estado: diseño preliminar condicionado a 03B.3 y calibración interevaluador. No añadir a constructor, selección, catálogo ni producción.

## Capacidad observada en código
En AstroXmind ccbfe59, semanticLabRows usa treeBreakMarkdown → micromark/GFM → buildTreeTableRows. TreeTable asigna parent/key por árbol y conserva referenceId opcional; roles y readable son locales, numbering heredable. treeReadingSegments ordena por key numérica, recupera marcadores originales y originalLabelHtml, excluye contenido no legible y colapsa espacios. El render conserva parent/level en atributos DOM. El catálogo generativo 05 sólo permite cuatro propiedades: no añadir id, enlaces, scope ni referencias cruzadas aunque el motor completo admita id. Un identificador por posición no demuestra persistencia.
El código permite anidar grupos de descriptores no legibles sin ocultar automáticamente sus hijos, pero la compatibilidad exacta con numeración heredada, plegado, geometría y round-trip debe probarse. No se acredita conservación XMind↔PMD por inspección de TreeTable. El pin efectivo de AstroXmind es 0a9b5ec5e495a1da5f8539da6e59ff9823c359be; da322a39 era baseline documental anterior. La restauración vinculada rechaza topología; no acredita generación nativa desde lista compacta. Ver [casos y round-trip](scope-roundtrip.md).

## Hipótesis a contrastar
H1. Usar padre común sólo si todos sus descendientes relevantes dependen de él; verificar miembros y exclusiones explícitos.
H2. Descriptor de agrupación no legible sólo cuando necesario, como padre de un tramo contiguo bien delimitado; no imponer descriptores nuevos en todas las celdas.
H3. En excepción pospuesta o complemento compartido no representable por un único padre sin cambiar preorden, preferir una unidad textual con saltos internos o un grupo neutro no legible que preserve orden, sin convertir la excepción en padre de lo anterior. No afirmar que agrupar resuelve por sí solo una relación cruzada.
H4. Mantener cantidades, conectores, números originales y unidades; explicitar numbering=none donde no hay enumeración; no numerar condición/efecto/excepción por mera separación.
H5. Si dos dependencias se cruzan y no caben en un árbol sin falsear orden o significado, preservar unidad o pedir revisión; no inventar propiedades ni duplicar texto.
H6. Mantener contrato V04 y envoltura; exactitud proyectada es diagnóstico separado.

## Pruebas necesarias
- Casos de desarrollo nuevos no reservados: condición antepuesta con dos consecuencias, excepción pospuesta común y excepción de un único miembro, condición intercalada, coordinaciones con complemento común/exclusivo, descriptor padre frente a hermano, herencia editorial y cantidad indivisible. Cada caso incluye fuente, propuesta positiva/negativa, miembros y exclusiones esperadas y orden.
- Verificar proyección normalizada, mapa parent/key, metadatos de lectura, numeración, HTML y plegado real; pruebas de mutación deben detectar cambio de padre aunque literal sea idéntico.
- Validar PMD→XMind→PMD con pin real, comparar estructura ordenada, texto, roles, readable y numeración; IDs sólo si existen y según contrato correspondiente, no por posición. Revisión física posterior no sustituida por estas pruebas.
- Comparar 05 vs futuro E2 con nueva reserva congelada, condiciones constantes acreditadas, múltiples casos y dictámenes calibrados; casos A/B revelados sólo regresión. Ninguna mejora se declara si hay regresión crítica/mayor o evidencia insuficiente.
