**[WORK-FASE-01G · 15-12-2026](reserve/work-01g.md)** · Laboratorio aislado. Windows primero, TCL al final. Próximo paso 01H, evaluar devoluciones sin sobrescribir. Reserva cerrada. Lo siguiente es histórico.

**[WORK-FASE-01F · 15-12-2026](reserve/work-01f.md)** · 32/32 locales. Reempaquetado distinguible por inventario en laboratorio. Siguiente propuesta 01G, validar guardado y edición en TCL. Reserva cerrada.

**[WORK-FASE-01E · 15-12-2026](reserve/work-01e.md)** · Prototipo de conservación de fuente 12/12 local. Sin integración. Próxima propuesta 01F, distinguir reempaquetado de edición sin sobrescribir. Reserva cerrada.

**WORK-FASE-01D · 15-12-2026** · Filtro de ordinales corregido en la rama experimental. Pendiente tratar por separado la conservación del PMD fuente. La reserva 01B permanece cerrada.

**[WORK-FASE-01C · diagnóstico público](reserve/work-01c.md)** · Reproducido rechazo de ordinales en el filtro de exportación. Restauración de XMind y fidelidad textual PMD son controles distintos. Corrección pendiente de autorización. Clave cerrada.

**[WORK-FASE-01B · 15-12-2026](reserve/work-01b.md)** · PR #225. Cierre documental inconcluso. Medium confirmado para revisión. Clave cerrada, sin regeneración ni promoción. Conservar evidencia parcial. Siguiente propuesta independiente pendiente de autorización: caso público del ordinal 1.º. Sin fase 2. El estado anterior se conserva como histórico.

# Fase 1 · Laboratorio aislado

Base 7f0b321725f3d5c0db362ab13f2207ee83d3eaa5 de AstroXmind. La PR #224 contiene la planificación. La PR histórica de protocolo neutral y los experimentos de consumidor no son esta entrega. Sin importar sus ramas ni activar otro proveedor.

## PMD-AI-01 · Procedencia y diferencias

Desde la raíz, ejecutar `python3 experiments/phase1/audit.py DIR_ZIP DIR_DIFF` con directorios existentes. [Inventario](inventory.json) registra bytes y SHA-256 sin normalizar de cada ZIP, documento en orden de manifiesto, 03 y 05. La clave de grupo es una abreviatura del hash de la lista ordenada de rutas, tamaños y hashes. Los parches locales grupo-número comparan cada original con la sección 05. Para separar se retiran el encabezado DOCUMENTO, la línea vacía introductoria y un LF separador entre bloques. 03 se compara con el cuarto bloque. No se distribuyen fuentes privadas.

15 ZIP, 90 entradas verificadas con su manifiesto interno, sin discrepancias. Esto comprueba consistencia interna, no firma ni filiación histórica. Tres grupos distintos. v1 y v1.1 hasta v1.2.0-rc.2 comparten los seis documentos (fc391618d03fd13c). 1.0.1 cambia manual y reglas (c3fd7ea3443e14a7). 1.0.2 (4a1ee0a1adbf42b6) cambia los seis y mueve bundle/manifest.json a bundle-manifest.json bajo ai/semantic/v1/. Ninguna de sus seis secciones es idéntica a 05. El número 1.0.2 del catálogo incrustado no identifica por sí solo sus bytes.

