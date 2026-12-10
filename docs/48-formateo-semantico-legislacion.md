## SEM-BLIND-01 — principio maestro de generación ciega (2026-12-10)

Un prompt GENERAL debe producir un resultado INDIVIDUAL sin conocer el PMD esperado. Aplicar el [protocolo obligatorio](./semantic-blind-regression.md): congelar propuesta antes de consultar el histórico, comparar, inferir causas generalizables, versionar el único reglamento y repetir regresiones con reserva independiente. ChatGPT, GPT-OSS, Gemini y futuros motores comparten reglas y criterios. Prioridad de la línea de optimización semántica; no modifica aprobaciones ni autoriza publicación. Estado: protocolo documentado, auditoría estática parcial, primera iteración pendiente.

## SEM-HEADER-01 / SEM-CLIPBOARD-01

Producción anterior: CI #959, Wiki #989, Pages #665 SUCCESS; artefacto 16229315068. Pablo confirma acceso y copia directa correcta; falta cabecera Artículo 70. Copia de respuesta Markdown deformada observada (escapes y entidades). Aceptación parcial, no extrapolar criterios no confirmados. Nuevo prompt con identidad y título independientes, bloque de código copiable, cabecera hermana no legible exacta; validador exige cabecera y conserva literal. Fixture anterior ampliado con cabecera editorial, no nueva ejecución IA. No cambia fuente legal. Pendiente CI y Pages de esta revisión. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida; Aurora intacta.

## SEM-BATCH-REVIEW-01 — piloto manual Art70

Ruta `/sem-review/`: fuente BOE de Art70 fijada al commit 36e35ab7fc9656ec6d69b1b10c0a51b7aee18474 y ruta original; propuesta inicialmente vacía, prompt canónico copiable, ChatGPT manual (modelo no verificado), vista TreeTable reutilizada, controles locales de literal normalizado, estructura de lista y numeración original explícita. Hashes de fuente y propuesta, sin guardar ni aprobar. No afirmar corrección semántica ni reversibilidad general; piloto individual, no catálogo de originales completo. AI.SEM sigue experimental. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. Pendiente CI, Pages y aceptación física.

## SEM-BATCH-UI-01 — panel de planificación publicado

Ruta `/sem-batch/`: inventario real derivado en build, filtros catálogo/documento/rama y estado; ley/convocatoria deshabilitadas hasta asociación explícita. Candidatos/excluidos/conflictos y manifiesto consultable. Validadas siempre protegidas; sin PAT, red, escritura ni transformación. Diseño adaptable con controles de 44px. Prueba DOM con inventario real y registro protegido. Pendiente aceptación física TCL y publicación. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. No Aurora.

## SEM-BATCH-CATALOG-02 — inventario publicado de solo lectura

Adaptador `scripts/semantic-inventory.mjs` usa las mismas entradas y validación del índice de navegación; excluye borradores y obtiene objetos existentes de comentarios semánticos. Conserva ID documental y de objeto, ancestros explícitos, revisión, hashes y versión de agente. Comprueba fuente literal de sección BOE explícita y única, integridad del registro y tabla única; ambigüedad bloquea candidatura. No atribuye ley/convocatoria sin relación canónica explícita; estos ámbitos quedan pendientes. No convierte tablas antiguas ni reconstruye texto. No publica inventario ni realiza escrituras. Prueba crítica sobre Art69 sin modificar su contenido. Siguiente: validar y conectar panel de planificación; TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida. No Aurora.

## SEM-BATCH-PLAN-01 — planificación sin escritura

Contrato puro en `src/lib/semantic-batch-plan.mjs`: recibe inventario explícito con identidad, ámbito, estado, revisión, hashes y agente. Filtra documento/rama/ley/convocatoria/catálogo; detecta IDs duplicados incluso fuera del ámbito, fuentes cambiadas, snapshots inválidos y agentes incompatibles. Excluye validadas por defecto; incluirlas requiere autorización explícita y filtro de estado, y conserva requisito de aprobación individual. Devuelve manifiesto sin texto fuente ni credenciales; no transforma, no guarda ni publica. Prueba crítica integrada en suite semántica. Pendiente catálogo real y panel Wiki/TCL; no afirmar aceptación física. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. No Aurora.

