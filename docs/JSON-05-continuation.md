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