| Orden y nombre en bundle | Bytes v1 / 1.0.1 / 1.0.2 / 05 | Diferencia relevante |
|---|---|---|
| 1 README.md | 3428 / 3018 / 671 / 725 | El ciclo experimental amplio queda fuera del manual corto. De objeto document, title, source en 1.0.2 a sección Objetivo en 05. Mantener MET-01 fuera de la generación. |
| 2 pmd-treetable-implemented.md | 10441 / 10441 / 1998 / 1996 | El compacto omite identificación, plegado, clases, reinicio, numeración romana y otras opciones de implementación. 05 exige raíz única. No sustituir la especificación del motor. |
| 3 catalog.json | 2712 / 2712 / 2287 / 2298 | 1.0.2 exige un descriptor hijo. 05 cambia esa restricción por una raíz que contiene todos los apartados. |
| 4 semantic-prompt.md | 4944 / 5000 / 4545 / 3685 | Se llama semantic-rules.md dentro de 05. De JSON candidate/needs_review en 1.0.2 a bloque Markdown. Añade ordinales, cantidades destacadas, alcance y cortes gramaticales. 03 ya usa bloque Markdown pero separa el tema. |
| 5 examples.md | 1957 / 1957 / 1739 / 1695 | En Custodia de objetos desaparece el descriptor separado. El marcador pasa bajo la raíz y se desplaza su subárbol. |
| 6 validation.md | 1211 / 1211 / 1077 / 1149 | V02 de 1.0.2 acepta hermanos, V02 de 05 exige descendientes. V06 sigue necesitando revisión independiente. |

En #212 (860847c) el laboratorio selecciona 05 por defecto. sem-lab.astro importa cada archivo completo como texto. semantic-lab.mjs usa el título recortado y el literal, sin document, con explicitHeading=false. semantic-prompt.mjs concatena reglas, procedencia JSON, título y literal. La copia complete no agrega instrucciones. El título interno semantic-rules.md no es una ruta que deba abrir Astro. Sin referencias a los dos manifiestos en src o scripts de esta base. El script semantic-blind-manual.mjs usa 03 con cabecera explícita y no reproduce 05.

## PMD-AI-02 · Hipótesis y diagnóstico

[Anexo 05-E1](candidate-v1.md) opcional y sin activar. [Cuatro pruebas](consumer.test.mjs) sobre el ejemplo de 05, con TreeTable y segmentos Eco reales en Node. El mismo PMD pasa renderLab con título y falla sin título. inspectProposal omite el título al renderizar y su control de cabecera exige filas hermanas. Por eso falla en cabecera y fidelidad aunque conserva numeración y reconstrucción exacta. La prueba documenta la discrepancia actual y habrá que cambiar su expectativa al corregir el consumidor. No ajustar el prompt para satisfacer esa validación antigua.

Desplazar el último miembro altera su padre sin cambiar el literal. Duplicar un espacio pasa el cotejo normalizado y falla el exacto. Cambiar conjunción, coma o número altera el texto. Se verifican segmentos, no reproducción física. Las claves de preorden sirven sólo para comprobar relaciones dentro del ejemplo. El perfil compacto carece de ID estable de nodo, así que no acredita identidad entre exportaciones.

## PMD-AI-03 · Congelación previa

Desde la raíz, `node experiments/phase1/packets.mjs DIRECTORIO_VACIO` escribe cuatro peticiones separadas y emite el manifiesto [inputs.json](inputs.json). Reproducir sin directorio y comparar stdout con el manifiesto antes de usarlo. El testigo «Prueba» verifica los dos ensamblados mediante el constructor real. Se congela 05 solo frente a 05 más el anexo como única variable. Desarrollo 13, 40 y 159. Referencia 157. Se guardan hashes de entrada y petición, sin generar elaboraciones por lotes.

Para la reserva provisional se ordenan candidatos por hash tras excluir casos conocidos. Se usa solo la sección BOE explícita anterior a la elaboración, sin reconstrucción desde PMD. Recorte exterior y retirada del título independiente si existe. El 40 carece de ese título en la sección. Los cuatro casos conocidos y los dos provisionales son espejos de esta base. No se ha certificado fuente canónica independiente, ausencia de exposición previa ni aceptación de referencias. El único original canónico separado encontrado es el 76 y queda excluido.

Antes de evaluar, verificar procedencia, reserva e identidad de la referencia sin revelar su solución. Entregar un solo TXT en contexto manual limpio sin acceso al repositorio, historial ni otros casos. Guardar la respuesta íntegra, su hash, petición, revisión, proveedor y parámetros observables antes del cotejo. Evaluar por separado estructura, literal exacto y normalizado, lectura y V06 según MET-01. No reutilizar como reserva casos revelados. No se ha generado salida independiente, por lo que faltan su congelación, comparación y regresión. Ninguna afirmación de mejora o aprobación.

