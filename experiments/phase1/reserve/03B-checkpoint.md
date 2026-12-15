**[WORK-FASE-01F · 15-12-2026](work-01f.md)** · 32/32 locales. Reempaquetado distinguible por inventario en laboratorio. Siguiente propuesta 01G, validar guardado y edición en TCL. Reserva cerrada.

**[WORK-FASE-01E · 15-12-2026](work-01e.md)** · Prototipo de conservación de fuente 12/12 local. Sin integración. Próxima propuesta 01F, distinguir reempaquetado de edición sin sobrescribir. Reserva cerrada.

**WORK-FASE-01D · 15-12-2026** · Filtro de ordinales corregido en la rama experimental. Pendiente tratar por separado la conservación del PMD fuente. La reserva 01B permanece cerrada.

**[WORK-FASE-01C · diagnóstico público](work-01c.md)** · Reproducido rechazo de ordinales en el filtro de exportación. Restauración de XMind y fidelidad textual PMD son controles distintos. Corrección pendiente de autorización. Clave cerrada.

**[WORK-FASE-01B · 15-12-2026](work-01b.md)** · PR #225. Cierre documental inconcluso. Medium confirmado para revisión. Clave cerrada, sin regeneración ni promoción. Conservar evidencia parcial. Siguiente propuesta independiente pendiente de autorización: caso público del ordinal 1.º. Sin fase 2. El estado anterior se conserva como histórico.

# PMD-AI-03B · Entrega y recepción independiente
Fecha: 2026-12-14. PR #225. Checkpoint inicial 7c64bfd0aa20565454fe5d4d90ca11ea696eb322.
Estado vigente: DICTAMENES_RECIBIDOS_COMPARACION_EXPLORATORIA_CON_RESERVAS. Preparación 4/4; respuestas 4/4; dictámenes PDF 4/4; consumidor real pendiente.

## Evidencia de preparación (checkpoint d95a3e8)
- 732903a35efd9b6efc19fe0fd0606c10f2470cc9 materializa los cuatro TXT de dispatch/.
- Reproducción de la concatenación definida por packets.mjs a partir de fuentes y reglas congeladas. Los SHA-256 de reglas, anexo, fuentes y cuatro solicitudes coinciden con requests.json. SHA-256 implementado localmente y contrastado con el vector abc.
- Diff del commit limitado a cuatro TXT nuevos. Lectura posterior por identificador de commit correcta.
- No se ejecutó Node ni se repitieron las pruebas 03A en este entorno. No se dispone de clon local ni de sesiones independientes verificables. En ese checkpoint todavía no se habían recibido respuestas. No se habían utilizado servicios de inferencia externos.
- No se modifican reglas, fuentes, matriz, consumidor, pines ni producción. No fusionar, desplegar o iniciar fase 2.

## Entrega individual
Un operador, no el generador ni el evaluador, descarga cada TXT de dispatch/. Verifica su SHA-256 con requests.json. Para cada uno abre un contexto manual limpio autorizado, sin historial, memoria, herramientas, repositorio, archivos adicionales, respuestas previas ni rúbrica. Pega exclusivamente el contenido íntegro del TXT, no el nombre del archivo, este documento ni el manifiesto. Mantiene modelo y configuración constantes. No se presume que un chat nuevo por sí solo demuestre aislamiento. Si no puede acreditarse, registra el intento como no acreditado y no lo incluye en la comparación concluyente.

## Recepción privada, antes de cotejar
Conservar fuera del repositorio y fuera de los contextos del generador los cuatro originales de respuesta completos (UTF-8, sin editar, sin recortar envolturas, sin corregir errores), con la ficha privada individual del operador:
- nombre de solicitud y hash de solicitud;
- agente y modelo/version observable; configuración observable, fecha/hora UTC y contexto individual (identificador local sin datos de cuenta);
- estado de memoria/historial, herramientas, archivos/referencias disponibles, y evidencia observable de aislamiento;
- incidencias, desconocidos, hash SHA-256 de los bytes de respuesta y nombre local del archivo.

Desde la raíz de un checkout del laboratorio con Node 24, usando rutas privadas existentes y un nombre de salida nuevo por devolución:
```sh
node experiments/phase1/reserve/validate.mjs NOMBRE_TXT RUTA_TXT RESPUESTA_UTF8 AGENTE EVIDENCIA_NUEVA.json
```
El validador existente congela respuesta y hash sin sobrescribir y emite diagnósticos; su campo isolation permanece unverified. No cambiarlo por inferencia: conservar la ficha externa. Contrastar el hash de los bytes con responseHash y comprobar que el archivo es UTF-8 válido. Si falla identidad o formato, conservar el original y registrar la incidencia sin regenerar ni corregir en silencio. No transferir al generador el diagnóstico.