# 48 — Formateo semántico legislativo
SEM-OBJ / SEM-EDITOR / SEM-REVIEW / SEM-BATCH. Prioridad CIRCUITO-TCL.
## Prompt del agente AI.SEM
Recibe texto literal de legislación y procedencia verificable. No inventes, resumas, omitas, sustituyas términos ni alteres puntuación. Divide por dependencias semánticas: sujeto, predicado, complementos compartidos, coordinaciones copulativas/disyuntivas, condiciones y excepciones. Conserva conjunción al final de rama cuando el patrón de Pablo lo avale; no cortes expresiones indivisibles. Anida complementos comunes, identifica números originales frente a editoriales, usa mayúsculas de presentación sin cambiar literal, descriptores no legibles, cabecera hermana. Reconstruye y compara original exacto antes de proponer. Si hay duda, señala revisión; no inventes estructura ni apruebes. Devuelve IR y proyección TreeTable. Conserva identidad, hash y versión.
## Implementación piloto
AI.SEM 0.1.0 ejecuta reglas locales conservadoras, no LLM. Fragmentación limitada a coordinaciones reconocidas del art.56, sin pretender resolver sintaxis general ni anidación completa. Rechaza sintaxis rica, selección parcial de línea, fuente no vinculada. Tablas antiguas: sólo fuente legal explícita y una tabla por documento; no inferir por título. Original conservado en metadato PMD de comentario MDX codificado; historial de cuerpos previos; Git conserva revisiones guardadas. Guardado manual; restaurar elimina objeto activo, deshacer o Git conserva historial. Estado validado protege preparación de propuestas. Cambios manuales se detectan al registrar revisión, no certificar automáticamente. Actualización por hash/version independiente. Matrix/Tree registradas sin agentes activos.
## Procesamiento masivo
Catálogo de objetos por ID y destino de navegación, fuente/hash, agente/version, estado, revisión aprobada. Ámbitos documento, rama, ley, convocatoria, catálogo; filtro por estados; excluir validadas salvo autorización explícita. Plan sin escrituras, manifest de candidatos y conflictos, propuesta por objeto, aprobación por revisión, commit atómico con control de revisión remota y recuperación Git. Políticas manual/diferida/masiva; sólo manual activa. Función pura de selección de candidatos incluida; panel y ejecución masiva pendientes. AI-INBOX reutilizará este registro, sin tocar TT05 ni Aurora.


SEM-OBJ-03: acceso publicado limitado a documento de una tabla sin ambigüedad, apertura editor con comprobación literal de revisión; estado visible. Preview retira comentario antes de render y conserva offsets. Guardado verifica hash fuente/cuerpo y protección de aprobaciones. Gate ignora sólo comentario MDX semántico exacto dentro de TreeTable, verifica registros y no exime cambios de importación/estructura. Restauración de validada bloqueada hasta reapertura explícita. Creación de nueva etiqueta desde prosa requiere vía de publicación con evidencia; pendiente. No afirmar prueba física.


SEM-LAB-01 — prioridad actual: aislar entrenamiento del agente antes de integración. PR #134 permanece borrador sin fusionar. Laboratorio PC /sem-lab/ con texto literal, PMD editable y TreeTable real en tres columnas, comprobación literal y prompt copiable. Ejemplo manual etiquetado. Sin ejecución LLM integrada todavía, sin guardar, sin PAT; copiar petición a ChatGPT y pegar PMD. No modificar Aurora ni TT05. AI-INBOX y TT-06.5 abiertos aplazados.


SEM-PERSIST-01 — piloto Art69 desde Markdown estándar original, fuente literal separada de notas BOE y PMD independiente con identidad/hash/revisión. AI.NORM normaliza bruto a Markdown estándar sin cambiar contenido; fuente bruta/referencia preservada si existe. AI.SEM modos desde cero (predeterminado) / conservar estructura; ejecución ChatGPT manual copiable, no API. Tres paneles desde componente; guardado mediante PAT existente y seguimiento publicación. PR #134 suspendida. AI-INBOX y TT-06.5 abiertos aplazados. No Aurora.


## SEM-SOURCE-01 — fuente canónica independiente

Ver [contrato y piloto Art76](semantic-source-contract.md). Identidad documental y navegación permanecen en la colección publicada; la fuente original MD se conserva fuera de ella y la copia BOE del MDX se coteja con el hash canónico. No habilita lotes ni sustituye aprobaciones.
