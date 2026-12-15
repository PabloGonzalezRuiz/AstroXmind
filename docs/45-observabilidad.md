## Cierre verificado OBS-LITE-01 / TEST-LITE-01 / CI-LITE-01 — 2026-12-08

PR #142 fusionada en `c13a2dd738043c0d3ae453c728aa205a40f6d96d`; CI #944 (48158807636), Wiki Build #974 (48159176156), Pages #659 (48159176224) y auditoría #42 (48158807475) SUCCESS. Artefacto 16213442702, `validated-site-c13a2dd738043c0d3ae453c728aa205a40f6d96d`, digest SHA-256 `2f468bb2fdecd856ce3c6509ed5688ac19c6cf00cc7bcc3fb85f6bbbcd34e863`. Wiki y Pages verificaron run/SHA y descargaron sin recompilar; comprobación final de SHA y despliegue OK. Comparación con main 282b19d (CI #941, Wiki #971, Pages #658): builds 3→1 (-66,7%), tiempo de pasos build 199→71 s (-64,3%), suma de cinco jobs 397→201 s (-49,4%), latencia desde inicio job CI hasta fin deploy 118→148 s (+25,4%). Una muestra, no minutos facturados. DEV-COST registra datos históricos verificados. Cerrar las tres tareas LITE; mantener OBS exclusivamente diagnóstico no bloqueante y controles críticos independientes. Siguiente: retomar transformación semántica contextual Wiki/TCL, revisar estado real y elegir primer paso independiente de SEM-PERSIST-01 y PR #134 suspendida. TT-06.5 abierto; no Aurora, Work ni Codex.

## CI-LITE / DEV-COST — entrega PR #142

CI produce un artefacto `validated-site-<SHA>` sólo en push de main tras pruebas críticas. Wiki Build y Pages consumen el run CI exitoso exacto, verifican repositorio, workflow, evento, rama y SHA vigente; Pages vuelve a comprobar main antes de desplegar. PR mantiene ambos checks y compilaciones hasta poder inspeccionar protección (403). Empaquetado Windows manual conserva build propio. Pages manual reutiliza CI exitoso de main. `npm run test:semantic` y `npm run test:security` son críticos (incluyen privacidad/transporte, no evidencia OBS). `npm run dev:cost` es nueva herramienta informativa local porque no se localizó una anterior; no bloquea. Ahorro en main 3→1 builds de wiki confirmado en producción; ver cierre superior. No cerrar TT-06.5 ni SEM-PERSIST-01, PR #134 suspendida.

## Política vigente — TEST-LITE-01 / CI-LITE-01 (2026-12-08)

La integridad semántica se verifica con `npm run semantic:check`, independientemente de OBS. OBS es diagnóstico de ejecución no bloqueante; las referencias históricas a OBS-GATE obligatorio quedan derogadas. `npm run test:visual` y `npm run test:diagnostics:full` quedan bajo demanda; Chromium se ejecuta en CI manual. Mantener pruebas críticas de seguridad, identidad, persistencia, reversibilidad y compilación. No modificar Aurora. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. No Work/Codex. Agrupar cambios y no repetir controles verdes. La reutilización entre workflows requiere verificar procedencia, SHA y permisos; no retirar checks requeridos sin verificar protección.

# OBS-01 — Observabilidad transversal

## Objetivo y contrato

Toda fase presente o futura debe producir información interpretable para localizar incidencias sin pedir F12. El informe local no es una copia de la consola. Tiene versión de esquema 1, revisión de AstroXmind, revisión fijada del núcleo TS, superficie registrada, familia de navegador/sistema y hasta 100 eventos recientes. Cada evento contiene fase de catálogo, resultado (`start`, `ok`, `error`, `warning`), tiempo relativo redondeado a 100 ms y, en fallos, código y clase permitidos. En TT-05 cada operación recibe un contador efímero por página; sus fases comparten ese contador. No es un ID de usuario ni persiste al recargar.

## Inventario y cobertura de primera entrega

