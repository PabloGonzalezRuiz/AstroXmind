# JSON-05 — Continuidad experimental

17 de diciembre de 2026 · Integración parcial en rama experimental.

## Decisiones aprobadas

- Congelar JSON-05 como nueva referencia experimental, registrando versión y SHA-256.
- Conservar JSON-04 como respaldo recuperable.
- Mantener los siete documentos independientes y suministrarlos simultáneamente al modelo.
- Mantener la salida JSON recursiva.
- Integrar el validador y conversor determinista JSON → PMD en el laboratorio, reutilizando el motor existente.
- Preparar la conexión con Gemini mediante la API existente, inicialmente desactivada.

## Prueba local

Desde la raíz, ejecutar `node --test experiments/json05/gemini.test.mjs` con Node 24 y dependencias instaladas. En experiments/json05, SHA256SUMS.txt identifica los seis TXT comunes, tres objetivos y seis pares JSON/PMD. El ZIP de continuidad conserva JSON-04 completo. convert.mjs adapta Local/validar.mjs de ese respaldo para estos pilotos.

previewGemini requiere activación expresa y transporte inyectado. Envía siete partes en un turno. El esquema recursivo viaja en 03 y la validación es local. renderLab comprueba la lectura antes de devolver una propuesta pendiente de revisión. No escribe en el editor. Solo se ha probado con respuestas archivadas y transporte simulado.

Pendiente localizar la configuración de servidor existente y conectar la interfaz. No se han probado credenciales, modelo, servicio real, CI ni Wiki. No activar ni desplegar automáticamente.

## 20-12-2026 · Evolución arquitectónica y prueba OpenAI

Decisión del operador: separar interpretación semántica, conversión determinista y presentación. La IA devuelve JSON según un contrato versionado y un perfil de análisis; AstroXmind valida, conserva el texto y construye el PMD apropiado, sin delegar su sintaxis ni presentación al modelo. JSON-05 conserva sus siete documentos congelados y el árbol recursivo como primer perfil legislativo. Futuras representaciones (mapa conceptual, comparativa, flujo, cronología, análisis sintáctico) se incorporarán mediante perfiles y adaptadores deterministas, sin cambiar el contrato legislativo por anticipado. No promover a producción.

OpenAI: empezar por una petición mínima de texto, luego Structured Outputs con JSON Schema, luego piloto 159 con los documentos congelados y el mismo validador/conversor. Verificar soporte del subconjunto recursivo y del modelo/endpoint Batch antes de modificar el esquema. No confundir conformidad estructural con fidelidad literal.

Control de gasto: máximo acumulado experimental 2,50 USD y máximo piloto 0,10 USD; reservar costes preventivamente, limitar salida y reintentos, llevar registro persistente por petición (modelo, tokens de entrada/caché/salida, tarifa, importe estimado, reserva y estado), bloquear si se supera el disponible, conciliar posteriormente con Costs API. El saldo local experimental no equivale al saldo de créditos de OpenAI. Usage/Costs API requiere clave administrativa con autorización de lectura; no exponer secretos al navegador, repositorio ni logs. El panel oficial puede presentar retrasos; los límites duros de OpenAI también tienen retraso de aplicación. Referencias: https://help.openai.com/en/articles/10478918-reviewing-api-usage-and-costs y https://developers.openai.com/api/docs/guides/spend-limits.

Entorno actual: no se dispone de OPENAI_API_KEY ni clave administrativa en el proceso local; no se ha verificado la existencia del secreto remoto ni ejecutado ninguna llamada real. Preparar prueba mínima explícitamente activada antes de conectar el laboratorio; mantener proveedor desactivado por defecto.

Prueba mínima preparada: `node experiments/json05/openai-smoke.mjs` (simulación sin red, PASS); con `--live` requiere OPENAI_API_KEY y reserva única local de 0,01 USD antes del envío. La falta de la variable se comprobó sin efectuar llamadas. Esta reserva local no sustituye el monedero persistente común ni acredita facturación.

### Doble transporte propuesto