## PMD-AI-04 · Decisión individual experimental

[Prototipo](review.mjs) y [ocho pruebas](review.test.mjs). snapshot fija identidad documental, revisión entera positiva, agente, versión y dos SHA-256 de texto UTF-8 sin normalizar. recordDecision recalcula esos campos al decidir y exige coincidencia completa. Conserva el historial previo y rechaza repetición o retroceso de revisión en el mismo documento. La prueba usa datos sintéticos, incluso para el revisor. La autoridad de los datos actuales, autenticación, escritura atómica y persistencia corresponden a una integración futura. Ninguna aprobación real ha cambiado.

## Registro de ejecución · 14 de diciembre de 2026

| Tarea y prioridad | Depende de | Estado, autonomía y coste relativo | Evidencia y aceptación |
|---|---|---|---|
| 01 P0 | Base | Auditoría completada, autónoma, bajo | d4758ac, 15 ZIP y 90 hashes. Diferencias reproducibles por documento, sin atribuir filiación no acreditada. |
| 02 P0 | 01 | Diagnóstico completado, autónomo, bajo | 5cf92a9, 4/4. Anexo aislado. Pendiente compatibilidad del revisor con 05 y evaluación de utilidad. |
| 03 P0 | 02 | Preparación completada, parcial, medio | bae82f9, manifiesto reproducido byte a byte. Faltan reserva acreditada, generación y evaluación independiente sin regresiones críticas. |
| 04 P1 | 01, revisión vigente | Prototipo completado, autónomo, bajo | 8/8. Bloqueo de evidencia incompleta u obsoleta demostrado en memoria, sin integración. |

Reproducir con Node 24 desde la raíz mediante `node --test experiments/phase1/*.test.mjs`. No forma parte de la selección automática de pruebas de producción. Reversión antes de integrar mediante descarte del cambio aislado en experiments/phase1. Conservar evidencia y ramas anteriores. Siguiente paso dentro de fase 1, certificar los casos de reserva antes de entregar una petición a un contexto independiente.

### Corrección aislada tras el diagnóstico de 02

[Adaptador 05](preview05.mjs) y dos pruebas adicionales correctas. Comprueba raíz y tema legible, rechaza título ajeno, tema duplicado, minúsculas o raíces adicionales. Compara los segmentos leídos excluyendo la cabecera por su clave. El cotejo exacto se refiere a esa reconstrucción con un espacio entre segmentos. Los hashes de 04 distinguen además cualquier alteración de los bytes del PMD y la fuente. No sustituye a inspectProposal ni valida por sí solo todos los requisitos V01–V07. Sólo se ejecutó la prueba específica del adaptador, añadido después de iniciar el control general.

## Continuidad PMD-AI-03A

[Reserva sintética, matriz y protocolo](reserve/README.md). Sustituye la selección provisional de 125 y 150 como reserva. Ambos quedan para regresión histórica.

## Hoja de ruta inmediata · PMD-AI-03B

[Checkpoint de recepción y limitaciones](reserve/03B-checkpoint.md). Se han recibido cuatro devoluciones y preparado cuatro paquetes ciegos; los originales, hashes individuales, diagnósticos por identidad y clave se conservan fuera del repositorio. La independencia no se considera acreditada.