## Evaluación ciega
Tras congelar todas las devoluciones, el operador asigna cuatro códigos aleatorios opacos, guarda la correspondencia en archivo privado separado y entrega a un evaluador independiente sólo la fuente, propuesta y código, nunca nombre original, variante, prompt, agente o resultados de otros evaluadores. Aplicar la matriz de README.md con el juicio manual requerido. Cerrar y congelar dictámenes antes de revelar la clave. Separar ausencia de evidencia, defecto de validador y defecto de generador. No convertir diagnóstico en aprobación ni afirmar generalización con dos casos.

## Recepción y controles · 14-12-2026

- Cuatro textos de devolución conservados localmente en UTF-8 sin LF final; SHA-256 distintos y verificados por lectura de los bytes en Python y Node. Los hashes de fuentes A/B coinciden con sources.json. Identidad de solicitud asociada según orden declarado de entrega; no se certifica el mensaje efectivamente enviado en cada chat. Los hashes de los TXT de entrada se habían reproducido en 732903a.
- Modelo y razonamiento declarados por operador: GPT-6.2 · High. Confirma cuatro chats temporales separados. No acredita configuración constante, prompt único ni ausencia de regeneraciones o instrucciones adicionales; modo no personalizado, herramientas, versión interna y condiciones individuales desconocidos. No interpretar casillas no confirmadas como infracciones demostradas. Aislamiento no acreditado; resultados exploratorios, no comparación causal concluyente.
- Los textos recibidos carecen de cercas Markdown externas (0/4). No se puede determinar si se perdieron al copiar o si el generador omitió la envoltura. No se añade ni modifica una cerca en el original.
- Diagnóstico estático en Python y sección estructural transcrita de validate.mjs ejecutada separadamente con Node 22.16.0: 4/4 de sintaxis de lista y catálogo, forma de jerarquía, secuencia/nivel/padre de marcadores originales, coherencia formal editorial y metadatos de descriptores; concordancia entre ambas implementaciones. Proyección literal estática: cabecera 4/4, cotejo exacto con LF de fuente 0/4, cotejo normalizado sólo espacios 4/4, secuencia de puntuación 4/4 y conjunciones 4/4; 17 saltos internos, 4 inmediatamente tras coma y 0 comas desplazadas. No juzga naturalidad, ámbito semántico, calidad de descriptores ni cantidades.
- No se ejecutó validate.mjs completo, compare05 ni TreeTable real: runtime Node 22, dependencias y clon no disponibles, red del contenedor sin acceso a GitHub. No se repiten ni se declaran nuevas pruebas de integración/CI. Sin nuevos servicios de inferencia externos. No confundir diagnóstico estático con V06, fidelidad del consumidor o aprobación.
- Cuatro paquetes individuales con código aleatorio opaco, fuente, propuesta y rúbrica común, sin variante, agente, resultados ni clave. Se verificó separación de códigos, coincidencia del texto de propuesta con la copia congelada y contenido de ZIP. Custodia de originales, hashes, ficha y diagnósticos privada fuera de GitHub; clave de correspondencia en archivo independiente. No se incorporan originales, códigos, clave ni dictámenes al repositorio.

## Cierre y siguiente acción
[Comparación exploratoria 03B.4–5](03B-comparison.md). Cuatro PDF congelados y matriz previa al desvelado guardada en custodia privada. Dos etiquetas ocultas, divergencia en literal exacto por criterio de reconstrucción, ninguna mejora diferencial demostrada de 05-E1. Pendiente 03B.3 consumidor real y calibración de rúbrica antes de refinamiento. No modificar prompt, pin, motor o producción, no fusionar, publicar originales ni iniciar fase 2. Reversión: retirar el material documental experimental conservando la evidencia privada.

## Continuidad de calibración