Un mismo contrato de petición/respuesta y contador compartido, con dos adaptadores:
1. Remoto: GitHub Actions bajo activación explícita, secreto OPENAI_API_KEY, sin mostrarlo en logs. Apropiado para lotes y tareas en segundo plano.
2. Interactivo local: servicio local/backend con la clave en variable de entorno o almacén de credenciales del sistema. Interfaz del laboratorio sin acceso directo a la credencial. No persistir claves de API en localStorage del navegador; ese almacenamiento queda para preferencias, selección de perfil y caché de datos no sensibles, nunca como autoridad de presupuesto.

Ambas vías deben compartir un monedero de autoridad única con reservas atómicas, reconciliación y deduplicación. Sin coordinación del saldo, no habilitar llamadas simultáneas. Configuración de secretos remoto y local, disparo Actions y prueba real aún pendientes; no activar en producción.

### Laboratorio · flujo interactivo JSON intermedio

Solicitud del operador del 20-12-2026: adaptar el laboratorio existente, no crear un laboratorio paralelo. El selector de artículos carga automáticamente título y literal original (fuente de verdad), invalidando cualquier resultado anterior cuando cambie la entrada. Flujo:
1. Seleccionar artículo y comprobar literal cargado.
2. Botón «Generar JSON» (proveedor y modelo seleccionados; GitHub Actions o local según disponibilidad). Mostrar estado, reserva preventiva y coste acumulado; nunca llamar por el mero cambio de selector. Conservar respuesta original y asociarla a versión del contrato, artículo, proveedor, modelo y petición.
3. Mostrar JSON recibido y resultado de validación estructural y fidelidad literal; si falla, conservarlo para diagnóstico y bloquear conversión/publicación. Permitir pegar/importar una respuesta JSON para pruebas sin consumo.
4. Botón «Convertir a PMD» usa el conversor común, determinista y local, sin otra llamada a IA. Opción de conversión automática solo tras validación satisfactoria, inicialmente manual para depuración.
5. Previsualizar PMD y su TreeTable existente. No guardar en producción ni modificar el artículo fuente automáticamente.

Usar componentes, selectores y motor existentes, mantener resultados separados y trazables. La repetición de validación, conversión y previsualización no consume tokens. Pruebas iniciales con 159 archivado, transporte simulado y entradas inválidas; real solo tras disponibilidad de credenciales y control de presupuesto. Conservar acceso anterior mientras es experimental. Pendiente implementación de interfaz y ejecución CI.

### Orden de puesta en marcha

Primero probar conectividad vía GitHub Actions con el secreto existente. Workflow experimental `.github/workflows/openai-smoke-once.yml`, commit e0bbedd6c3e4ea60a692ab8292d84fefdfc66c98: disparo restringido a la rama, archivo y mensaje exactos; ignora reejecuciones, no despliega, permisos de lectura, reserva local de 0,01 USD y una sola petición. En la primera consulta todavía no aparecía ejecución asociada al commit: resultado real no confirmado. No repetir automáticamente. Después conectar el laboratorio al transporte interactivo del servidor, y finalmente Batch cuando se haya validado el circuito y monedero común.

### Activación del laboratorio y saldo

Solicitud del operador: conservar el patrón de configuración local del laboratorio, con activación del botón condicionada a la presencia de token en localStorage. Propuesta segura: almacenar ahí exclusivamente un token de acceso propio de AstroXmind, acotado y revocable, no la clave de OpenAI ni una clave administrativa. El backend confirma su validez y disponibilidad presupuestaria antes de habilitar «Generar JSON». La clave real permanece en el almacén del servidor local o secreto Actions. Si falta o caduca el token, desactivar el botón y ofrecer configuración; si falta el saldo, bloquear la petición. El navegador nunca recibe credenciales administrativas. localStorage no publica automáticamente el valor, pero los scripts del mismo origen pueden leerlo. Referencia: https://help.openai.com/es-419/articles/5112595-best-practices-for-api-key-safety.

Mostrar de forma diferenciada el disponible del monedero experimental (2,50 USD menos gasto y reservas), el coste estimado de cada respuesta según usage/tarifas y el gasto oficial conciliado por /v1/organization/costs si hay acceso administrativo de lectura. El saldo exacto de crédito prepago se consulta en Billing y no se ha verificado un endpoint público oficial para obtenerlo con una clave de proyecto. Si no está disponible, marcar como no consultable, nunca asumir cero. La prueba de conectividad Actions 50628080426 terminó en fallo; la consulta de jobs no devolvió datos y no permite confirmar llamada ni coste.

