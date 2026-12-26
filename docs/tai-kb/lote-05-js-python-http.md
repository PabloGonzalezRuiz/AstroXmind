# Lote 05 — JavaScript, Python y HTTP
Borrador fuera de producción. Convocatoria 2025, ordinario 23-05-2026, turno libre, supuesto I, no reserva.

## kb-js-fetch — Fetch API
fetch(url, opciones) devuelve Promise<Response>; GET por defecto. response.json() devuelve otra promesa con el cuerpo interpretado. Ejemplo: fetch('/alumnos').then(r=>{if(!r.ok) throw new Error(String(r.status)); return r.json();}).then(data=>console.log(data)).catch(console.error);. Los estados HTTP 404/500 no rechazan por sí solos la promesa; comprobar ok (200–299). Errores de red sí pueden rechazar. Para POST JSON: method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(obj). CORS regula acceso entre orígenes; no se soluciona desactivando seguridad. Relación contextual kb-spring-rest; no duplicar controladores. Fuente de consulta https://fetch.spec.whatwg.org/

## kb-js-dom — JavaScript e interacción web
JavaScript (ECMAScript) se ejecuta nativamente en navegadores modernos; ES2022 es una edición del estándar. HTML estructura, CSS presentación, JS comportamiento. Python, SQL y Java JDK no son lenguajes ejecutados nativamente como scripts web ordinarios. DOM representa documento como nodos; document.querySelector('#alumnos') selecciona elemento; addEventListener registra eventos; textContent inserta texto sin interpretarlo como HTML. Ejemplo: document.querySelector('#alumnos').textContent='Listado';. Reutilizar kb-html-structure como contexto; no sumar frecuencia directa a HTML por esta pregunta. Fuente https://tc39.es/ecma262/ y https://dom.spec.whatwg.org/

## kb-python-tensorflow — Importación de TensorFlow
Python importa módulos con import; as define alias. import tensorflow as tf es sintaxis correcta, requiere paquete instalado en entorno compatible. tf es alias, no nombre obligatorio. TensorFlow es biblioteca de cálculo tensorial y aprendizaje automático; tf.keras permite definir y entrenar modelos. Ejemplo ilustrativo: import tensorflow as tf; model=tf.keras.Sequential([tf.keras.layers.Input(shape=(4,)),tf.keras.layers.Dense(1)]). include, load y using no son sintaxis Python de importación. Fuente https://www.tensorflow.org/tutorials

## kb-http-status — Códigos de estado HTTP
Unidad genérica reutilizable, no exclusiva de REST. 1xx informativos, 2xx éxito, 3xx redirección, 4xx error cliente, 5xx error servidor. 200 OK éxito general; 201 Created indica creación de uno o más recursos, Location identifica recurso principal si se proporciona; 202 Accepted procesamiento aceptado pero no completado; 204 No Content éxito sin contenido de respuesta. 400 solicitud incorrecta, 401 requiere autenticación válida, 403 rechazo de autorización, 404 no encontrado, 405 método no permitido, 409 conflicto, 500 error interno, 503 servicio no disponible. POST suele crear recurso; PUT puede crear o reemplazar en URI conocida. En Spring, ResponseEntity.created(uri).body(obj) ilustra 201; reutilizar kb-spring-rest. Fuente https://www.rfc-editor.org/rfc/rfc9110.html#section-15 . Esta unidad deberá reutilizarse para teoría A76/B77 (códigos HTTP), pero no contabilizar esa pareja hasta cotejar su pregunta.

## METADATA-01
| Unidad | Origen | ID modelo 1 | ID modelo 2 | Respuesta técnica | Evidencia |
|---|---|---|---|---|---|
| kb-js-fetch | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:13` | `Libre-2026-2026Libre1Mod2:supuesto i:0:14` | a | A opciones parciales y provisional |
| kb-python-tensorflow | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:14` | `Libre-2026-2026Libre1Mod2:supuesto i:0:15` | a | A texto y provisional |
| kb-js-dom | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:15` | `Libre-2026-2026Libre1Mod2:supuesto i:0:13` | d | A texto y provisional |
| kb-http-status | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:16` | `Libre-2026-2026Libre1Mod2:supuesto i:0:18` | b | A/B texto y opciones, hash B recuperado; A provisional |
Cada unidad: una pareja candidata, dos ocurrencias, un año efectivo, cero certificadas. Grupo provisional = pareja de IDs; códigos editoriales pendientes. UID recuperados A13 q-2e43deda70d054711000cda07d098672a188d02e18083e776d509d4fb2472362; A14 q-246d47c7b7fb992ed2cefc5d664a65b1f4d5b22da4d3a758edd300f8dd37d617; A15 q-80f945db864fdf3e4eddeffe11eaf15cc737a6f473c8deaa7448922eb33661db; A16 q-0ffb226d6d19bf765fd7c8a2e1c076d364149cebcdae3be78783e392237cd523; B18 q-1c878ef58cc63006de95485828631b0747604e9fc7ba2cf5f966323ce5477a41. Resto pendiente. Asociaciones candidatas III.7, II.6 (programa 2026), III.6/IV.8. No sumar relaciones contextuales como cobertura directa. Fuentes técnicas no abiertas, ejemplos no ejecutados, definitivas no cotejadas. Siguiente lote A17–20/B17,16,20,19: main HTML, accesibilidad menú, Git clone y XSS.

Actualización LOTE-12: kb-http-status incorpora A76/B77 teoría, 4xx error del cliente (c provisional A), hash coincidente. Frecuencia ordinaria acumulada 2, reserva 0, cuatro ocurrencias. Véase [lote 12](lote-12-teoria-redes.md) para UID y referencias. RFC 9110: 1xx informativos, 2xx éxito, 3xx redirección, 4xx error cliente, 5xx error servidor.

## CERT-04A — Cotejo de identidad (prevalece sobre pendientes anteriores)
T=teoría, I/II=supuesto; A/B números ordinarios. IDs de tablas anteriores confirmados. UID originales y respuesta A provisional; B sin respuesta en banco.

| Pareja | UID A | UID B | A provisional |
|---|---|---|---|
| I13/14 | q-2e43deda70d054711000cda07d098672a188d02e18083e776d509d4fb2472362 | q-39d5386e166b9f6059e6add4c3e86e4ddb4f7d367038cb182b4960458e225ca7 | a |
| I14/15 | q-246d47c7b7fb992ed2cefc5d664a65b1f4d5b22da4d3a758edd300f8dd37d617 | q-77a447a531f6c3628c1d13eb681f543cd894fdcd4d1c5c390068df56dc8556df | a |
| I15/13 | q-80f945db864fdf3e4eddeffe11eaf15cc737a6f473c8deaa7448922eb33661db | q-c32d9d55c92b0ac752efa676c6e1a2e2fb0022abcf115dffe90809a8f8b6ab15 | d |
| I16/18 | q-0ffb226d6d19bf765fd7c8a2e1c076d364149cebcdae3be78783e392237cd523 | q-1c878ef58cc63006de95485828631b0747604e9fc7ba2cf5f966323ce5477a41 | b |
Todas las parejas coinciden por duplicate_group.