Intentos git ls-remote y npm view fallaron por DNS. Node 22.16.0, sin dependencias requeridas ni cache detectada. No transferir evidencia a CI. Se añade ejecutor privado para Node 24 (no ejecutado), rúbrica calibrada propuesta, helpers y 12 fixtures comprobados en V8; no confundir con ejecución Node/TreeTable. [Hoja de ruta](../README.md#continuidad-03b6ab--calibración-preliminar). Especificación E2 condicionada, no prompt activo; motor y round-trip pendientes. No nuevos dictámenes.

## Continuidad 03B.6B–C

Pin efectivo verificado en configuración y prueba de bundle: 0a9b5ec5e495a1da5f8539da6e59ff9823c359be. Se preparan casos públicos y pruebas reproducibles de alcance y restauración vinculada. Consumidor y núcleo bloqueados por DNS/dependencias/Node 24. Consultar [registro](../calibration/scope-roundtrip.md). No tocar 05/E1, no activar E2 ni fase 2.

## CI público · 14-12-2026

Revisión probada a3e64c2ef19c8c759ca7cd54eb960f7410ed58fd. [Run 49271245618, job 151589766955](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49271245618/job/151589766955): paso 8, `PMD-AI-03B public synthetic consumer and pinned round-trip`, completed/success; instalación Node 24 y lockfile correctas. El shell usa set -euo pipefail y ejecuta 10 pruebas estáticas, 20 de consumidor y cuatro nativas vinculadas, con checkout y compilación del pin efectivo 0a9b5ec5e495a1da5f8539da6e59ff9823c359be. Los comandos finalizaron correctamente según el estado del paso; logs individuales aún no recuperables (404 BlobNotFound), no se certifica recuento TAP observado. CI general todavía en ejecución al registrar. Wiki Build 49271245586 success; construcción, paquete y carga de sitio omitidos en ese workflow de PR. CI de PR no publica Pages. Sin originales privados, sin cambios de motor, pin o prompt. 03B.3 público superado a nivel de paso; 03B.3 privado pendiente. 03B.6C restauración vinculada pública superada a nivel de paso; creación generativa y revisión física pendientes. S03/S07 siguen requiriendo juicio semántico. Próximo: comprobar logs, calibrar revisores con casos públicos y definir contrato de creación compacta sin confundirlo con restauración vinculada. E2 no activa ni fase 2.

## CI de creación · 14-12-2026

[Run 49273797821, job 151598570425](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49273797821/job/151598570425), revisión 9896d9c28d7eb8aa24c5993112b4389bc3c13029, paso 8 completed/success. Comandos secuenciales con set -euo pipefail: 30 pruebas estáticas/consumidor, 4 vinculadas y 24 de creación/contrato finalizaron con código cero. Logs individuales de esta nueva ejecución aún no recuperables (404 BlobNotFound), no afirmar recuento individual observado. CI general en curso al consultar. Logs anteriores sí recuperados: 30/30 + 4/4 PASS, cero fallos, omitidas y canceladas. Pin vigente intacto; candidato XM-CORE-02 aislado. No evidencia privada. La creación se contrasta con exportador vigente para casos públicos, no constituye prueba de recuperación exacta del PMD ni aprobación semántica. Ordinales 1.º/1.ª incompatibles con regex actuales; hash de PMD no certifica asociación de celdas; IDs de exportaciones nuevas no estables por defecto. Próximo: cotejar logs nuevos, definir puerta de conformidad de asociación fuente-celdas y ordinales, calibrar evaluadores, ejecutar evidencias privadas localmente. E2 inactiva, sin cambios de motor, pin o prompt, sin fase 2.

## Contrato nativo · 14-12-2026

Logs definitivos anteriores: 30+4+24=58 PASS, 0 fallos/omitidas/canceladas, ambos SHA verificados ([job 151598570425](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49273797821/job/151598570425)). [CI nuevo](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49274411983/job/151600686999), revisión 298a4ab1b81ca00360158adb4f0d89663ec95068, paso 8 completed/success: comandos de las 58 anteriores y 26 nuevas pruebas finalizaron con código cero, sin continue-on-error. Logs individuales nuevos aún no disponibles (404 BlobNotFound), recuento individual pendiente. CI general en curso al consultar. XM-ORDINAL-01: gramática y consumidor de 1.º/1.ª, rechazo esperado de ambos exportadores; no soporte nativo resuelto. XM-BINDING-01: prototipo de correspondencia previa de campos semánticos y hash separado; no integración ni validación de estilos/semántica jurídica. XM-IDENTITY-01: mapa serializable con reutilización sólo para snapshot exacto y documento coincidente; no registro durable, reconciliación entre revisiones, autenticación ni prueba física. Próximo: cotejar logs, especificar reconciliación explícita de identidad y extensión de ordinales en laboratorio separado con pruebas de ida/vuelta; calibración entre evaluadores y evidencia privada local siguen pendientes. No modificar pin, motor, prompts, ni producción. No fusionar, desplegar ni iniciar fase 2.

## XM-ORDINAL-02 / XM-IDENTITY-02 · 14-12-2026

Logs definitivos anteriores: 84/84 PASS, cero fallos/omitidas/canceladas ([job 151600686999](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49274411983/job/151600686999)). Primera ejecución [151688056854](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49299592217/job/151688056854): 84/84 originales y 15/16 nuevas; los cuatro ordinales, romano, rechazo inválidos y nueve pruebas de identidad correctos; fallo del fixture 1. sin escapar Markdown, no del parche ordinal. Corrección exclusiva del fixture en 72e984d. Segunda ejecución [151688747392](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49299790354/job/151688747392): paso 8 completed/success, comandos de 84 anteriores y 16 nuevas terminados con código cero; CI general aún en curso, recuento individual de segunda ejecución pendiente de logs. Parche sólo en copias temporales de runner posteriores a batería base; pin y motor remoto intactos. Reconciliación explícita de identidad por hashes y plan completo, no inferencia, sin persistencia durable, autenticación, undo ni copia física acreditada. Siguiente: cotejar logs, cerrar calibración semántica entre evaluadores, ejecutar evidencia privada local y revisar límites de reversibilidad generativa. No promover cambios, no fusionar, desplegar ni iniciar fase 2.

## Retorno a generación · 14-12-2026

100/100 PASS confirmadas en logs definitivos [151688747392](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49299790354/job/151688747392), 0 fallos/omitidas/canceladas. Línea nativa congelada como experimental en 2493cfb, sin promoción ni cambios de pin/motor. Pendientes físicos, persistencia durable y equivalencia generativa completa se gestionan por separado. [Anexo E2](../calibration/candidate-E2.md), [calibración pública](../calibration/calibration-v2.md) y [protocolo](../calibration/E2-protocol.md) preparados; 05 y E1 intactos. Clave de referencia autoral pública, no revisión independiente; S03/S07 manuales. Prueba privada local: Node 22.16.0 único disponible, DNS GitHub fallido, dependencias no disponibles; ZIP custodia íntegro y 4/4 hashes/bytes de respuestas coinciden con recibo, consumidor real privado sigue pendiente. No transferir a CI. Se añade control de 12 pruebas públicas de ensamblado y testigos, ejecución pendiente. No activar E2, no generar reserva antes de calibración independiente, no fase 2.

## Auditoría E2 y paquetes de calibración

CI 49300774393, job 151692169727: 112/112 PASS en logs, CI general correcto. [Auditoría de E2](../calibration/E2-audit.md) documenta tensiones de unidad/cantidad, padre literal/descriptor y pérdida de ejemplos específicos E1, sin modificar candidato. Generador de dos paquetes de 20 propuestas, códigos independientes y clave separada: `node experiments/phase1/calibration/calibration-packets.mjs DIRECTORIO_NUEVO_EXTERNO`. No publicar clave generada; fixtures públicos, no reserva. Dos sesiones manuales independientes en modo lote reducen intervención; declarar exposición a pares dentro del lote y no confundir con independencia por propuesta. Revisión interevaluador pendiente; no simular. Prueba pública de empaquetado añadida a CI. E2 inactiva, 05/E1 intactos, consumidor privado pendiente. No fase 2.

## E2-R1 y calibración materializada

113/113 PASS confirmadas en logs de CI 49301723818; CI general correcto, sin publicación. [Revisión R1 y entrega](../calibration/E2-R1-delivery.md). E2 original intacto y hash congelado; R1 separado, no acumulativo, sin activación. Dos paquetes de 20 propuestas materializados localmente, 40 códigos únicos y hashes verificados; clave separada privada, no publicada. Dos controles de integridad y ensamblado R1 añadidos a CI. Siguiente: dos dictámenes independientes en lote, congelar, adjudicar con clave y revisar R1 antes de nueva reserva. Consumidor privado pendiente. No fase 2.

## Adjudicación de calibración

115/115 PASS en CI 49302745915, jobs generales success sin publicación. [Adjudicación agregada](../calibration/calibration-adjudication.md): 2 PDF congelados, 16 propuestas emparejables, 233/254 acuerdo legible (91,73%), 184/189 excluyendo NV (97,35%). Calibración parcial, no certificada: S06 corte de herencia no detectado por R2, R1 oculto; precisar C1/C2/C7/C12, aportar evidencia técnica y contrato completo, añadir control crítico de literal. Incidencia R2 2/2 y ocultaciones registradas. Sin publicación de dictámenes ni clave. E2-R1 inactiva, consumidor privado pendiente, no fase 2.

## Rúbrica v3 y microcalibración dirigida

[Complemento v3](../calibration/rubric-v3.md), nueve casos nuevos y [protocolo](../calibration/micro-protocol.md). Separar C1/C2/C7/C12 en controles técnicos y juicio, C3 crítico, registro único por defecto. CI Node 24 ejecuta consumidor real y emite evidencia pública MICRO_EVIDENCE por caso. Microcalibración pendiente de evidencia CI y dos revisores independientes, no repetir veinte casos anteriores. No modificar E2-R1 ni otros prompts, motor o pin. Consumidor privado pendiente, no fase 2.

## Microcalibración v3 materializada

124/124 PASS confirmadas en logs de CI 49316973083/job 151749541743; jobs generales correctos y sin publicación. [Registro de entrega](../calibration/micro-delivery.md). Nueve evidencias reales recuperadas; dos TXT locales de nueve propuestas, 18 códigos únicos, contrato 05 y rúbricas v1/v3 íntegros, hashes y contenido verificados. Clave privada separada; no publicar paquetes ni correspondencias. Siguiente: dos dictámenes independientes reducidos, congelación antes de revelar y adjudicación dirigida. No repetir pruebas ni veinte casos anteriores. E2-R1 intacta e inactiva, consumidor privado pendiente; no fase 2.

## Microcalibración v3 adjudicada

97/99 acuerdo total, 71/71 sustantivo; C4 NA/PASS en dos ítems; tres pérdidas críticas y contador indebido detectados por ambos. Alcance M08 crítico para ambos, mayor en adjudicación conservadora salvo cambio inequívoco de significado. Cierre dirigido con reservas, no certificación universal. E2-R1 congelada como snapshot experimental sin promoción; lanzamiento de nueva reserva pendiente de protocolo/custodia y revisión del bloqueo privado 03B.3. No fase 2.

## Nueva reserva 03B congelada

[Registro previo](new-reserve-freeze.md). Cuatro fuentes inéditas sintéticas, tres brazos, doce solicitudes individuales congeladas en custodia local (0/12 generaciones). E2-R1 y rúbricas intactas. Node 24 localizado en Playwright; 03B.3 privado sigue bloqueado por checkout/dependencias/DNS, custodia anterior 4/4 verificada. No publicar fuentes, solicitudes ni clave; no simular generaciones. Una repetición no estima variabilidad. No iniciar fase 2.

## Generación cerrada y evaluación ciega preparada

12/12 cuerpos y solicitudes verificados; cuatro condiciones afirmadas por operador, sin telemetría. 11 cuerpos distintos, conservar las 12 observaciones. Dos conjuntos locales de 12 dictámenes individuales (0/24); código de revisión independiente, custodia privada separada. Consumidor privado sigue NV por dependencias/checkout/DNS; permitir evaluación estática, no aprobación definitiva. Sin revelar variantes ni modificar componentes congelados. No fase 2.

## Consumidor privado real desbloqueado

[Informe agregado](private-consumer-real.md): artefacto Ubuntu 16858424025 recuperado e íntegro, Node 24.11.1 y 13/13 pruebas públicas locales. 12/12 respuestas privadas procesadas con consumidor original: literal normalizado 12/12, exacto 0/12 (diagnóstico espacios), HTML y plan de lectura 12/12. Celdas/contadores reales disponibles; audio físico, round-trip nativo específico y procedencia completa siguen sin verificar. 24 paquetes de evaluación actualizados con evidencia real, originales intactos; 0/24 dictámenes. No publicar evidencia privada, no revelar variantes, no promover ni fase 2.

## Cuatro sesiones autorizadas y reversibilidad nativa específica

[Informe agregado](grouped-review.md). Cuatro TXT de seis propuestas, 24 códigos originales y dos dictámenes por propuesta; agrupación reduce aislamiento y no garantiza independencia dentro del lote. Partición 2+2+1+1 por fuente, sin repetir pares entre revisores, sin cuerpos idénticos ni fuentes adyacentes dentro del lote. 12 pruebas nativas reales: 9 exportaciones/restauraciones exactas vinculadas con literal normalizado, jerarquía y contadores preservados; 3 rechazos por ordinal 1.º, fallo de consumidor, no promover. 0/4 sesiones y 0/24 dictámenes. Originales intactos; sin publicar datos privados ni cambiar componentes congelados. No fase 2.

## Recepción agrupada: cierre bloqueado

[Informe de recepción](grouped-review-reception.md): 4/4 PDF recibidos, hashes locales; extracción visual provisional 432/480 celdas, 18/24 filas sin huecos, no dictámenes íntegros. Selector visible Medium/Media requiere confirmar configuración efectiva; barras flotantes ocultan información. Mantener clave cerrada y recuperar originales textuales sin regenerar. Sin promoción ni fase 2.