### 20-12-2026 · Preferencia del operador: Bitwarden, sin intermediario

La modalidad directa interactiva propuesta sustituye la opción de servicio intermediario para este uso ocasional: pedir la clave de proyecto de OpenAI en un campo de contraseña cada vez que el usuario autorice Generar JSON; el usuario la recupera manualmente de Bitwarden. No persistir la clave en localStorage, sessionStorage, IndexedDB, URL, código ni logs. Mantenerla temporalmente en memoria solo durante la petición y limpiar el campo y referencias en finally, también ante errores o cancelación. No automatizar acceso a Bitwarden. No usar credencial administrativa en el navegador. El botón queda condicionado a la clave temporal y acción explícita; no reintentar automáticamente. Mantener Actions independiente para lotes.

La llamada directa desde navegador sigue presentando riesgo de acceso por scripts/extensiones y no es recomendada por OpenAI; el SDK deshabilita navegador por defecto. Antes de habilitar, comprobar compatibilidad CORS y adoptar clave de proyecto restringida, límite duro del lado de OpenAI, sin scripts de terceros en la página, y confirmación de coste estimado. El monedero local no puede garantizar un límite global coordinado con Actions sin autoridad común; conservar el control oficial y no confundir estimación con saldo de créditos. Pendiente implementación y prueba real. La documentación anterior de intermediario queda como alternativa, no requisito actual.

## 20-12-2026 · Resultado real OpenAI y optimización por caché

- Conectividad: ejecución Actions 50628810692, PASS, respuesta OK. 11 tokens entrada, 17 salida, estimación 0,0000096 USD. El primer fallo 50628080426 fue sintaxis YAML, antes de arrancar el job.
- Piloto 159: ejecución 50629021202, PASS; GPT-6.1 Terra, Structured Outputs estricto con el esquema recursivo 03 y siete documentos originales verificados por SHA-256. JSON real y PMD determinista archivados en `experiments/json05/resultados/159-OpenAI-Terra-JSON-05.json` y `159-OpenAI-Terra-JSON-05.md`, recibo original en `159-OpenAI-Terra-receipt.json`. Validación literal PASS. 52 nodos, profundidad 5, frente a la referencia archivada JSON-05 (53 nodos, profundidad 5); no equivale a evaluación semántica ciega ni comparación con ChatGPT manual controlada.
- 3.647 tokens de entrada, de ellos 3.644 escritos en caché 30m y 0 leídos, 1.596 salida (403 razonamiento). Estimación original 0,011627 USD omitía el diferencial de escritura. Fórmula corregida: (3*1 + 3.644*1,25 + 1.596*5)/1.000.000 = 0,012538 USD. Total estimado de dos llamadas 0,0125476 USD; disponible experimental estimado 2,4874524 USD. No es facturación conciliada ni saldo de créditos. No repetir automáticamente.
- Conversión reutilizable: `experiments/json05/json05-to-pmd.mjs`, exporta `json05ToPmd(json, source?)` y devuelve `{pmd,sourceVerified}`. Uso externo Node o navegador mediante importación junto a convert.mjs; CLI `node experiments/json05/json05-cli.mjs entrada.json [original.txt]`. Sin IA. Sin original, fidelidad independiente no verificada; con original, comprobación literal del conversor. 4/4 pruebas, tres referencias 040/099/159 reproducidas. No se ha desplegado endpoint HTTP público ni modificado producción.

### Optimización siguiente · calidad antes que precio

Conservar JSON-05 como referencia congelada, comparar variantes aisladas usando el mismo artículo, configuración y validador. No presuponer que OpenAI API reproduce ChatGPT manual; medir diferencias de estructura semántica por separado de fidelidad. Primero comparar siete documentos frente a un texto concatenado idéntico, y solamente después reducir duplicaciones de instrucciones de formato ya cubiertas por Structured Outputs. No recortar reglas semánticas sin evidencia.

