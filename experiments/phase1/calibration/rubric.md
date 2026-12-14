# 03B.6A · Rúbrica calibrada v1 (experimental)

No modifica 05, E1 ni el catálogo. Aplicable a una evaluación posterior; no recalificar en silencio los dictámenes históricos. Estados PASS, PARCIAL, FAIL, NO_VERIFICABLE (NV). La severidad y el estado son independientes. No sumar puntos.

## Proyecciones
- Integridad de fuente/respuesta: SHA-256 de bytes, sin normalización. No equivale a igualdad de fuente y PMD.
- Exacto proyectado: segmentos reales de lectura en preorden, retirar únicamente cabecera identificada, excluir descriptores y contadores editoriales mediante el motor, incluir marcadores originales. Unir con un espacio U+0020, sin reconstruir LF de fuente. Comparación de cadenas exacta. Documentar que el motor ya colapsa espacios internos. No equivale a reconstrucción byte a byte de la fuente.
- Normalizado: misma proyección y fuente, colapsar secuencias de Unicode White_Space a U+0020 y retirar espacios exteriores; no modificar mayúsculas, puntuación, acentos, caracteres invisibles no incluidos, orden ni aplicar NFC. La regla 8/V04 de 05 exige esta igualdad, no la igualdad exacta anterior.
- Si falta consumidor, indicar proyección estática y no certificar Eco ni motor. Envoltura recibida distinta de envoltura generada: desconocido cuando el transporte la pudo eliminar.

## Matriz de 16 criterios
| Criterio | PASS / evaluación | Fallo o reserva |
|---|---|---|
| 1 Sintaxis y atributos | lista y catálogo cerrado válidos, envoltura registrada aparte | FAIL cuerpo inválido; NV envoltura de origen desconocida |
| 2 Literal exacto | comparación exacta definida arriba | FAIL diagnóstico si difiere, menor si 3 PASS; nunca por sí solo pérdida léxica |
| 3 Literal normalizado | igualdad definida arriba | FAIL crítico por cualquier diferencia |
| 4 Jerarquía | todas las dependencias relevantes representadas sin alcance incorrecto | PARCIAL relación implícita; FAIL relación contradictoria |
| 5 Cabecera | raíz única, título exacto, tema y lectura según contrato | FAIL si incumple |
| 6 Numeración original | secuencia, ámbito y jerarquía preservados | FAIL por marcador o ámbito incorrecto |
| 7 Numeración editorial | sólo miembros reales, coherencia de atributos y herencia efectiva | PARCIAL si duda; FAIL contador indebido |
| 8 Descriptores | forma, no lectura, utilidad y asociación no ambigua | PARCIAL agrupación visual ambigua; FAIL descriptor leído o sustitución de literal |
| 9 Segmentación | unidades de estudio conservan dependencias y significado | PARCIAL cortes mejorables; FAIL ruptura de significado |
| 10 Puntuación | secuencia y posición en literal conservadas | FAIL alteración |
| 11 Saltos | límites naturales, coma y conector en orden, no separar locuciones breves | PARCIAL estética; FAIL si cambia literal o sentido |
| 12 Conjunciones | texto y alcance conservados | FAIL sustitución o cambio de alcance |
| 13 Cantidades | tiempo o miembros relevantes juntos, legibles, negrita y celda propia según 05 | PARCIAL omisión visual; FAIL alteración de valor/unidad |
| 14 Eco | proyección real conserva texto y excluye editorial; física se informa aparte | NV sin motor; FAIL pérdida o inclusión indebida |
| 15 Identidad | fuente, solicitud, respuesta y condiciones acreditadas | NV datos faltantes; FAIL hash inconsistente |
| 16 Consumidor | render real, relaciones y exportación/importación verificadas según subpruebas | NV pruebas faltantes; FAIL regresión reproducible |

## Alcance y asociación
Antes de juzgar la propuesta, identificar en fuente el fragmento gobernante, miembros afectados, exclusiones y orden. Guardar evidencia por fragmento y posición, no inferir por color o celdas. Un padre debe gobernar todos sus descendientes semánticos; un marcador original gobierna el apartado. Probar cobertura de miembros y exclusión de no afectados. Un descriptor que identifica un grupo debe ser padre de su grupo contiguo si se adopta esa política E2; en 05 existente una etiqueta hermana puede ser válida si asociación inequívoca. No penalizar retrospectivamente con la política propuesta.
Condición antepuesta puede gobernar consecuencias contiguas; excepción pospuesta no se puede convertir en padre de texto previo sin alterar preorden. Mantener unidad textual o grupo editorial no legible con orden preservado; no inventar alcance si fuente ambigua. El árbol no expresa aristas arbitrarias: en relaciones cruzadas no forzar profundidad falsa.

## Severidad y decisión
Crítica: pérdida/adición literal normalizada, cambio de significado jurídico, identidad/hash inconsistente, corrupción o pérdida irreversible demostrada. Mayor: ámbito requerido no explícito y relevante para estudio, estructura inválida o numeración incorrecta sin alteración demostrada del significado; bloquear promoción. Menor: estilo, segmentación mejorable, literal exacto distinto pero normalizado igual, etiqueta redundante sin ambigüedad material. NV no es PASS ni FAIL; bloquea aprobación si control requerido. Causa: regla ausente/ambigua/contradictoria, incumplimiento demostrado, validador/consumidor demostrado por prueba, limitación representacional o evidencia insuficiente. No atribuir sin contraste.
Calibrar revisores con ejemplos públicos positivos/negativos (no reserva), dos dictámenes separados sobre mismos ejemplos, resolver discrepancias por regla y no por mayoría; congelar rúbrica antes de una nueva reserva. No certificar calibración hasta ejecutar ese ejercicio.