| Paso | Dependencia | Estado / condición de salida |
|---|---|---|
| 03B.1 Recepción y congelación | 03A | Completo para textos recibidos; no certifica bytes del chat de origen. |
| 03B.2 Diagnóstico técnico estático | 03B.1 | Completo parcial: preflight estructural y proyección literal; no es prueba de motor. |
| 03B.3 Consumidor y validación real | 03B.1 | CI público: paso 8 success (a3e64c2); cuatro originales privados pendientes de ejecución local. |
| 03B.4 Dictámenes ciegos | 03B.1 | Paquetes y dictámenes PDF 4/4; congelación y extracción cerradas con reservas; dos etiquetas ocultas; aislamiento no plenamente acreditado. |
| 03B.5 Comparación y diagnóstico causal | 03B.3–4 | Comparación documental exploratoria realizada; diagnóstico causal definitivo pendiente de 03B.3 y nueva reserva. |
| 03B.6 Decisión sobre refinamiento | 03B.5 | No promover E1; mantener 05 como referencia existente. Pendiente consumidor real y calibración de rúbrica antes de proponer E2. Sin cambios de prompt. |
| 03B.7 Nueva reserva inédita | 03B.6 | Pendiente; protocolo acreditado antes de afirmar generalización. |

[Informe comparativo 03B.4–5](reserve/03B-comparison.md). No activa fase 2 ni modifica la hoja de ruta de producción. No usar estos casos como reserva inédita una vez evaluados.

## Continuidad 03B.6A–B · calibración preliminar

[Rúbrica v1](calibration/rubric.md) · [Especificación E2 no activa](calibration/E2-spec.md) · [Ejecutor privado](calibration/run-private.mjs). Diagnóstico DNS de GitHub y npm fallido, Node local 22.16.0, dependencias ausentes. 03B.3 sigue bloqueada; ejecutar en checkout autorizado con Node 24, npm ci --ignore-scripts y custodia extraída fuera del repositorio. Desde raíz: `node experiments/phase1/calibration/run-private.mjs DIRECTORIO_PRIVADO INFORME_PRIVADO_NUEVO.json`. Ejecutar `node --test experiments/phase1/calibration/rubric.test.mjs` para helpers. 12/12 fixtures de helpers ejecutados en V8 aislado; archivo Node y consumidor real no ejecutados. 03B.6A especificación preliminar, calibración entre revisores pendiente; 03B.6B diseño condicionado, no activar. 03B.7 bloqueada. Sin cambios a prompts ni fase 2.

## Continuidad 03B.6B–C

[Casos públicos y round-trip](calibration/scope-roundtrip.md). Pin efectivo 0a9b5ec5, distinto de baseline documental da322a39. Diez pares de desarrollo, pruebas estáticas y consumidor, cuatro pruebas nativas vinculadas. No se acredita creación arbitraria compacto→nativo ni cambio topológico. Consumidor y restauración vinculada públicos ejecutados en CI; ver registro siguiente. E2 sigue inactiva.

## CI público · 14-12-2026

Revisión probada a3e64c2ef19c8c759ca7cd54eb960f7410ed58fd. [Run 49271245618, job 151589766955](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49271245618/job/151589766955): paso 8, `PMD-AI-03B public synthetic consumer and pinned round-trip`, completed/success; instalación Node 24 y lockfile correctas. El shell usa set -euo pipefail y ejecuta 10 pruebas estáticas, 20 de consumidor y cuatro nativas vinculadas, con checkout y compilación del pin efectivo 0a9b5ec5e495a1da5f8539da6e59ff9823c359be. Los comandos finalizaron correctamente según el estado del paso; logs individuales aún no recuperables (404 BlobNotFound), no se certifica recuento TAP observado. CI general todavía en ejecución al registrar. Wiki Build 49271245586 success; construcción, paquete y carga de sitio omitidos en ese workflow de PR. CI de PR no publica Pages. Sin originales privados, sin cambios de motor, pin o prompt. 03B.3 público superado a nivel de paso; 03B.3 privado pendiente. 03B.6C restauración vinculada pública superada a nivel de paso; creación generativa y revisión física pendientes. S03/S07 siguen requiriendo juicio semántico. Próximo: comprobar logs, calibrar revisores con casos públicos y definir contrato de creación compacta sin confundirlo con restauración vinculada. E2 no activa ni fase 2.

[Creación nativa experimental y resultados](calibration/native-create.md).
## CI de creación · 14-12-2026