Caché doble: (1) caché de resultados validados en AstroXmind por hash de literal, perfil, versión de contrato/esquema, modelo y configuración; recuperar sin llamada ni tokens; invalidar cuando cambie la entrada o contrato. (2) caché explícita de prefijo de OpenAI: seis documentos comunes, intactos, en mensaje developer; marcar fin del sexto con `prompt_cache_breakpoint`, `prompt_cache_options.mode=explicit`, objetivo 07 como mensaje user independiente y no cachear su sufijo variable. Esquema estable. TTL 30m para sesiones cortas; 12h solo si frecuencia justifica sobrecoste. La caché implícita de GPT-5.6+ puede escribir hasta el objetivo variable y no reutilizar el prefijo común al cambiar artículo, por lo que un breakpoint explícito es necesario. Verificar tokens de lectura/escritura reales con dos objetivos distintos dentro del TTL y comparar calidad; no ejecutar llamadas extra hasta disponer del presupuesto compartido persistente o autorización de piloto acotada. Los antiguos objetos prompt gestionados de OpenAI se retiraron el 30-11-2026; no diseñar sobre ese mecanismo. La caché reduce procesamiento y tarifa, no garantiza que nunca haya que transmitir instrucciones ni que sean gratuitas. Evitar encadenar respuestas legislativas previas como contexto por aislamiento y coste.
Fuentes: https://developers.openai.com/api/docs/guides/prompt-caching y https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object.


### Caché verificada con artículos distintos (20-12-2026)

- Preflight 50663193478: bloqueado por estimación conservadora de 0,06045275 USD para 099; paso live omitido, 0 llamadas. Se redujo máximo de salida de 4000 a 3800, sin aumentar la reserva.
- Ejecución 50663250009: PASS, exactamente dos llamadas, 040 y 099 con mismo prefijo explícito, modelo GPT-6.1 Terra, TTL 30m. Ambas conversiones verificaron literal. JSON y PMD archivados en resultados como `040/099-OpenAI-Terra-cache-JSON-05.json/.md`.
- 040: 3518 entrada, 3382 escritos caché, 0 leídos, 1247 salida, 0,0105985 USD estimados. 099: 3683 entrada, 3382 leídos, 0 escritos, 2004 salida, 0,0104901 USD estimados. Reutilización de 91,83% de entrada de 099. Ahorro de entrada en 099 respecto a tarifa sin caché: 0,0032129 USD (87,24%); ahorro total de esa llamada, manteniendo salida constante: 23,45%. Ahorro neto del par tras sobrecoste inicial de escritura: 0,0023674 USD. No es descuento sobre factura conciliada.
- Reserva persistente acotada en `resultados/openai-cache-pair-reservation.json`, conciliada por uso estimado: 0,0210886 USD adicionales, 0,0336362 USD acumulados incluyendo piloto y smoke. Disponible experimental estimado 2,4663638 USD. No es saldo de créditos de OpenAI ni monedero transaccional compartido.
- Comparación 040: 26 nodos vs 23 de referencia; 13 editoriales vs 16. 099: 37 vs 36 nodos; 2 editoriales vs 6. Profundidad 4 en ambos. 159: 52 vs 53 nodos, profundidad 5. Fidelidad literal PASS, sin conclusión de equivalencia semántica. Referencia 099 numera parejas de predicados que OpenAI deja como texto; 040 tiene diferencias en nudos y complementos compartidos. Revisar calidad antes de recortar 04–06. Propuesta aislada `compact-candidate.md` sin activar ni evaluar en vivo.
- Laboratorio existente `src/pages/sem-lab.astro`: selector piloto 040/099/159 (y referencias 040/099), carga literal, carga JSON archivado o pegado, botón de validación/conversión: usa conversor común y comprueba lectura TreeTable antes de mostrar PMD; cambio de entrada invalida resultado. No hay llamada desde frontend, ni credencial, ni despliegue. CI `JSON-05 lab regression` 50663364167 y 50663454047 PASS: prueba de integración y build completos; pruebas ampliadas 040/099 en ejecución 50663615034. Pendiente prueba física en navegador. Quedan transporte directo autorizado y caché de resultados validados; no habilitar llamadas simultáneas sin autoridad común.


### Regreso al prompt original (20-12-2026)