| Área | Puntos instrumentados | Límites y pendientes |
|---|---|---|
| Entorno web | Inicio, excepción no gestionada, rechazo de promesa, error de recurso, versión, clasificación de superficie | Errores anteriores a la carga del módulo, geometría silenciosa y caídas completas necesitan pruebas específicas. |
| TT-05 / XMind / PMD / MDX | Apertura, carga del núcleo, lectura nativa, proyección, restauración/exportación, preparación de descarga; códigos TT05 de identidad, alcance, topología, título enriquecido, cambio no admitido | El interior de ZIP, IR y códec se localiza por fase del adaptador; ampliar catálogo tras cotejo de códigos TS. `ok` descarga no acredita guardado físico. |
| Editor wiki / TreeTable / Matrix / Tree | Fallo gestionado de vista previa y render de MDX, guardado/consulta GitHub; avisos geométricos TreeTable cuando las medidas no son finitas o una etiqueta puede quedar detrás de la cabecera pese a tener espacio | Aviso heurístico, no acredita ausencia de recortes; validaciones transitorias, layout, plegado y representación requieren diagnósticos de contrato y regresiones por componente. |
| Oposiciones y catálogo | Carga de convocatoria, revisión, CPS, guardado, editor contextual, índice y laboratorio | Los subprocesos PDF/BOE, F00–F05, identidad y persistencia requieren códigos específicos; no se certifica cobertura interna completa. |
| Temario y estudio | Editor de temario, control de estudio, importación de cuestionarios y tarjetas | Completar códigos de transformación, vinculación y cobertura cuando se construyan. |
| Acceso y navegación | Configuración GitHub, comprobación privada, vista previa referencias | No transmitir token, URL, identidad, contenido consultado ni hashes de documentos. |
| TTS / audio | Lectura sincronizada, errores de audio, descarga de cues y reproducción de selección | Validar iPhone físico y sincronización; un problema visual no siempre emite excepción. |
| Operación y distribución | CI, laboratorio independiente, Wiki Build y Pages build: resultados de pasos y artefactos JSON (14 días); despliegue en metadata de Actions | No incluye logs ni captura fallos previos a checkout; extender código fino a herramientas CLI/TS/Python, empaquetado y deploy. |

CLI: `npm run diagnostics:run -- <fase> <comando> [argumentos]` permite envolver herramientas TS, Python, Pandoc, PMD, TTS, compilación y empaquetado con una fase registrada; conserva salida y código de retorno del proceso, añade una línea `[OBS]` JSON saneada con código y duración. Compartir solo esa línea, nunca stdout/stderr completos. No sustituye el diagnóstico interno de cada adaptador y no ejecuta nada sin comando local explícito.