[Run 49273797821, job 151598570425](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49273797821/job/151598570425), revisión 9896d9c28d7eb8aa24c5993112b4389bc3c13029, paso 8 completed/success. Comandos secuenciales con set -euo pipefail: 30 pruebas estáticas/consumidor, 4 vinculadas y 24 de creación/contrato finalizaron con código cero. Logs individuales de esta nueva ejecución aún no recuperables (404 BlobNotFound), no afirmar recuento individual observado. CI general en curso al consultar. Logs anteriores sí recuperados: 30/30 + 4/4 PASS, cero fallos, omitidas y canceladas. Pin vigente intacto; candidato XM-CORE-02 aislado. No evidencia privada. La creación se contrasta con exportador vigente para casos públicos, no constituye prueba de recuperación exacta del PMD ni aprobación semántica. Ordinales 1.º/1.ª incompatibles con regex actuales; hash de PMD no certifica asociación de celdas; IDs de exportaciones nuevas no estables por defecto. Próximo: cotejar logs nuevos, definir puerta de conformidad de asociación fuente-celdas y ordinales, calibrar evaluadores, ejecutar evidencias privadas localmente. E2 inactiva, sin cambios de motor, pin o prompt, sin fase 2.

[Experimentos de ordinal, vinculación e identidad](calibration/native-contract.md).

## Contrato nativo · 14-12-2026

Logs definitivos anteriores: 30+4+24=58 PASS, 0 fallos/omitidas/canceladas, ambos SHA verificados ([job 151598570425](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49273797821/job/151598570425)). [CI nuevo](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49274411983/job/151600686999), revisión 298a4ab1b81ca00360158adb4f0d89663ec95068, paso 8 completed/success: comandos de las 58 anteriores y 26 nuevas pruebas finalizaron con código cero, sin continue-on-error. Logs individuales nuevos aún no disponibles (404 BlobNotFound), recuento individual pendiente. CI general en curso al consultar. XM-ORDINAL-01: gramática y consumidor de 1.º/1.ª, rechazo esperado de ambos exportadores; no soporte nativo resuelto. XM-BINDING-01: prototipo de correspondencia previa de campos semánticos y hash separado; no integración ni validación de estilos/semántica jurídica. XM-IDENTITY-01: mapa serializable con reutilización sólo para snapshot exacto y documento coincidente; no registro durable, reconciliación entre revisiones, autenticación ni prueba física. Próximo: cotejar logs, especificar reconciliación explícita de identidad y extensión de ordinales en laboratorio separado con pruebas de ida/vuelta; calibración entre evaluadores y evidencia privada local siguen pendientes. No modificar pin, motor, prompts, ni producción. No fusionar, desplegar ni iniciar fase 2.

[Ordinales e identidad entre revisiones](calibration/native-revision.md).

## XM-ORDINAL-02 / XM-IDENTITY-02 · 14-12-2026

Logs definitivos anteriores: 84/84 PASS, cero fallos/omitidas/canceladas ([job 151600686999](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49274411983/job/151600686999)). Primera ejecución [151688056854](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49299592217/job/151688056854): 84/84 originales y 15/16 nuevas; los cuatro ordinales, romano, rechazo inválidos y nueve pruebas de identidad correctos; fallo del fixture 1. sin escapar Markdown, no del parche ordinal. Corrección exclusiva del fixture en 72e984d. Segunda ejecución [151688747392](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49299790354/job/151688747392): paso 8 completed/success, comandos de 84 anteriores y 16 nuevas terminados con código cero; CI general aún en curso, recuento individual de segunda ejecución pendiente de logs. Parche sólo en copias temporales de runner posteriores a batería base; pin y motor remoto intactos. Reconciliación explícita de identidad por hashes y plan completo, no inferencia, sin persistencia durable, autenticación, undo ni copia física acreditada. Siguiente: cotejar logs, cerrar calibración semántica entre evaluadores, ejecutar evidencia privada local y revisar límites de reversibilidad generativa. No promover cambios, no fusionar, desplegar ni iniciar fase 2.

## Retorno a generación · 14-12-2026