Petición del operador: no optimizar para OpenAI sobre instrucciones que se habían adaptado a Gemini. Recuperar primero SEM-PROMPT-05 vigente `docs/semantic-prompt-05.md`, SHA-256 `2b9e5cc710dff4d54ed977ee3fc8a759d4173f9b881b8131df358184ab1ec99c`, coincide con inputs.json de fase 1. RC1, E1 y E2 no promovidos. El literal 159 y el paquete completo coinciden con los hashes históricos `9e5351fed6245faca9f44958a87cec87653579c247f96623a4d19361649016f8` y `54f8bed3a198d6d74b0bb5319bee52979a86c388a2efe7f044ad5cbd12c0eeda`.

Prueba controlada: (A) enviar paquete histórico completo intacto, con salida PMD directa; (B) conservar íntegros los bytes del prompt común pero anteponer adaptador exclusivamente de formato JSON, usando esquema existente, sin reescribir reglas ni ejemplos. En B cachear prompt completo (incluido adaptador) con breakpoint explícito 30m; solo el sufijo del objetivo varía en user. Demostrar reconstrucción exacta del paquete original concatenando prompt y objetivo. No confundir equivalencia de texto con equivalencia semántica de resultados; el contrato de salida y la presentación cambian inevitablemente. No transmitir el PMD esperado al modelo. Mantener JSON-05 histórico y ninguna promoción automática.

Reserva acotada 0,10 USD para dos llamadas, máximo 0,05 por llamada, global 2,50 USD. Preflight 50664002457 bloqueado antes de live por 0,050197 USD en modo JSON. Ajuste preventivo de límites de salida y segundo disparo exclusivamente después de confirmar cero llamadas. Ejecución pendiente de conciliación. No repetir sin revisar resultados.


Resultados reales:
- 50664098483: A (PMD directo original) literal TreeTable PASS, 38 nodos sin raíz, profundidad 5, 11 editoriales, coste 0,0110605 USD. B (JSON con adaptador) respuesta truncada por máximo 2300, recibió/wrote 3104 tokens de caché, 0 leídos, coste 0,015673 USD. Se archivó el parcial como no válido, sin conversión.
- 50664338627: una nueva llamada acotada tras conciliar la anterior; máximo 4000, mismo adaptador, prompt, artículo y esquema. JSON completo, conversor y literal TreeTable PASS, 40 nodos sin raíz, profundidad 5, 15 editoriales, coste 0,017723 USD. Volvió a escribir 3104 tokens, 0 leídos; no se demuestra reutilización del prompt entero entre ejecuciones distintas. Cambió el máximo de salida; no se controla el enrutamiento. Próximo control, si se autoriza: dos objetivos distintos en el mismo job con idéntica configuración y breakpoint, como ya se demostró para JSON-05.
- JSON-05 anterior: 52 nodos sin raíz, 25 editoriales, profundidad 5. Comparación cualitativa: el original conserva literal, pero no separa las alternativas internas de cargos políticos/administrativos, carreras judicial/fiscal y actividad profesional/mercantil, ni aísla terceras partes como medida y cada tres como frecuencia. JSON-05 se adaptó a Gemini pero contiene precisiones útiles de análisis recursivo y cantidades, por lo que no se elimina por su origen. Los conteos no equivalen a puntuación semántica ciega. Mantener ambos como referencias, sin promocionar candidato.
- Total nuevas tres llamadas 0,0444565 USD, acumulado estimado 0,0780927 USD, disponible 2,4219073 USD. No saldo oficial. Archivos `159-SEM-PROMPT-05-pmd-original.md`, `159-SEM-PROMPT-05-json-original-adapter.json/.md` y recibos de reserva. No más llamadas en este ciclo.


### Prompt único experimental UNIFIED-01 y UNIFIED-02

