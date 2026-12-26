# Continuidad

Antes de crear una rama temporal desde origin/main actualizado, comprobar si existe una PR activa del mismo objetivo. Para navegación/importación continuar #245, dev/nav-reconcile-01, con main y HEAD remotos verificados; no abrir otra línea. Ejecuta `npm run dev:status` y consulta la [hoja de ruta](ROADMAP.md). Antes de integrar verifica base, HEAD, CI y Wiki de la PR y [publicación automática](19-operations-and-verification.md). Registra en la PR solo evidencia nueva, bloqueos y próxima acción.

**Cierre de rama:** aplicar [SANEAMIENTO-PR-02](ROADMAP.md#saneamiento-pr-02--inventario-21-12-2026-y-disciplina-de-ramas). Antes de crear otra rama, comprobar PR activas y ramas fusionadas/archivadas. Al cerrar, conservar el SHA exacto y comprobar dependencias; eliminar solo la referencia temporal prescindible. No cerrar propuestas activas ni borrar borradores o ramas de automatización.

Checkpoint 22-12-2026: [NAV-CONTENT-01](navigation-content-exchange.md) y [control de ramas](stability/branches-2026-12-22.md). Evidencia exacta del HEAD y CI/Wiki en #245; mantener borrador y opt-in. Pruebas físicas desde el fixture heterogéneo sin alterar documentos reales.

[Historial](09-continuation.history-00.md).

## MVP enero — checkpoint 24-12-2026

MVP-INT-01: cierre de desarrollo autorizado, aceptación integral pendiente. Base 7ac28b73 con CI/Wiki correctos; sandbox dev/nav-sandbox-mvp-int-01. Pendientes corpus real, reconciliación, persistencia remota y recuperación histórica. No habilitar sustituciones reales hasta certificarlas.

MVP-INT-02: desarrollo cerrado con aceptación pendiente. HEAD certificado 614c836de830769755d1c79d815bf03eb79b1060; CI 51556971925 y Wiki 51556971988 correctos. Selector DEV-02 contextual, asociación por ID oficial y presentación agrupada en borradores. Pendientes prueba física con catálogo real, convocatorias aceptadas y correspondencias editoriales en línea. No equivale a cobertura confirmada. Reutilizar generarPrograma, analizarPaginasTAI y validarCobertura; integrar DEV-02 como catálogo de enlaces candidatos, no como generador paralelo. Verificar convocatoria oficial, preservar IDs y literal, distinguir cobertura candidata de verificada. Sin fusiones ni publicación.

MVP-INT-03: activo. Integrar banco DEV-03, conservar ocurrencias, originales, estados y plantillas; reutilizar persistencia y motores existentes. No importar contenidos reales ni fusionar/publicar durante pruebas.


### INT-03 — cierre de desarrollo, aceptación pendiente
CI y Wiki correctos en 66c88b6. Importador, identidades, grupos candidatos, estados, historial, plantillas estructuradas y vinculación explícita implementados. Pendientes: ejecución integral del módulo con el corpus real, equivalencia exacta de hashes, lector de plantillas originales, interfaz y persistencia real. No se certifica aceptación ni se autoriza publicación. INT-04 activo: catálogo DEV-04 y clasificación por ocurrencia conectada a DEV-02/03; correcciones y estadísticas pendientes.


### INT-04 — desarrollo cerrado, aceptación pendiente
CI y Wiki correctos en 3259566. Clasificación candidata, reglas, referencias, correcciones por hash y estadísticas por grupo implementadas. Pendiente cotejo integral DEV-04 real, persistencia e interfaz. INT-05 activo: selección, reservas definitivas, sesiones temporizadas y puntuación configurable; pendiente integración de almacenamiento y aceptación de reglas oficiales. Sin autorización de publicación.


### INT-05 — desarrollo cerrado, aceptación pendiente
Interfaz en control-estudio.astro conectada a abrirControlEstudio/guardar privado. Simulacros, tests temáticos, plazo y recuperación implementados. CI/Wiki correctos en fe47ab2; CI de 47d4091 pendiente al cierre. Duraciones provisionales, aceptación física y prueba remota de recuperación pendientes. INT-06 activo: progreso derivado de sesiones definitivas, deduplicación y prioridad de repaso. Sin publicación.


### INT-06 — desarrollo cerrado, aceptación pendiente
CI y Wiki correctos en 7c1096f. Progreso deduplicado y repaso de errores integrado en control-estudio; selector común y regresión añadidos en 7e719c6. CI de cambios posteriores pendiente. INT-07 activo: fichas de preguntas y planificación heurística en el mismo estado privado; pendientes fichas de artículos, interfaz, equivalencia DEV-07 y aceptación física. No publicar.


### INT-07 — desarrollo cerrado, aceptación pendiente
CI y Wiki correctos en e97e077. Fichas de preguntas y artículos, repetición espaciada y guardado privado integrados. Importación de artículos JSON con huella literal; catálogo automático y aceptación física pendientes. INT-08 activo: cola pura con reservas en micro-USD, caché validada y proveedor desactivado. Pendientes integración CAS persistente, reutilización comprobada de DEV-08 y proveedor existente, validador certificado JSON-05 y CI. Sin llamadas de pago ni publicación.


### INT-08 — núcleo implementado; cierre condicionado
Cola sin transporte real, reservas y caché mediante adaptador del almacén privado, regresión CAS simulada en b656401. Pendientes proveedor original, validador JSON-05 certificado, conexión al laboratorio y certificación CI. No habilitar consumo. INT-09 iniciado en b360450 con regresión sintética sesión→recuperación→repaso→estadísticas→ficha. No equivale a aceptación integral del corpus ni de la UI. Mantener sin fusión ni publicación.


### MVP-ACCEPTANCE-01 — prioridad enero
Bloqueantes: aceptación de importación real Ley 39/40 con identidad y recuperación; acceso privado y publicación autorizada de Markdown validado; prueba real del banco y clasificación compatibles, contexto de supuestos, persistencia y recuperación física; CI del HEAD. Correcciones de contexto, secciones obligatorias y hash de clasificación aplicadas. No bloqueantes: IA/JSON-05 (desactivada), perfeccionamiento semántico, fichas automáticas de artículos, refactorización y OCR. No fusionar ni publicar sin autorización. Auditoría parcial: no certifica corpus completo ni almacenamiento remoto.


### MVP-ACCEPTANCE-02 — corpus real, comprobación local
CI y Wiki correctos en 89f266e. Auditoría local de MVP02B/DEV-03/DEV-04: 895 ocurrencias, 634 grupos, 895/895 hashes de contenido e identidades reproducidos con algoritmo JS del importador; partición idéntica. DEV-04 antiguo carece de content_hash en las 895 filas; preparado fichero combinado syllabus/classification con hashes del banco contrastado, sin cambiar candidatos. 211 grupos teóricos definitivos ordinarios. Comprobación independiente de elegibilidad: 8/14 combinaciones modelo/supuesto disponibles (Interna 2019, Libre 2019 y dos modelos 2024); 4 provisionales y 2 sin plantilla bloqueadas. Pendiente ejecución de módulos completos sobre corpus y aceptación física; no confundir comprobación de hashes con importación integral. IA aplazada. Sin publicación.


### MVP-ACCEPTANCE-03 — selección y puntuación real
Node 22 local: funciones de selección, preparación, creación y puntuación trasladadas del código del HEAD, ejecutadas sobre banco DEV-03 y catálogo compatible. 8/8 simulacros disponibles, 724 ocurrencias puntuadas con plantilla, 6/6 combinaciones sin definitiva rechazadas; 29/34 temas permiten al menos una pregunta (sin elegibles II.2, II.5, II.6, III.6, IV.6). No se certifica ejecución directa de módulos descargados: DNS GitHub inaccesible en contenedor; importador completo, clasificador, interfaz y persistencia remota pendientes. No modificar reglas para rellenar cobertura artificialmente. Sin publicación.


### MVP-ACCEPTANCE-04 — importador y clasificador originales
Node 22: ejecutados módulos completos verificados por git hash-object: banco 38f97988ccb7fcb4b534558fbaf02930400c084b, clasificación c05ba399d421c72e0c6dd1a5622b1031eb310a65; reglas DEV-04 reserializadas con JSON.stringify coinciden d8a514d8fc44166e37da06260556aded5cd9e7b2. Corpus MVP02B: 895 preguntas, 634 grupos, cero advertencias de respuestas definitivas contradictorias. Clasificación: 118 múltiples señales, 358 señal única, 71 ambiguas, 348 sin clasificar; 170 grupos clasificados, 144 sin resolver, 320 excluidos; cero diferencias de candidatos temáticos respecto al catálogo adaptado previo. CI y Wiki de b23a882 correctos. Aceptación de motores importación/clasificación completada localmente. Pendiente prueba física mínima: abrir control-estudio con acceso privado, cargar banco MVP02B y JSON combinado regenerado, iniciar test y simulacro definitivo, guardar respuesta, recargar, recuperar y finalizar; comprobar contexto práctico y estadísticas. No se certifica almacenamiento remoto ni publicación. Sin cambios de reglas ni llamadas IA.


### MVP-LEG-ACCEPTANCE-01 — fuentes reales verificadas
EXAM-P01 pendiente física. CI y Wiki de cf4df7b correctos. STABLE-02 SHA256 1136cdec5666fe55564ece000d57285c996d5fafb25cf87292f02ea8f7c627ea verificado; ejecución original lab.load y tree_edit.check sobre PDF de MVP01 §16 y §7. Ley39: 198 nodos, 1064 fragmentos, 133 artículos, 20 disposiciones. Ley40: 261 nodos, 1582 fragmentos, 166 artículos, 42 disposiciones. Markdown, árbol y fragmentos iguales a MVP01; reconstrucción exacta de Markdown 2/2. Sin completar omisiones editoriales. Siguiente: ejecutar adaptador existente sobre ambos documentos, contrastar catálogo remoto y reconciliar IDs existentes antes de preparar transacción en sandbox. No se ha realizado importación remota, asignación definitiva ni recuperación histórica. No fusionar ni publicar.


### MVP-ENERO — continuidad sin Codex (24-12-2026)
MVP-LEG-ACCEPTANCE-02 y MVP-LEG-REMOTE-01 siguen abiertos: no se ha ejecutado el adaptador sobre el corpus real ni lanzado workflow remoto. Acceso GitHub por conector operativo; clonación directa con fallo DNS observado; transferencia automatizada de archivos locales al conector no resuelta. No repetir preprocesamiento STABLE-02 ni afirmar reconciliación, idempotencia o persistencia remota certificadas. EXAM-P01 pendiente física. Prioridad enero: (1) habilitar ensayo local Windows desde PR #245 mediante checkout y npm ci, sin Codex; (2) cargar banco MVP02B y clasificación preparada, comprobar test, simulacro, recuperación y estadísticas; (3) transferir corpus congelado mediante copia local/checkout a sandbox autorizado, ejecutar adaptador y reconciliación por identidad, conservar PMD existente y bloquear diferencias; (4) verificar plan, referencias, segunda importación sin cambios, recuperación y CI; (5) solicitar autorización explícita para integración/publicación. Mientras tanto estudiar con Markdown validado y exámenes oficiales fuera de la wiki si es necesario. Posponer IA, OCR, refactor y nuevas funcionalidades. No fusionar, publicar ni modificar contenidos reales sin autorización. No crear commits documentales repetitivos ante el mismo bloqueo.


## ENERO-02 — CHAIN-LITE CL-05 / CL-06 (2026-12-25)

Base funcional auditada: ea18c8e11405e98a3a99004994b0094d02336874.
CI 51781919175 y Wiki Build 51781919176 satisfactorias.
CL-01 a CL-04 cerrados en desarrollo. CL-05 auditoría focalizada del circuito de estudio, no auditoría completa del repositorio. CL-06 pendiente de aceptación física.

- TT05: receta de limpieza Windows actualizada, pin y huellas de motor/licencias conservados.
- Persistencia: bloqueo durante guardado, recuperación tras error, regresión secuencial de tres respuestas y prueba JSDOM.
- Banco y clasificación: caché IndexedDB local, importación manual alternativa; regresión con almacenamiento simulado, no IndexedDB físico.
- Interfaz: seis modos, navegación de preguntas, contexto antes del enunciado, estadísticas, etiquetas de sesiones y acciones deshabilitadas si faltan archivos.
- No se certifica todavía persistencia física, diseño móvil ni recuperación ante fallo remoto real. No se autoriza publicación ni fusión.

### CL-06 Windows

En PowerShell, detener servidor anterior con Ctrl+C y ejecutar:

```powershell
cd "$env:USERPROFILE\Downloads\AstroXmind-Ensayo"
git pull --ff-only
git rev-parse HEAD
npm.cmd run dev
```

Abrir http://localhost:4321/AstroXmind/control-estudio/ y conectar al almacén privado.
P01 arranque TT05; P02 recuperar banco/clasificación tras cerrar y abrir navegador (primera importación necesaria); P03 seis modos y ancho de pantalla; P04 tres respuestas confirmadas, F5 y recuperación exacta; P05 finalizar y contrastar resultados; P06 simulacro oficial con contexto y temporizador; P07 repaso de errores; P08 fichas y recuperación de valoración.
Registrar OK/FAIL por prueba, sin borrar sesiones existentes. Detener ante fallo crítico de persistencia. No publicar sin autorización.


### ENERO-02-FIX · CHAIN-LITE · 2026-12-25

CL-01 a CL-05: desarrollo completado; aceptación física pendiente. HEAD funcional certificado: `ea18c8e11405e98a3a99004994b0094d02336874`. CI 51781919175 y Wiki Build 51781919176 satisfactorios. TT05 conserva pin y hashes del motor/licencias; se actualizó la huella de receta tras corregir limpieza Windows. Persistencia: bloqueo de controles durante guardado, aviso de operación no confirmada, recuperación de estado privado tras fallo de escritura. Caché IndexedDB local de banco y clasificación, sin token ni respuestas; importación manual y borrado disponibles. Seis modos de estudio separados, etiquetas de sesiones legibles. Regresiones unitarias y JSDOM; no equivalen a pruebas físicas ni certifican IndexedDB real. Auditoría limitada al circuito de estudio modificado.

CL-06 Windows: actualizar clon existente AstroXmind-Ensayo con git pull --ff-only; comprobar HEAD; npm.cmd run dev (Node 26 instalado). P01 arranque y TT05; P02 recuperación de archivos tras reinicio; P03 seis modos y ancho móvil; P04 tres respuestas confirmadas, F5 y recuperación; P05 finalización y puntuación; P06 simulacro, contexto y temporizador; P07 repaso de errores; P08 fichas y recuperación. Usar sesiones nuevas de prueba, conservar historial existente. No fusionar ni publicar. P04 bloqueante; si falla, registrar evidencia y corregir antes de publicación. No repetir pruebas de legislación ni procesado masivo no afectados.

### ENERO-LITE-LEG-03 — importación idempotente experimental (26-12-2026)

Base 1dfd02d7. Corrección de orden antes del tramo sin orden, aceleración equivalente de decodificación de originales y reintento nativo de corpus BOE explícito, sin motor ni asignador nuevo. 80/80 navegación local. Prueba real de desarrollo Ley 39/40: 459 unidades, segundo plan sin archivos y 459 IDs reutilizados; 41/51 documentos pasan adaptador/renderizador previamente. Pendiente comprobar CI del commit integrado y transporte remoto con datos sintéticos; no afirmar persistencia de legislación real ni equivalencia de versiones. El piloto de leyes, la conciliación de fuentes antiguas y los 10 documentos que exceden límites siguen separados. No fusionar, publicar ni modificar contenidos reales.

### ENERO-LITE-LEG-06-FIX / LEG-07 — escala y títulos (26-12-2026)

PR sandbox #248, HEAD anterior `60908bd53e486251bc015867721056752cf1963a`: 13 normas, 1.389 unidades nuevas, 1.624 documentos totales. CI 51943523348 falló por heap después de generar rutas; Wiki 51943523308 pasó. Corrección: índice estático compartido y navegación contextual para ramas importadas, sin alterar IDs ni contenido; límite común de títulos de 512 caracteres, sin truncamiento. Pruebas focalizadas de importación 16/16 y carga del índice con error/reintento. La aceptación completa exige CI verde y prueba de crecimiento. LEG-07 preparado fuera de GitHub: cinco normas, 394 unidades, simulación sin cambios en producción. No cargar LEG-07 en remoto hasta confirmar ambos checks del arreglo; revalidar plan frente al HEAD real. Mantener fuera las fuentes que superen límites, y CE protegida. No fusionar, publicar ni modificar Aurora.

### ENERO-LITE-LEG-07 a LEG-12 — 26-12-2026

Sandbox #248. LEG-11 `caaa31351f489700b5386cc8b7c13c452f85568c`: CI 51948188273 y Wiki Build 51948188269 verdes. 44 normas, 3.213 unidades, 3.448 documentos totales. Compilación local de 3.448 documentos y exportaciones; 3.459/3.459 pruebas de navegación renderizada. Auditoría local: 44 originales recuperados byte por byte, todas las huellas de bloques/unidades y 3.213 identidades reconocidas; recibos LEG-08 a LEG-11 corregidos a SHA real de base. LEG-12: identidad DOUE-L explícita y límite compartido de Markdown de 200.000 caracteres para RGPD y ENS, 193 unidades en plan, 387 rutas, cero alta sobre documento previo. Los tres originales PDF superiores a 640 KiB siguen fuera; CE protegida e introducción separada. No fusionar, publicar ni modificar Aurora; validar CI del siguiente SHA antes de proseguir. No se certifica aceptación física ni revisión jurídica de vigencia.

### ENERO-LITE-LEG-13 — cierre técnico de nuevas normas (26-12-2026)

LEG-12 `1ff020ce568486afcb128c1510aff4a33523ac10`: CI 51951962241 y Wiki 51951962108 satisfactorias. 46 normas, 3.406 unidades y 3.641 documentos. LEG-13: tres PDF grandes, 43 unidades, archivo exacto en 16 partes, recuperación por CLI y commit atómico. La propuesta deja las 49 nuevas normas del corpus en la rama de ensayo; CE ya existente protegida e introducción no normativa separada. Pendiente verificar CI del nuevo SHA y reconciliación/entrada de introducción sin duplicar la CE; después convocatoria, exámenes y control de estudio. No fusionar, publicar ni modificar Aurora. No se acredita vigencia normativa ni aceptación física.