100/100 PASS confirmadas en logs definitivos [151688747392](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49299790354/job/151688747392), 0 fallos/omitidas/canceladas. Línea nativa congelada como experimental en 2493cfb, sin promoción ni cambios de pin/motor. Pendientes físicos, persistencia durable y equivalencia generativa completa se gestionan por separado. [Anexo E2](calibration/candidate-E2.md), [calibración pública](calibration/calibration-v2.md) y [protocolo](calibration/E2-protocol.md) preparados; 05 y E1 intactos. Clave de referencia autoral pública, no revisión independiente; S03/S07 manuales. Prueba privada local: Node 22.16.0 único disponible, DNS GitHub fallido, dependencias no disponibles; ZIP custodia íntegro y 4/4 hashes/bytes de respuestas coinciden con recibo, consumidor real privado sigue pendiente. No transferir a CI. Se añade control de 12 pruebas públicas de ensamblado y testigos, ejecución pendiente. No activar E2, no generar reserva antes de calibración independiente, no fase 2.

## Auditoría E2 y paquetes de calibración

CI 49300774393, job 151692169727: 112/112 PASS en logs, CI general correcto. [Auditoría de E2](calibration/E2-audit.md) documenta tensiones de unidad/cantidad, padre literal/descriptor y pérdida de ejemplos específicos E1, sin modificar candidato. Generador de dos paquetes de 20 propuestas, códigos independientes y clave separada: `node experiments/phase1/calibration/calibration-packets.mjs DIRECTORIO_NUEVO_EXTERNO`. No publicar clave generada; fixtures públicos, no reserva. Dos sesiones manuales independientes en modo lote reducen intervención; declarar exposición a pares dentro del lote y no confundir con independencia por propuesta. Revisión interevaluador pendiente; no simular. Prueba pública de empaquetado añadida a CI. E2 inactiva, 05/E1 intactos, consumidor privado pendiente. No fase 2.

## E2-R1 y calibración materializada

113/113 PASS confirmadas en logs de CI 49301723818; CI general correcto, sin publicación. [Revisión R1 y entrega](calibration/E2-R1-delivery.md). E2 original intacto y hash congelado; R1 separado, no acumulativo, sin activación. Dos paquetes de 20 propuestas materializados localmente, 40 códigos únicos y hashes verificados; clave separada privada, no publicada. Dos controles de integridad y ensamblado R1 añadidos a CI. Siguiente: dos dictámenes independientes en lote, congelar, adjudicar con clave y revisar R1 antes de nueva reserva. Consumidor privado pendiente. No fase 2.

## Adjudicación de calibración

115/115 PASS en CI 49302745915, jobs generales success sin publicación. [Adjudicación agregada](calibration/calibration-adjudication.md): 2 PDF congelados, 16 propuestas emparejables, 233/254 acuerdo legible (91,73%), 184/189 excluyendo NV (97,35%). Calibración parcial, no certificada: S06 corte de herencia no detectado por R2, R1 oculto; precisar C1/C2/C7/C12, aportar evidencia técnica y contrato completo, añadir control crítico de literal. Incidencia R2 2/2 y ocultaciones registradas. Sin publicación de dictámenes ni clave. E2-R1 inactiva, consumidor privado pendiente, no fase 2.

## Rúbrica v3 y microcalibración dirigida

[Complemento v3](calibration/rubric-v3.md), nueve casos nuevos y [protocolo](calibration/micro-protocol.md). Separar C1/C2/C7/C12 en controles técnicos y juicio, C3 crítico, registro único por defecto. CI Node 24 ejecuta consumidor real y emite evidencia pública MICRO_EVIDENCE por caso. Microcalibración pendiente de evidencia CI y dos revisores independientes, no repetir veinte casos anteriores. No modificar E2-R1 ni otros prompts, motor o pin. Consumidor privado pendiente, no fase 2.

## Microcalibración v3 materializada