- UNIFIED-01 (`semantic-json-unified-01.txt` SHA-256 `c0f30e0b02d35b2d740b26aacb938bd5248b602c1b57196945d7ac575da66078`) conserva las reglas semánticas 04, ejemplos 05 y comprobación 06 de JSON-05 íntegros salvo cabeceras; recupera del SEM-PROMPT-05 el ejemplo de condición/excepción y separa análisis de presentación. Un solo bloque estable, esquema estructurado fuera del texto (sin duplicarlo), objetivo variable separado, caché explícita 30m.
- Acciones 50664777857: 040/099 PASS de conversor y literal TreeTable. 040 3295 entrada, 3159 escrita, 1020 salida, 0,00918475 USD. 099 3460 entrada, 3159 leída (91,30%), 0 escritura, 1311 salida, 0,00701395 USD. Total 0,0161987 USD, 23,19% menos que par previo JSON-05 (0,0210886), con salida variable: no atribuir todo el ahorro al prompt. Cumulativo estimado 0,0942914 USD.
- 040: 27 nodos vs 26 OpenAI JSON-05, 13 editoriales iguales, pero nodo aislado «mediante» incumple 04 regla 4 y no lo detectó el conversor histórico. 099: 36 nodos vs 37, 2 editoriales iguales, todas las cantidades relevantes conservadas; persistencia de diferencias con referencia de 6 editoriales. Sin equivalencia semántica acreditada. No promover UNIFIED-01.
- UNIFIED-02 (`semantic-json-unified-02.txt`, SHA-256 `409db4736a154b6ed4f738ade4984755d52b2219725a2ebe2bea48cc50375a1f`) cambia únicamente precisión sobre preposiciones aisladas y ejemplo sintético de preposición compartida. Guard `assertNoIsolatedFunctionWords` independiente del conversor histórico, rechazo sin alterar la salida; tests locales 2/2 PASS incluido el defecto real 040. `buildUnifiedJsonRequest` reutilizable para Actions o adaptador autorizado. Nuevo par 040/099 acotado, reserva 0,13 USD previa y máximo dos llamadas; resultados pendientes. No modificar ningún archivo congelado ni producción.


UNIFIED-02 live 50665038965 PASS en ambos artículos, incluido guard de preposiciones aisladas, literal y TreeTable:
- 040: 3408 entrada, 3272 escritura, 1013 salida, 0,009291 USD. 24 nodos (13 editoriales), profundidad 4. «mediante» unido al padre compartido, corrige defecto 01; persiste distinta clasificación de predicados respecto a referencia de 16 editoriales.
- 099: 3573 entrada, 3272 leídos (91,58%), 0 escritura, 1779 salida, 0,0093596 USD. 36 nodos, 6 editoriales, profundidad 4; recupera parejas de predicados numeradas en apartados 2 y 5 como la referencia, conserva las cantidades. No es identidad estructural completa ni evaluación ciega.
- Coste del par 0,0186506 USD vs 0,0210886 JSON-05 (11,56% menor), vs 0,0161987 UNIFIED-01 (15,14% mayor, con corrección del defecto). Coste acumulado estimado 0,112942 USD; disponible experimental estimado 2,387058 USD. Reserva conciliada, no saldo real.
- JSON/PMD 040 y 099 archivados en resultados `NNN-UNIFIED-02-OpenAI.json/.md`. UNIFIED-02 es candidato experimental preferido para comparar, NO sustituye aún referencias congeladas. Próxima evaluación 159 y casos inéditos, sin llamadas adicionales automáticas. Resultados incorporados al selector del laboratorio experimental junto con JSON-05 y referencias; se conserva metadato de versión al cargar fixture intacto. CI de cambios en curso. Sin despliegue, clave en navegador ni activación directa de API. La caché evita recomputar gran parte de prefijo y reduce tarifa, no garantiza que el cliente deje de transmitir instrucciones.

### Cualificación UNIFIED-02

Protocolo previo en `certification/protocol.md`; 50665716796 PASS 5/5 con 159, 103 (nuevo en comparación, con elaboración histórica no enviada) y S01 (sintético genuinamente nuevo). Revisión `certification/review.md`: no regresión crítica identificada, sin certificación ciega independiente ni universal. 159 reproduce 52 nodos/25 editoriales de la referencia OpenAI; 103 y S01 comparable calidad con controles. 3272 tokens cacheados íntegros en los dos objetivos sucesivos. Ahorro estimado normalizado 8,29% sin caché o 10,87% con prefijo caliente; coste adicional 0,0404118 USD, acumulado 0,1533538 USD, disponible 2,3466462 USD. UNIFIED-02 preferido para experimentación, JSON-05 y SEM-PROMPT-05 conservados sin cambios. Resultados y recibos archivados y selector de laboratorio ampliado, sin activar llamadas directas ni publicar.
