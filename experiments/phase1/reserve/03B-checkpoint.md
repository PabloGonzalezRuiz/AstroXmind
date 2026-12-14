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