124/124 PASS confirmadas en logs de CI 49316973083/job 151749541743; jobs generales correctos y sin publicación. [Registro de entrega](calibration/micro-delivery.md). Nueve evidencias reales recuperadas; dos TXT locales de nueve propuestas, 18 códigos únicos, contrato 05 y rúbricas v1/v3 íntegros, hashes y contenido verificados. Clave privada separada; no publicar paquetes ni correspondencias. Siguiente: dos dictámenes independientes reducidos, congelación antes de revelar y adjudicación dirigida. No repetir pruebas ni veinte casos anteriores. E2-R1 intacta e inactiva, consumidor privado pendiente; no fase 2.

## Microcalibración v3 adjudicada

97/99 acuerdo total, 71/71 sustantivo; C4 NA/PASS en dos ítems; tres pérdidas críticas y contador indebido detectados por ambos. Alcance M08 crítico para ambos, mayor en adjudicación conservadora salvo cambio inequívoco de significado. Cierre dirigido con reservas, no certificación universal. E2-R1 congelada como snapshot experimental sin promoción; lanzamiento de nueva reserva pendiente de protocolo/custodia y revisión del bloqueo privado 03B.3. No fase 2.

## Nueva reserva 03B congelada

[Registro previo](reserve/new-reserve-freeze.md). Cuatro fuentes inéditas sintéticas, tres brazos, doce solicitudes individuales congeladas en custodia local (0/12 generaciones). E2-R1 y rúbricas intactas. Node 24 localizado en Playwright; 03B.3 privado sigue bloqueado por checkout/dependencias/DNS, custodia anterior 4/4 verificada. No publicar fuentes, solicitudes ni clave; no simular generaciones. Una repetición no estima variabilidad. No iniciar fase 2.

## Generación cerrada y evaluación ciega preparada

12/12 cuerpos y solicitudes verificados; cuatro condiciones afirmadas por operador, sin telemetría. 11 cuerpos distintos, conservar las 12 observaciones. Dos conjuntos locales de 12 dictámenes individuales (0/24); código de revisión independiente, custodia privada separada. Consumidor privado sigue NV por dependencias/checkout/DNS; permitir evaluación estática, no aprobación definitiva. Sin revelar variantes ni modificar componentes congelados. No fase 2.

## Consumidor privado real desbloqueado

[Informe agregado](reserve/private-consumer-real.md): artefacto Ubuntu 16858424025 recuperado e íntegro, Node 24.11.1 y 13/13 pruebas públicas locales. 12/12 respuestas privadas procesadas con consumidor original: literal normalizado 12/12, exacto 0/12 (diagnóstico espacios), HTML y plan de lectura 12/12. Celdas/contadores reales disponibles; audio físico, round-trip nativo específico y procedencia completa siguen sin verificar. 24 paquetes de evaluación actualizados con evidencia real, originales intactos; 0/24 dictámenes. No publicar evidencia privada, no revelar variantes, no promover ni fase 2.

## Cuatro sesiones autorizadas y reversibilidad nativa específica

[Informe agregado](reserve/grouped-review.md). Cuatro TXT de seis propuestas, 24 códigos originales y dos dictámenes por propuesta; agrupación reduce aislamiento y no garantiza independencia dentro del lote. Partición 2+2+1+1 por fuente, sin repetir pares entre revisores, sin cuerpos idénticos ni fuentes adyacentes dentro del lote. 12 pruebas nativas reales: 9 exportaciones/restauraciones exactas vinculadas con literal normalizado, jerarquía y contadores preservados; 3 rechazos por ordinal 1.º, fallo de consumidor, no promover. 0/4 sesiones y 0/24 dictámenes. Originales intactos; sin publicar datos privados ni cambiar componentes congelados. No fase 2.

## Recepción agrupada: cierre bloqueado

[Informe de recepción](reserve/grouped-review-reception.md): 4/4 PDF recibidos, hashes locales; extracción visual provisional 432/480 celdas, 18/24 filas sin huecos, no dictámenes íntegros. Selector visible Medium/Media requiere confirmar configuración efectiva; barras flotantes ocultan información. Mantener clave cerrada y recuperar originales textuales sin regenerar. Sin promoción ni fase 2.
