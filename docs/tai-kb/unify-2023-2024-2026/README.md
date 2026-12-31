# TAI-KB-UNIFY-2023-2024-2026 — 27-12-2026

Estado: **unificación estructural/editorial completada; NO certificada ni importable**. Rama documental aislada; no cambiar main ni producción.

## Recuperación

Base principal: a71eda27d35397320bec3e8f810175e35457d507 (cierre editorial 2023 persistido). Base previa de auditoría: b5989c08623e62ce6f07f80ad8102a875dcf9fee (docs/tai-kb-consolidate-lite-01). Se recuperaron los UID y los literales del banco de esa rama: 270 UID de 2024 y 40 UID ausentes en el cierre de 2026; los restantes coincidieron con el material ya persistido. No se repitió la extracción de banco/PDF. Se conservan identificadores de ocurrencia, UID, modelos, grupos, opciones literales por modelo, respuesta histórica y estado, referencia al original y correspondencias anteriores. Códigos editoriales históricos no inferidos.

## Resultado

- 405 grupos (135 por año), 675 ocurrencias y UID únicos, 1620 opciones de referencia A/single. Los literales B se conservan en su ocurrencia, pero no incrementan frecuencia.
- 786 claves candidatas: 548 del catálogo 2024–2026 + 242 claves 2023 adicionales por coincidencia exacta – 4 equivalencias editoriales adicionales. Se preservan las 2 equivalencias previas. 80 unidades con relaciones de dos o más años; 11 en los tres.
- 120 relaciones temáticas (63 previas y 57 nuevas); no equivalen a navegación de producción ni a certificación de padre canónico.
- 10 anulaciones registradas (6 de 2023 reportadas en tandas, 4 de 2024 en plantillas locales); no hay certeza de ausencia de anulaciones de 2026. Reservas no activadas automáticamente. Se guardan separadamente sin frecuencia ordinaria.
- 2023: 90 respuestas de definitiva transcrita en tandas, 39 provisionales, 6 anulaciones reportadas; 27 conflictos candidato primario/opción correcta y 58 opciones sin enlace que requieren revisión (excluidas las de anuladas). 2024: 131 respuestas de plantillas locales y 4 anulaciones; 2026: 135 respuestas provisionales A, 20 cotejadas con PDF local provisional, B/definitivas pendientes.
- 21 ajustes de destino primario respecto a la auditoría anterior y 4 divergencias de destinos de opciones 2026; ambos historiales conservados. Se revisaron las tres correcciones 2024 de cross-2024-2026-01: art. 62 / art. 92 y Composite / Decorator mantienen relación relacionada, no frecuencia directa para el segundo; pruebas de integración sustituye a la categoría general, que queda como contexto temático.
- No se fusionan conceptos por similitud lexical automática. Alias de consulta históricos separados de equivalencias. Las claves son provisionales; 15 tienen candidatos a ID canónico y 0 se han asignado para producción. Revisar semántica residual antes de integrar.

## Recorridos virtuales

| Recorrido | Candidatos históricos | Preselección curricular | Review prioritario | Obsoletos excluidos | Confirmados activos |
|---|---:|---:|---:|---:|---:|
| Preguntas 2023 | 143 | 116 | 27 | 0 | 0 |
| Preguntas 2023 expandido | 290 | 255 | 35 | 0 | 0 |
| Preguntas 2024 | 120 | 98 | 22 | 0 | 0 |
| Preguntas 2024 expandido | 247 | 224 | 23 | 0 | 0 |
| Preguntas 2026 | 120 | 98 | 21 | 1 | 0 |
| Preguntas 2026 expandido | 332 | 280 | 50 | 2 | 0 |
| Preguntas de examen | 346 | 277 | 68 | 1 | 0 |
| Preguntas de examen expandido | 778 | 671 | 105 | 2 | 0 |

El fundamental contiene destinos primarios y destinos de opción correcta candidata; cuando difieren quedan marcados para revisión. El expandido añade conceptos de distractores y relaciones específicas justificadas; no interpreta distractores falsos como proposiciones válidas. Las opciones de contexto no generan frecuencia independiente. Ancestros solo como contexto; no se incluyen hermanos por defecto. Se ordenan por epígrafe candidato, con ancestro antes que hijo cuando ambos están incluidos. Frecuencias directas, alternativas, relacionadas, reservas y anuladas separadas; deduplicación por grupo de pregunta y clave. Ninguna ponderación activa se da por válida mientras esté pendiente.

## Vigencia convocatoria 2026

Fuente contrastada: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839 (anexo V, apartado 3, 34 epígrafes). Asociación editorial de familias y excepciones específicas por clave; **candidato curricular, no certificación del contenido**. Conservar evidencia del manifiesto validity-10. 784 unidades quedan inciertas a nivel de proposición, 2 deprecadas (régimen histórico de registros y calendario; peso activo 0). No asignar pesos ni activar rutas hasta comprobar exactitud normativa/técnica, equivalencia de proposiciones, fuentes y plantillas. El campo curricularCandidates permite priorizar el trabajo de revisión sin confundirlo con confirmedActive. Ausencia de mención literal no se usa como motivo de exclusión. Las dos deprecadas permanecen archivadas.

## Archivos y reproducción

- catalog-index.json + catalog-01..04.json: catálogo único por clave, dividido en cuatro partes, y jerarquía.
- questions-2023/2024/2026.json: relaciones y las 675 ocurrencias con trazabilidad; literal de banco recuperado, no reextraído.
- routes.json: 8 recorridos (candidatos históricos, ordinarios, solo reserva, anulados, preselección, revisión prioritaria, confirmados).
- audit.json: cifras, UID recuperados, diferencias y limitaciones.
- rebuild.mjs: generador determinista offline; usa Node estándar, verifica SHA Git de los ocho archivos originales indicados en catalog-index.json. Recuperar cada archivo de su ref indicado (los tres consolidated-* pertenecen a la rama previa). Ejecutar `node rebuild.mjs /ruta/entradas /ruta/salida-nueva`. Comparar los JSON generados byte por byte. En el saneamiento se ejecutó la CLI con las ocho entradas fijadas. Mantener el generador en su ruta del repositorio. También lee las seis páginas de examen de 2026 de la wiki y verifica por SHA-256 los 270 pares de UID y enunciado. El [índice operativo](../../saneamiento/README.md) documenta el contraste.

Siguiente: TAI-KB-UNIFY-VALIDATE-01. Resolver primero plantillas definitivas y anomalías directas, verificar proposición vigente y epígrafe por relación empezando por los 277 candidatos fundamentales de alcance curricular, después revisar el resto y certificar recorridos; contrastar asociaciones ambiguas y reconciliar IDs canónicos antes de importar. Sin Codex, sin API de pago y sin producción.


## Prioridad exclusiva 28-12-2026 · recuperación Enero 2027

[Inventario, carencias y resultado](enero-2027-recovery/README.md) · [auditoría](enero-2027-recovery/audit.json). Primero XMind estratégico único (197 referencias del plan, 163+34) y estudio; después recorridos de examen y navegación inversa. Se han materializado candidatos con 405 grupos, 675 ocurrencias y 270 enunciados recuperados por UID. No certificado: definitivo 2026 y destinos pendientes. Aplazar planificador, convergencia importación/navegación y demás desarrollo. Sin cambios de producción. Siguiente imprescindible: aceptación física XMind y definitivas, no refactorización.