El núcleo TS incorpora `--diagnostics-json` para `parse`, `validate` y `export` en [commit `aabead4`](https://github.com/PabloGonzalezRuiz/xmind-md-ts/commit/aabead471a2dc80bfe2b634cfec7081877c5f43f), rama `feature/native-treetable-pmd`; informa del argumento/lectura/parseo/validación/serialización/exportación/escritura y conserva contrato de stdout y códigos de salida. Verificación local completa (239 tests, formato, lint, typecheck, bundle portable, ejemplos e instalación limpia). El pin navegador de TT-05 permanece en `4cef7f1` porque no necesita el cambio CLI.

## Procedimiento para una incidencia

1. Reproducir sin recargar la página; informe en memoria. En el menú superior de AstroXmind, pulsar «Diagnóstico técnico», o al pie «Diagnóstico de esta página».
2. Leer el JSON, copiar o descargar. Enviar el informe a Timmy en chat, o abrir voluntariamente una incidencia pública de GitHub mediante el formulario. Nunca enviar archivos originales, textos privados, capturas con datos personales o credenciales.
3. Identificar revisión, superficie, fase, código, secuencia y plataforma. Reproducir con fixture sintético de la misma revisión. Registrar limitaciones si no hay evento o el código es `UNKNOWN`.
4. Corregir de forma no destructiva, añadir regresión con error inducido y comprobar CI/Build/Pages; pedir aceptación física cuando el fallo depende del navegador o Desktop.
5. Si existe un conjunto de informes JSON entregados voluntariamente, `npm run diagnostics:analyze -- informe1.json informe2.json` los valida, descarta campos extra y agrupa por versión/superficie/fase/código/clase/plataforma/navegador. Deduplica informes idénticos y distingue recuento de eventos e informes. No equivale al número de personas ni a tasas poblacionales.

## Privacidad y beta

Lista permitida estricta; no se exportan mensajes libres, stack, rutas, URL, títulos, mapas, nombres de archivo, tokens, identificadores originales, contenido, UA literal ni tiempos absolutos. Registro por página en memoria, máximo 100 eventos, botón borrar; sin cookies, persistencia, peticiones, identificador estable ni recogida silenciosa. El formulario público explicita voluntariedad y visibilidad, el usuario decide publicar; puede elegir compartir privadamente en chat. GitHub requiere su propio acceso para publicar; los visitantes sin cuenta conservan el informe descargable. No se crea ninguna incidencia automáticamente. El análisis local no incluye autores ni texto libre.

OBS-01.3/01.5 remoto: pendiente elegir almacén privado, acceso autorizado del asistente, consentimiento/destino explícito, retención, borrado/revocación, límite de volumen, validación de esquema en servidor, método de verificación de versiones y mitigación de entradas falsas. Diseñar panel de frecuencia y comparación por versión sobre agregados. GitHub Pages es estático y no recibe estos eventos. No solicitar ni incluir token de escritura en la web. No activar transmisión remota hasta acordar diseño, consentimiento y destino con Pablo.

### Decisión arquitectónica OBS-01.3.3 — GitHub exclusivamente (2026-12-06)

Decisión aprobada por Pablo González Ruiz: toda la infraestructura de observabilidad de AstroXmind permanecerá dentro de GitHub. Se descartan Cloudflare, Supabase y servidores o almacenes externos, incluso si ello obliga a reducir funcionalidades. Esta restricción prevalece sobre las propuestas previas de alojamiento.

- GitHub Pages: captura local y exportación voluntaria de informes saneados; sin credenciales de escritura incorporadas al cliente.
- GitHub Actions: validación, deduplicación, agregación y análisis de informes recibidos por canales autorizados.
- Almacenamiento: repositorio privado de GitHub, pendiente de creación/configuración y permisos de lectura para el asistente. No publicar informes privados en incidencias públicas.
- Recepción: GitHub Pages es estático y Actions no proporciona un endpoint anónimo de escritura seguro. No prometer recepción automática de visitantes anónimos. Priorizar entrega voluntaria del JSON y posterior incorporación autorizada al almacén privado; incidencia pública solo como alternativa explícita y revisada por el usuario.
- Mantener consentimiento, saneamiento, límites, retención y eliminación verificable; no activar recogida remota antes de probar el circuito y aprobar la política. Si no puede garantizarse la eliminación del historial Git, evitar almacenar informes individuales como commits y evaluar artefactos privados con caducidad.
- OBS-01.3.3: decisión adoptada. OBS-01.3.4: pendiente diseñar y configurar almacenamiento y canal autorizado exclusivamente en GitHub. OBS-01.3.5/6: comprobar acceso y circuito integral con informes sintéticos. OBS-GATE sigue siendo obligatorio.

## Prioridad de desarrollo y aplazamiento de telemetría (2026-12-06)

Decisión de Pablo: la prioridad es detectar, reproducir y corregir errores propios durante el desarrollo, pruebas y despliegue. OBS-01.1, OBS-01.2, OBS-01.4 y OBS-GATE constituyen el alcance prioritario; mantener su instrumentación y regresiones en cada nueva funcionalidad. El núcleo local y CI están operativos según las validaciones previas, sin certificar cobertura exhaustiva: quedan pruebas físicas y fronteras no instrumentadas. Completar las comprobaciones pertinentes de TT-05 y continuar TT-06 sin esperar infraestructura remota.

OBS-01.3 (resto de subfases) y OBS-01.5 (beta pública, almacén privado y panel remoto) quedan aplazadas, opcionales y no bloqueantes hasta decisión expresa de retomarlas. Mantener el prototipo desactivado, sin crear almacenes ni recoger datos reales. La restricción GitHub exclusivamente permanece vigente.

## Protocolo de continuidad de desarrollo

Cada entrega debe indicar evidencias, resultado de CI comprobado o pendiente, limitaciones y siguiente actuación concreta, ofreciendo al usuario un botón en ChatGPT para autorizarla. No confundir autorización con ejecución ni cierre documental con validación funcional. El orden vigente está en [la hoja de ruta](03-roadmap.md). No exigir telemetría remota para avanzar.

## Puerta de calidad permanente (OBS-GATE)

Toda modificación funcional debe identificar fase y código estable, registrar sus fallos gestionados y distinguir rechazo esperado, error inesperado, advertencia y éxito cuando proceda. El PR especifica (1) fase, (2) error inducido, (3) resultado de informe saneado, (4) regresión, (5) qué no puede detectar. Usar `diagnosticsFor` y `reportFailure` en fronteras de UI; ampliar catálogo cerrado y tests si se precisa otra fase. No usar texto de usuario como código. `npm run check` incluye pruebas de contrato y privacidad. El informe CI es metadato de pasos, no logs. No declarar OBS-01 cerrado por mera instrumentación parcial.

## OBS-01.2 — Consolidación incremental

El esquema 1 admite campos opcionales compatibles con informes anteriores: `viewport` (compact/medium/wide/unknown), `durationMs` redondeado por fase correlacionada, `kind` (expected/unexpected) en errores y resultado `cancelled` para cancelaciones explícitas. TT-05 registra cancelaciones y límites editoriales con códigos fijos. El catálogo incluye fases Matrix, Tree, navegación, persistencia y PMD para futura instrumentación: su registro no certifica cobertura. Sin persistencia, red ni identificador de usuario. Los informes anteriores siguen siendo aceptados. La clasificación de errores aún requiere instrumentación de todas las fronteras. CI validada según entregas posteriores; prueba física pendiente. OBS-GATE automatizado en sección siguiente.

## OBS-GATE automatizado

Cada cambio funcional requiere un JSON nuevo o modificado en `docs/observability/evidence/`, con `files`, `phases`, `codes`, `tests`, `inducedFailure`, `sanitizedResult` y `limitations`. Las rutas funcionales cubiertas se determinan por diff Git y deben figurar en la evidencia; las pruebas raíz `tests/*.test.mjs` deben estar modificadas y se ejecutan. Los workflows actuales no invocan esta puerta. Ejecutar `OBS_BASE=<SHA-inicial> npm run obs:gate:strict` desde la raíz para comprobar la entrega completa. El modo ordinario es informativo. La integridad semántica se comprueba por separado en CI. Para pruebas del mecanismo usar `npm run test:diagnostics`. La comprobación no demuestra por sí sola que la prueba reproduzca todos los fallos ni que la declaración sea cierta: revisión técnica obligatoria. No modifica protección de rama ni permisos de administrador. Otros repositorios necesitan su propia integración.

## OBS-01.4 — Regresiones inducidas (primera ampliación)

Pruebas de errores runtime, fronteras gestionadas mediante reportFailure, geometría, informes manipulados, cancelación, TT05 identidad y correlación, límite de tamaño, fallo de carga de núcleo y lectura de archivo. Nuevos códigos CORE_LOAD_FAILED y FILE_READ_FAILED; no conservan mensajes privados. Las pruebas de fronteras genéricas verifican el colector, no certifican cada componente real. Pendientes: Matrix/Tree, navegación y TTS físicos, persistencia real GitHub, arranque previo al colector y validación remota. No se activa transporte.

## OBS-01.4 — Fronteras específicas (segunda ampliación)

Regresiones de Matrix (invariantes del adaptador SSR, código en error de build), marcas de TTS (orden, solapamiento y correspondencia), navegación real en DOM simulado y respuestas GitHub simuladas (401/403/409/422/500 y red). StudyReader registra fallos de reproducción recurrente; bootstrap registra código fijo una vez instalado el colector. No se ha implementado Tree gráfico; no se puede certificar. Pendiente navegador físico (Safari/Android), audio real, guardado real autorizado y fallo anterior a carga del módulo (sin colector no hay registro); no declarar cobertura integral absoluta. No activar transporte.

## OBS-01.3 — Prototipo de transporte desactivado

Cliente sin endpoint predeterminado, consentimiento por envío y revisión exacta del JSON canónico, sin cookies ni reintentos. Receptor de referencia en memoria (no servidor HTTP): límite 32 KiB, origen, lista de revisiones, capacidad global, caducidad y recibo aleatorio para retirada; la lectura es exclusivamente una función local de confianza. Pruebas sintéticas de envío, rechazo, retirada y pérdida de red. No hay interfaz de envío activa, alojamiento, almacenamiento persistente, autenticación de lectura remota ni deduplicación en servidor. La capacidad global no es protección suficiente contra abuso de internet; CORS/origen tampoco autentica remitentes. Antes de activar: aprobar proveedor, retención y política, implementar límites de frecuencia, deduplicación y acceso privado, probar logs de infraestructura y retirada, validar CI y acceso del asistente. No se envían datos reales.

## OBS-EDITOR-01 — Separación editorial y funcional

Pages #617 (78279aa) compiló correctamente pero rechazó el guardado del artículo 56 por falta de evidencia OBS. La clasificación compara el MDX existente en la base Git y HEAD mediante AST: conserva frontmatter (salvo comentario de revisión del editor), imports, expresiones y estructura de componentes; solo permite editar contenido ordinario y texto de TreeTable con atributos literales sin cambiar su firma. Nuevos archivos, eliminaciones, parseo fallido y cambios funcionales conservan la exigencia de evidencia. No desactiva build ni pruebas. Regresiones del gate y guardado MDX con GitHub simulado, incluida conservación del borrador ante conflicto. Validación CI y Pages pendiente. OBS-EDITOR-02: mostrar estado de publicación y revisión servida tanto en editor como en página; pendiente de implementación.

## OBS-EDITOR-02 — Estado persistente de publicación (2026-12-07)
Indicador independiente del borrador, visible en página y editor. SHA-256 del contenido normalizado, revisión editorial y commit conocido; solo metadatos en localStorage, sin credenciales ni contenido nuevo persistido. Estados desconocido, publicando, pendiente, desactualizado, confirmado y error. La confirmación compara el contenido servido con la última revisión conocida, no garantiza que HEAD remoto siga igual. Reutiliza comprobación exacta de HTML y no recarga si hay edición abierta. CI y prueba física pendientes.
