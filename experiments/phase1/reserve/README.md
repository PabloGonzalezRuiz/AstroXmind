# PMD-AI-03A · Reserva sintética v1 · 14-12-2026

Base de PR #225 en 5b9a7a9. [A](A.txt) trata el préstamo de telares de niebla. [B](B.txt) regula el traslado de semillas resonantes con apartados, letras y ordinales. Ficción sin valor jurídico. Se diseñaron para probar las capacidades solicitadas. Ningún texto incorpora maquetación esperada. La búsqueda de las dos expresiones temáticas en el árbol de partida no dio coincidencias. No acredita novedad universal ni desconocimiento por un modelo.

## Registro y reproducción

| Paso | Dependencia | Estado y evidencia | Coste y autonomía |
|---|---|---|---|
| A P0 | Base | dd20cdf, [fuentes congeladas](sources.json), UTF-8 sin LF final | Bajo, local |
| B y C P0 | A | 4893166, [cuatro solicitudes](requests.json), 4 hashes distintos y reproducción idéntica | Bajo, preparación autónoma |
| D P0 | B | [Diagnóstico](validate.mjs) y [pruebas](reserve.test.mjs), 8 aprobadas sin respuestas de la reserva | Bajo, local |
| E P0 | C y D | Matriz preparada, 0 de 4 respuestas. Falta contexto independiente autorizado | Revisión independiente |
| F P1 | A–E | Registro en la PR. Reversión mediante retirada de esta carpeta y su enlace antes de integrar | Bajo, local |

Desde experiments/phase1/reserve con Node 24, ejecutar `node packets.mjs DIRECTORIO_VACIO` y contrastar stdout con requests.json. No sobrescribe paquetes. Para reproducir las pruebas usar `node --test reserve.test.mjs`. Los controles usan el ejemplo público del contrato y mutaciones, jamás una respuesta a A o B. La selección de documentos se limita a fuentes, hashes congelados, constructor y reglas. Se verifica la igualdad completa del mensaje, fuente única y ausencia de la otra fuente. Sólo cambia el anexo entre variantes de un caso. Los ejemplos generales del contrato permanecen intactos.

## Protocolo individual

Separar los cuatro TXT. Entregar sólo uno por contexto manual limpio autorizado sin memoria, herramientas, repositorio, historial, referencias, salidas previas ni rúbrica. No entregar el directorio ni este documento. Mantener modelo, configuración y condiciones constantes, registrar los valores observables y marcar los desconocidos. No ejecutar desde la sesión que diseñó los casos. El aislamiento de los bytes no controla los permisos del entorno. No existen soluciones de referencia para estos casos. No usar la evaluación como aprobación.

Por cada devolución, antes del cotejo, ejecutar en un directorio de trabajo privado con rutas adecuadas:

```sh
node validate.mjs NOMBRE_TXT RUTA_TXT RESPUESTA_UTF8 AGENTE EVIDENCIA_NUEVA.json
```

NOMBRE_TXT es el nombre exacto de requests.json. El programa comprueba identidad y petición, guarda la respuesta íntegra y su hash sin sobrescribir, y emite diagnósticos. Conservar aparte condiciones de generación y evidencia de aislamiento. Ante fallo de envoltura distinguir petición de revisión de formato inválido. El diagnóstico no concede aprobación. Asignar códigos neutros aleatorios a las respuestas antes de mostrar al evaluador únicamente fuente y propuesta. Guardar la clave separada hasta cerrar los dictámenes. Tras revelar resultados retirar estos casos de la reserva para futuras optimizaciones.

## Matriz de comparación

P significa pendiente de respuesta. M significa juicio manual pendiente. Las señales automáticas se refieren a los dos casos y no son un validador completo de Markdown.

| Criterio | Evidencia y límite | A 05 | A E1 | B 05 | B E1 |
|---|---|---|---|---|---|
| Sintaxis | Envoltura, lista, claves y valores | P | P | P | P |
| Literal exacto | Segmentos reconstruidos con un espacio entre ellos | P | P | P | P |
| Normalizado | Sólo espacios | P | P | P | P |
| Jerarquía | Sangría y raíz. Confirmar dependencia gramatical | P/M | P/M | P/M | P/M |
| Cabecera | Título, tema y raíz única | P | P | P | P |
| Original | Secuencia de marcadores de línea, padre y nivel por familia. Revisar ámbito | P/M | P/M | P/M | P/M |
| Editorial | Coherencia de atributos. Revisar enumeración real | P/M | P/M | P/M | P/M |
| Descriptores | Mayúsculas, negrita y exclusión de lectura. Revisar utilidad | P/M | P/M | P/M | P/M |
| Segmentación | Unidades autónomas, alcance común y excepciones | M | M | M | M |
| Puntuación | Secuencia de signos y cotejo textual | P | P | P | P |
| Saltos | Contar tras coma y señalar coma desplazada. Revisar naturalidad | P/M | P/M | P/M | P/M |
| Conjunciones | Orden de conectores y revisión de su alcance | P/M | P/M | P/M | P/M |
| Cantidades | Revisar candidatos destacados, omisiones, unidad indivisible y plazo | M | M | M | M |
| Eco | Segmentos, sin reproducción física | P | P | P | P |
| Identidad | Fuente y petición verificadas. Falta agente y hash de respuesta | P | P | P | P |
| Consumidor | Render y compare05, sin integración | P | P | P | P |

Registrar por discrepancia caso, variante tras desvelar, criterio, fragmento, evidencia, severidad y causa entre regla ausente, ambigua o contradictoria, incumplimiento del generador, defecto del validador, defecto del consumidor, limitación de representación o evidencia insuficiente. Incidencia actual de evidencia insuficiente en las cuatro columnas. No atribuir errores al generador ni declarar ganador. Mantener fijas las reglas. Un fallo de literalidad o identidad impide aceptar la propuesta. Dos casos no acreditan generalización legislativa.

Desarrollo 13, 40 y 159. Referencia 157. Los antiguos provisionales 125 y 150 quedan únicamente para regresión histórica separada. 76 protegido. Siguiente paso 03B, recibir y congelar respuestas independientes por separado y preparar revisión ciega sin exponer la clave.
