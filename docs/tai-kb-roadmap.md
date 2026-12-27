# TAI-KB · Base de conocimiento reutilizable — Enero Lite

Aprobado por Pablo el 26-12-2026. Primera línea de trabajo de contenidos TAI; no sustituye los requisitos de importación legislativa de Enero Lite. Estado: planificación aprobada, ejecución pendiente.

## Contrato
- Los exámenes determinan la cobertura necesaria, no la jerarquía física. Procesar del más reciente al más antiguo, distinguiendo convocatoria, fecha efectiva, modelo y pregunta.
- Fuentes genéricas: reutilizar Legislación; crear Informática y agrupaciones emergentes (p. ej. Redes > Direccionamiento IP > IPv6, Bases de datos > SQL). No preconstruir una taxonomía exhaustiva ni usar bloques oficiales como carpetas de fuentes.
- Unidades pequeñas, autónomas y reutilizables, suficientes para comprender y responder; evitar fragmentación artificial y duplicados. Buscar primero, reutilizar, ampliar o crear según necesidad. Conservar fuentes y evidencia oficial; señalar incertidumbre y cambios normativos/tecnológicos.
- Separar fuentes, árbol lógico de convocatoria (bloques/temas/apartados y relaciones padre-hijo) y recorridos virtuales. Asociaciones muchos-a-muchos; una fuente puede aparecer en varios contextos. La jerarquía oficial puede cambiar sin mover fuentes.
- Identidad hexadecimal permanente independiente de ruta, título y posición; reutilizar asignador existente. Referencias por ID, no por ruta física. Resolver mediante índice ID→ubicación, actualizable al mover/importar y reconstruible; detectar duplicados, huérfanos y referencias rotas. Renombrar/mover conserva ID; copia independiente obtiene otro; división/fusión exige trazabilidad y reconciliación de referencias. Verificar soporte real antes de implementar; no introducir otro motor innecesario.
- Relacionar cada pregunta con uno o varios nodos suficientes, con procedencia y respuesta oficial; conservar frecuencia histórica y eventos de estudio por ID. Recorrido fundamental = unión deduplicada de nodos necesarios para todas las preguntas; recorrido por año/examen = subconjunto correspondiente. Ancestros solo como contexto, no incluir automáticamente hermanos ni ramas completas. Temario completo y complementario separados.
- Priorizar contenido utilizable en enero, minimizar Codex; análisis, redacción y datos fuera de Codex cuando sea posible. No exigir interfaz avanzada ni algoritmo adaptativo para enero.

## Hoja de ruta
| ID | Entregable | Estado |
|---|---|---|
| TAI-KB-01 | Reglas mínimas de granularidad, identidad, reorganización y referencias; comprobar compatibilidad existente | Contrato completado; integración por verificar |
| TAI-KB-02 | Comparativa ligera de programas oficiales históricos, cambios de ubicación y agrupaciones recurrentes, con enlaces oficiales | Completado (muestreo) |
| TAI-KB-03 | Procesar último examen oficial y construir incrementalmente fuentes y relaciones | En curso: lotes 01–07 |
| TAI-KB-04 | Procesar exámenes anteriores, reutilizar y ampliar unidades | Pendiente |
| TAI-KB-05 | Auditoría de cobertura pregunta→contenido, respuestas oficiales, duplicados e integridad | Pendiente |
| TAI-KB-06 | Asociar a árboles de convocatoria y generar recorridos global y anuales por ID | Pendiente |
| TAI-KB-07 | Completar progresivamente apartados oficiales no cubiertos por preguntas | Pendiente |

Preparar relaciones de convocatoria y recorridos desde la primera pregunta aunque su materialización se consolide en 06. Registrar avance por examen y lote, evidencias, unidades creadas/reutilizadas/ampliadas, preguntas pendientes y siguiente acción. Recuperar y verificar el análisis previo de IPv4 y el inventario histórico antes de repetirlo; cifras previas no certificadas aquí.

## Reanudación
Leer este documento y la continuidad general. Empezar por TAI-KB-01 y 02 de forma minimalista, después 03. No modificar código ni contenidos reales durante la planificación; reservar integración técnica para cuando se compruebe el contrato existente. No dar por ejecutada una fase sin evidencia.

## TAI-KB-01 · Contrato mínimo (26-12-2026)

Revisión estática de main: [NAV-01](14-navigation-contract.md), [NAV-03](16-document-references.md), [NAV-04](23-reference-relations.md) y [regresión de renombrado](../tests/reference-rebuild.test.mjs). El contrato publicado admite IDs documentales doc-000000 reservados, padre lógico único, referencias doc:ID#ref-ancla, índice derivado y reconstrucción de enlaces tras mover/renombrar. La prueba existente comprueba dos builds con caché persistente; no se ha ejecutado de nuevo. No asumir que el asignador hexadecimal de desarrollos posteriores esté integrado en main ni sustituir IDs vigentes. Antes de importar, verificar asignador efectivo y compatibilidad de IDs de nodos; conservar los existentes. No usar IDs inventados en producción.

Reglas operativas:
1. Unidad = concepto autónomo que permite comprender una o varias preguntas; separar si es reutilizable independientemente (IPv4/IPv6), agrupar definiciones inseparables. Agrupaciones emergentes genéricas; no crear carpetas por tema oficial.
2. Buscar por concepto, sinónimos y contenido antes de crear; reutilizar si suficiente, ampliar si falta conocimiento, crear solo si no existe. Mantener procedencia y vigencia; no sustituir silenciosamente respuestas históricas.
3. Preparar datos de trabajo independientes del formato de producción: unidad (clave provisional, título, agrupación, contenido, fuentes, vigencia), pregunta (convocatoria, fecha, modelo, número, respuesta oficial, procedencia), cobertura (pregunta→unidad, justificación, estado), asociación oficial (versión del programa, apartado→unidad). Claves provisionales no son IDs de producción; reconciliar al importar.
4. Mantener un padre canónico para cada unidad en el árbol existente; pertenencias adicionales mediante relaciones, no duplicación ni múltiples padres en navigation.parent. Recorridos derivados de cobertura validada; deduplicar por identidad, ancestros solo contexto. Orden inicial lógico/pedagógico; conservar metadatos de año y pregunta.
5. Mover/renombrar conserva ID y anclas. Mover un fragmento entre documentos requiere reconciliar referencias compuestas; no está acreditada resolución automática de fragmentos trasladados entre páginas. División/fusión: mapa explícito de equivalencias y revisión antes de publicar. No crear un segundo resolver.
6. Criterio de aceptación de cada lote: respuesta oficial verificada o pendiente explícita, cobertura suficiente justificada, sin duplicados conocidos, referencias resolubles al integrar, trazabilidad. No declarar cobertura por mera coincidencia de palabras.

Estado: contrato documental completado; compatibilidad del esquema hexadecimal y recorridos muchos-a-muchos en producción pendiente de verificación antes de integración. No bloquea TAI-KB-02/03 con datos provisionales. Sin cambios de código ni ejecución de pruebas.

Siguiente: TAI-KB-02, comparar programas oficiales de varias convocatorias, registrar ejemplos concretos de cambios y enlaces BOE/INAP, sin diseñar taxonomía exhaustiva; continuar después con el examen más reciente.

## TAI-KB-02 · Comparativa histórica ligera (26-12-2026)

Fuentes oficiales de ingreso libre AGE: [2021, anexo VII](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2021-8892), [2023, anexo VI](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-2175), [2024](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-14098) (localizado, no cotejado íntegramente), [2025, anexo V](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-26262), [2026, anexo V](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839).

Evidencia comparada por muestreo:
- 2021 III.10 incluye CASE y repositorios; 2023 y 2025 III.9 conservan repositorios/control de versiones sin mención explícita a CASE. Conservar conocimiento histórico y cambiar asociaciones, no eliminar fuentes.
- Bases de datos: gestores II.5, diseño III.1, SQL III.3 y administración IV.2 en programas recientes. Una agrupación genérica Bases de datos permite asociaciones distintas a nivel de unidad.
- TCP/IP IV.7 y contenedores IV.3 permanecen en 2021, 2023 y 2025: reutilizar unidades estables.
- 2026 II.6 añade IA, inteligencia de negocio, OLTP/OLAP. Separar conceptos reutilizables; no generar por adelantado todo el nuevo tema en la ruta histórica.
- Versionar asociaciones por convocatoria y distinguir año de convocatoria, año efectivo de examen y sesión. La ausencia de mención explícita no demuestra exclusión material. No inferir cobertura por coincidencia de epígrafes.

Conclusión: mantener TAI-KB-01 sin taxonomía adicional. Comparativa representativa, no diff literal exhaustivo; 2024 localizado pero pendiente de cotejo detallado si fuera necesario.

## Preparación TAI-KB-03
Recuperar inventario histórico y trabajo IPv4 previo; contrastar con cuestionarios y plantillas definitivas INAP. Empezar por la convocatoria 2025 celebrada en 2026; comprobar fechas y sesiones ordinaria/extraordinaria, modelos equivalentes y anulaciones. La convocatoria 2026 publicada en noviembre es una versión del programa, no evidencia de examen celebrado. Procesar lotes pequeños, conservar pregunta y respuesta oficial, deduplicar modelos equivalentes sin perder ocurrencias, buscar/reutilizar/ampliar/crear unidades, registrar cobertura y asociaciones a programa 2025 y 2026 cuando proceda. Generar candidatos a recorridos global y año efectivo 2026, con filtro por convocatoria. Mantener claves provisionales hasta reconciliar IDs reales. No publicar contenidos ni declarar preguntas cubiertas sin evidencia. Primer lote: recuperar material previo y verificar una muestra antes de escalar.

## TAI-KB-03 · Avance
[Lote 01 Redes](tai-kb/lote-01-redes.md): tres unidades IPv4 reutilizadas/reorganizadas y una IPv6 nueva, cinco parejas candidatas (diez ocurrencias). Recuperados originales de biblioteca; inventario 270 ocurrencias, 131 parejas exactas candidatas y cuatro ambiguas. Publicación INAP de definitivas confirmada, PDF directo no accesible; cero parejas certificadas en esta sesión. Siguiente lote SQL: UNIQUE, JOIN, GROUP BY. No modificar producción.

[Lote 02 SQL](tai-kb/lote-02-sql.md): tres unidades nuevas, tres parejas candidatas. JOIN y GROUP BY cotejados con textos A/B extraídos del banco, respuestas A provisionales; UNIQUE pendiente de enunciado completo. Definitivas inaccesibles. Acumulado siete unidades, ocho parejas candidatas (16 ocurrencias), cero certificadas. Siguiente lote Java/Spring Boot A4–7/B5,4,6,7.

[Lote 03 Java](tai-kb/lote-03-java.md): cinco unidades nuevas (cuatro principales y una dependencia), cuatro parejas candidatas. A provisionales a/b/a/c; B sin definitiva, texto de B4 pendiente. Acumulado 12 unidades, 12 parejas candidatas (24 ocurrencias), cero certificadas. Siguiente lote .NET A8–9/B9–8 y HTML/XML A10–12/B12,11,10. Sin cambios de producción.

## Requisito transversal — origen e importancia por pregunta (26-12-2026)
Recuperar nomenclatura histórica acordada: BI2016TrnLbrGenNrmPrg1 y BI2026TrnLbrMod1GenNrmPrg2. BI=bloque I, año, TrnLbr=turno libre, Mod1=modelo, Gen=general, Nrm/Rsv=normal/reserva, Prg=número. Verificar contrato histórico exacto para supuestos, extraordinarios, otros turnos y semántica del año antes de emitir códigos; conservar IDs del banco y separar código editorial de identidad inmutable. El bloque del código histórico no se recalcula al cambiar programa. Cada nodo nuevo registra origen test directo o dependencia necesaria, referencias a preguntas con código y UID, estado de respuesta y convocatoria/fecha. Importancia derivada de frecuencia de preguntas distintas y convocatorias; contar ocurrencias A/B por separado para trazabilidad pero deduplicarlas para frecuencia. No equiparar reserva/anulada a válida sin política explícita; conservar estados. Mantener eventos de estudio separados de importancia histórica. Retroaplicar a lotes 01–03 antes de continuar lote 04; no inventar códigos faltantes ni certificar definitivas pendientes. Preparar enlaces bidireccionales y rutas por ID.

## METADATA-01 — Aplicación y puerta de calidad
Retroaplicado a lotes 01–03: 12 unidades (11 directas, una dependencia), 12 parejas distintas candidatas, 24 ocurrencias únicas y 26 asociaciones unidad-ocurrencia. Frecuencia directa por unidad: IPv4 límites=2, diez restantes directas=1, dependencia Java excepciones=0. Año efectivo 2026, convocatoria 2025. Cero certificadas. Contrato histórico recuperado parcialmente de conversación 03-12: BI2016TrnLbrGenNrmPrg1 y BI2026TrnLbrMod1GenNrmPrg2, distinción normal/reserva y anulaciones/sustituciones. No recuperada sintaxis completa de prácticos/extraordinarios ni regla inequívoca de bloque y año. Códigos editoriales pendientes; IDs de ocurrencia del banco reconstruidos y marcados pendientes de cotejo cuando corresponda. No inventar UID hash. Obligatorio para cada lote: registrar unidad, origen directo/dependencia/complementario, ID de ocurrencia y UID cuando recuperado, código editorial confirmado o pendiente, grupo de equivalencia, convocatoria, fecha, sección, reserva, estado de respuesta y relación; derivar frecuencia directa deduplicada y años, mantener dependencias separadas. Validar que toda unidad directa tenga al menos una relación y que las ocurrencias no inflen frecuencia. No certificar sin definitiva. Siguiente lote 04 .NET/web puede redactarse con este contrato; resolver nomenclatura pendiente antes de integración.

[Lote 04 .NET/web](tai-kb/lote-04-dotnet-web.md): cinco unidades directas con METADATA-01, cinco parejas candidatas, diez ocurrencias. Recuperados HTML A, XML A y async B; trazas y atributos pendientes de texto; definitivas y códigos editoriales pendientes. Acumulado 17 unidades (16 directas, una dependencia), 17 parejas, 34 ocurrencias únicas, 36 asociaciones, cero certificadas. Siguiente lote Fetch, TensorFlow, interacción web, REST A13–16/B14,15,13,18.

[Lote 05 JS/Python/HTTP](tai-kb/lote-05-js-python-http.md): cuatro unidades directas, cuatro parejas candidatas, ocho ocurrencias; A provisionales a/a/d/b, B18 texto cotejado, otros B pendientes. Reutilización contextual HTML y Spring; unidad HTTP genérica preparada para teoría A76/B77 sin contabilizar todavía. Acumulado 21 unidades (20 directas, una dependencia), 21 parejas, 42 ocurrencias, 44 asociaciones, cero certificadas. Siguiente lote accesibilidad HTML main/menú, Git clone y XSS A17–20/B17,16,20,19.

[Lote 06 accesibilidad/Git/XSS](tai-kb/lote-06-accessibility-git-xss.md): cuatro unidades directas, cuatro parejas candidatas, ocho ocurrencias. A17/A18 provisionales c/a; B20/B19 técnicas d/a, A19/A20 pendientes. Git corregido de clone a fetch. Acumulado 25 unidades (24 directas, una dependencia), 25 parejas, 50 ocurrencias, 52 asociaciones, cero certificadas. Supuesto I normal 20/20 parejas redactadas provisionalmente. Siguiente lote reservas supuesto I 1–5, frecuencia separada.

[Lote 07 reservas I](tai-kb/lote-07-reservas-i.md): cinco unidades directas reserva, cinco parejas, diez ocurrencias. A textos completos y provisionales b/c/a/b/d; B pendiente cotejo individual. Frecuencia ordinaria 0 y reserva 1 por unidad; activación desconocida. Acumulado 30 unidades (24 directas ordinarias, cinco directas reserva, una dependencia), 30 parejas (25 normales, cinco reserva), 60 ocurrencias, 62 asociaciones, cero certificadas. Supuesto I 25/25 parejas redactadas. Siguiente lote supuesto II A4–8, recuperar equivalencias B. Sin producción.

[Lote 08 sistemas/redes](tai-kb/lote-08-sistemas-redes.md): cuatro unidades directas, cinco parejas, diez ocurrencias. A4–8/B4,5,9,7,8. Docker frecuencia 2; otras 1. Acumulado 34 unidades, 35 parejas (30 normales, cinco reserva), 70 ocurrencias, 72 asociaciones, cero certificadas. Supuesto II normal 8/20. Siguiente A9–13, reutilizar Docker y rutas Linux; A9/B6 y B10 ruta efectiva. A5 texto pendiente, códigos y definitivas pendientes.

[Lote 09 diagnóstico](tai-kb/lote-09-diagnostico.md): cinco parejas A9–13/B6,11,10,13,12; dos unidades nuevas y dos ampliadas en lote 08. Docker frecuencia 3, rutas 2, diagnóstico TCP 2, firewalld 1. Acumulado 36 unidades, 40 parejas (35 normales, cinco reserva), 80 ocurrencias, 82 asociaciones, cero certificadas. Supuesto II normal 13/20. A12/B13 equivalencia semántica candidata por contaminación de opción d con contexto siguiente; preservar original y cotejar PDF. A13 texto completo y B10 opciones pendientes. Siguiente II A14–18, backups 3-2-1, tar.gz y restantes según banco. Sin producción.

[Lote 10 backup/auditoría/AD](tai-kb/lote-10-backup-auditoria-ad.md): cinco unidades nuevas, cinco parejas A14–18/B14,15,17,16,20 cotejadas por texto y opciones, provisionales A c/b/d/d/a; B sin plantilla. Acumulado 41 unidades, 45 parejas (40 normales, cinco reserva), 90 ocurrencias, 92 asociaciones, cero certificadas. Supuesto II normal 18/20. Siguiente lote A19/B19 AD DS, A20/B18 Copy-Item y reservas II, reutilizar AD y firewalld. Códigos editoriales, UID B parciales y definitivas pendientes. Sin producción.

[Lote 11 cierre prácticos](tai-kb/lote-11-cierre-practicos.md): siete parejas candidatas, cuatro unidades nuevas y dos ampliadas. Acumulado 45 unidades, 52 parejas (42 normales, diez reserva), 104 ocurrencias candidatas, 106 asociaciones, cero certificadas. Prácticos 50/50 redactados, R5 II B y plantilla A pendientes. Incidencia extracción rich rule R1. Siguiente teoría A75–80, reutilizar HTTP. Sin producción.

[Lote 12 teoría redes](tai-kb/lote-12-teoria-redes.md): seis parejas candidatas, cinco unidades nuevas y HTTP ampliada. Tres hashes A/B coincidentes, otras tres pendientes. Acumulado 50 unidades, 58 parejas (48 ordinarias, diez reserva), 116 ocurrencias candidatas, 118 asociaciones, cero certificadas. Teoría normal 8/80. Siguiente A68–72, recuperar contenidos y equivalencias. Sin producción.

[Lote 13 seguridad/CPD/OSI](tai-kb/lote-13-seguridad-cpd-osi.md): cinco unidades nuevas, cinco parejas A68–72/B72,71,70,74,73; hashes coincidentes, diez UID recuperados, A provisional a/c/b/b/c, B sin plantilla. Acumulado 55 unidades, 63 parejas (53 ordinarias, diez reserva), 126 ocurrencias candidatas, 128 asociaciones, cero certificadas. Teoría normal 13/80. Siguiente A62–67: hipervisor, snapshot, Docker run, Kubernetes, AD GPO, port security; reutilizar Docker, backup, AD. Sin producción.

[Lote 14 virtualización](tai-kb/lote-14-virtualizacion.md): seis parejas candidatas, tres unidades nuevas y tres ampliadas. Docker 4 ordinarias, AD 3 ordinarias y 1 reserva, backup 2 ordinarias. A66 PSO no GPO genérica. Acumulado 58 unidades, 69 parejas (59 ordinarias, diez reserva), 138 ocurrencias candidatas, 140 asociaciones, cero certificadas. Teoría 19/80. Siguiente A56–61. Sin producción.

[Lote 15 pruebas/Linux](tai-kb/lote-15-pruebas-linux.md): seis unidades nuevas, seis parejas candidatas A56–61/B58,57,56,61,60,59; A56 pendiente, B58 OneTrust solución técnica d; once UID recuperados. Referencias contextuales Git, JUnit, auditd y systemd sin sumar frecuencia. Acumulado 64 unidades, 75 parejas (65 ordinarias, diez reserva), 150 ocurrencias candidatas, 152 asociaciones, cero certificadas. Teoría 25/80. Siguiente A50–55. Sin producción.

[Lote 16 web/accesibilidad/MFA](tai-kb/lote-16-web-accesibilidad-mfa.md): seis parejas A50–55/B51,50,53,52,55,54, doce UID, cuatro unidades nuevas y dos ampliadas. Acumulado 68 unidades, 81 parejas (71 ordinarias, diez reserva), 162 ocurrencias candidatas, 164 asociaciones, cero certificadas. Teoría 31/80. A56 del lote anterior recuperada parcialmente con UID q-4ca393dff04d4b85fb09ea05a1b07b977777bf6063fd010236804a58bdddec50, texto y opciones coinciden B58; plantilla A pendiente. Siguiente A44–49. Sin producción.

[Lote 17 programación/runtime](tai-kb/lote-17-programacion-runtime.md): seis unidades nuevas, A44–49 provisionales d/b/c/c/c/d, cinco equivalencias B46,45,49,48,47 para A45–49; B de A44 pendiente. Diez UID recuperados. Acumulado 74 unidades, 87 preguntas distintas redactadas (77 ordinarias, diez reserva), 173 ocurrencias identificadas o candidatas de 174 esperadas, cero certificadas. Teoría 37/80. Siguiente A38–43 y recuperar B de A44. Sin producción.

[Lote 18 bases de datos y estructuras](tai-kb/lote-18-bases-datos-estructuras.md): seis unidades nuevas, A38–43 provisionales a/d/a/d/a/c, cinco equivalencias B38,37,40,44,43; B de A40 pendiente. Resuelta A44/B42 del lote anterior. Doce UID recuperados incluyendo B42. Acumulado 80 unidades, 93 preguntas distintas (83 ordinarias, diez reserva), 185 ocurrencias identificadas o candidatas de 186 esperadas, cero certificadas. Teoría 43/80. Siguiente A32–37 y resolver B de A40. Sin producción.

[Lote 19 NoSQL, objetos y móvil](tai-kb/lote-19-nosql-objetos-movil.md): cinco unidades nuevas, seis parejas A32–37/B31,36,35,34,33,39 con hashes coincidentes, A provisional a/d/a/c/c/b. NoSQL frecuencia 2. Resuelta A40/B41. Trece UID recuperados. Acumulado 85 unidades, 99 preguntas distintas (89 ordinarias, diez reserva), 198 ocurrencias identificadas o candidatas, cero certificadas. Teoría 49/80. Siguiente A26–31. Sin producción.

[Lote 20 hardware y formatos](tai-kb/lote-20-hardware-formatos.md): seis unidades nuevas, seis parejas A26–31/B27,26,25,30,29,32 con hashes coincidentes, doce UID, A provisional d/b/a/b/c/c. Referencias contextuales sin sumar frecuencia. Acumulado 91 unidades, 105 preguntas distintas (95 ordinarias, diez reserva), 210 ocurrencias identificadas o candidatas, cero certificadas. Teoría 55/80. Siguiente A20–25, SSD A25/B28 localizado. Sin producción.

[Lote 21 administración y hardware](tai-kb/lote-21-administracion-hardware.md): seis unidades nuevas provisionales, A20–25/B17,22,21,24,23,28 hashes coincidentes, doce UID, A provisional c/c/a/a/d/c. A20 normativa histórica, vigencia y posible anulación pendientes; PID catálogo temporal; reconciliar artículos con nodos canónicos. Acumulado 97 unidades, 111 preguntas distintas (101 ordinarias, diez reserva), 222 ocurrencias identificadas o candidatas, cero certificadas. Teoría 61/80. Siguiente A14–19. Sin producción.

[Lote 22 ENS ENI derechos](tai-kb/lote-22-ens-eni-derechos.md): seis unidades provisionales, A14–19/B12,16,15,20,19,18 por hash o grupo coincidente, doce UID, A provisional c/b/c/b/c/a. Referencias canónicas normativas y consulta parcial BOE; vigencia exacta y resolución IDs pendientes. Acumulado 103 unidades, 117 preguntas distintas (107 ordinarias, diez reserva), 234 ocurrencias identificadas o candidatas, cero certificadas. Teoría 67/80. Siguiente A8–13, A13/B13 localizado. Sin producción.

[Lote 23 empleo, igualdad e identidad](tai-kb/lote-23-empleo-igualdad-identidad.md): seis unidades provisionales, A8–13/B8,7,11,10,14,13 hashes coincidentes, doce UID, A provisional b/a/d/b/d/b. Alternativas completas A10 pendientes. Referencias canónicas y fuentes oficiales enlazadas, no consultadas directamente; vigencia pendiente. Acumulado 109 unidades, 123 preguntas distintas (113 ordinarias, diez reserva), 246 ocurrencias identificadas o candidatas, cero certificadas. Teoría 73/80. Siguiente A2–7, A2/B1 y A7/B9 localizadas. Sin producción.

[Lote 24 Constitución, Gobierno y ODS](tai-kb/lote-24-constitucion-gobierno-ods.md): seis destinos provisionales (cuatro CE canónicos a reutilizar), A2–7/B1,4,3,6,5,9 por grupos coincidentes, once UID recuperados, B3 pendiente. A provisional c/c/a/d/b/d. CE art.9 cotejado BOE; restantes cotejos pendientes. Acumulado 115 unidades/destinos provisionales, 129 preguntas distintas (119 ordinarias, diez reserva), 258 ocurrencias identificadas o candidatas, cero certificadas. Teoría 79/80. Siguiente A1/B2 y reservas teóricas 1–5. Sin producción.

[Lote 25 cierre preguntas](tai-kb/lote-25-cierre-preguntas.md): A1/B2 y cinco reservas A/B mismo número, seis hashes idénticos, doce UID, B3 recuperado. 121 destinos provisionales, 135 preguntas redactadas (120 normales,15 reservas), 270 ocurrencias identificadas o candidatas, cero certificadas. Lote 26 auditoría integral contra banco completo, plantillas definitivas, fuentes, códigos, IDs canónicos y manifiestos de rutas. Sin producción.

[Lote 26 auditoría](tai-kb/lote-26-auditoria.md): mapa estructural consolidado 135 parejas, 131 hash y 4 contexto, 120 destinos directos y una dependencia excluida. [Manifiesto provisional](tai-kb/manifest-2026-audited.json). Certificación oficial, UID históricos escritos, fuentes y resolución canónica pendientes; no importar producción.

## CERT-04 — cierre documental
[Informe consolidado](tai-kb/cert-04.md). 25 lotes documentados; banco 270 UID/ID únicos, 131 parejas exactas y cuatro contextuales. Manifiesto con 0 duplicidades, 0 ausentes. Pendiente cotejo independiente global de UID escritos en primeros 20 lotes, definitivas, códigos históricos, identidad canónica y vigencia. Siguiente: resolución canónica en modo lectura y reutilización 2024. Sin producción.


## TAI-KB-DISTRACTORS-01 — Cambio de prioridad

Pausar 2019. Volver al examen ordinario 23-05-2026 (convocatoria 2025). Analizar las cuatro alternativas de cada pregunta, conservando ocurrencia, UID, modelo, letra y equivalencia semántica. Buscar primero unidades existentes, después temarios accesibles de OneDrive y repositorios de referencia, y fuentes primarias. Clasificar distractores como concepto real, concepto de otro tema, fragmento normativo, verdad condicionada, alteración o invención. Reutilizar/ampliar/crear candidatos de conocimiento verificables, con fuente exacta y vigencia; no inventar contenido. Mantener frecuencia directa separada de frecuencia como distractor, deduplicar modelos y distinguir reservas y anulaciones. Mantener recorrido fundamental directo y añadir recorrido ampliado por distractores, global y anual; conservar contexto jerárquico e IDs. Empezar con piloto de cinco preguntas, después lotes. Preparar bloques para wiki sin escribir producción hasta validar integración y fuentes. Sin Codex. Las auditorías previas de UID requieren cotejo independiente reproducible si no existe evidencia de ejecución.


### Nomenclatura y marcas de procedencia — ampliación acordada

Usar «Preguntas de examen» y «Preguntas de examen expandido» globales; por año «Preguntas 2026» y «Preguntas 2026 expandido», análogamente para 2024, 2023 y posteriores. Expandido = unión deduplicada de destinos directos y destinos de alternativas reales verificadas. Cada relación nodo-pregunta conserva UID, código histórico original sin modificar (pendiente si no confirmado), modelo y opción A/B/C/D, con atributo origen=directo|alternativa. Un nodo admite múltiples relaciones y ambos orígenes. Contabilizar por pregunta equivalente, no por modelo ni número de opciones; separar reservas, anulaciones y frecuencias directas/alternativas. No duplicar nodos ni confundir una alternativa falsa con conocimiento válido. Mostrar marca de alternativa junto al código histórico. Mantener el piloto de cinco preguntas y no modificar producción.


## TAI-KB-TRIBUNAL-SOURCES-01

Transversal a todas las tandas de distractores: mantener docs/tai-kb/tribunal-sources.json. Investigar coincidencias literales, traducciones, orden de alternativas, errores distintivos y versiones anteriores al examen; contrastar BOE, documentación oficial, manuales de autores, temarios OneDrive y repositorios externos accesibles. Distinguir fuente explicativa de fuente probable del tribunal y atribución documentada. Registrar UID, opción, fuente, sección, evidencia, confianza, fuentes competidoras, frecuencia deduplicada por año. Analizar patrones de construcción y secciones vecinas potencialmente preguntables sin mezclarlas con el recorrido expandido basado en alternativas reales. Retrospectiva 1–45 pendiente; aplicar desde tanda 06. Sin Codex ni cambios de producción.


### Ajuste de prioridad: fuentes del tribunal

Continuar las tandas de distractores sin ampliar su alcance ni ralentizarlas por la atribución de fuentes. Registrar oportunísticamente los indicios encontrados durante la verificación ordinaria. Aplazar la investigación exhaustiva y retrospectiva de procedencia y patrones hasta finalizar el procesamiento de las convocatorias disponibles. Esta instrucción prevalece sobre la investigación transversal exhaustiva anterior. Siguiente: DISTRACTORS-06, preguntas 46–55. Sin Codex ni cambios de producción.


### TAI-KB-QUESTION-GENERATOR — fase futura

Objetivo explícito: aprender y reproducir las técnicas de elaboración de preguntas del tribunal, incluidos enunciados, distractores, selección de fuentes, granularidad y dificultad. Tras completar las convocatorias y la investigación retrospectiva de fuentes, diseñar un generador de preguntas nuevas fundamentadas en fuentes verificadas, con respuesta y justificación, etiquetadas inequívocamente como sintéticas. Evaluar con exámenes históricos reservados, evitando contaminación y duplicación literal. Durante las tandas actuales registrar únicamente indicios oportunistas; no alterar prioridades ni iniciar implementación.


## TAI-KB-CONSOLIDATE-LITE-01 — consolidación estructural 2026
Se completaron las tandas 13 y 14 (20 preguntas, incluidas cinco reservas) y se auditaron los 14 manifiestos contra el banco original. [Informe y reproducción](tai-kb/consolidate-lite-01.md); [consolidado derivado](tai-kb/consolidated-2026.json). 135 preguntas, 270 UID, 131 parejas exactas y cuatro contextuales, 120 destinos directos y 333 expandidos, todos candidatos a integración. No hay respuestas definitivas ni destinos certificados; no se modificó producción. Siguiente: adaptar el formato histórico de 2024/2023 al script y avanzar con contrastes pendientes sin repetir análisis.


## TAI-KB-HISTORICAL-LITE-01 — 2024 y 2023
Auditoría estructural de 16 manifiestos históricos completada. [Informe](tai-kb/historical-lite-01.md), [2024](tai-kb/consolidated-2024.json), [2023](tai-kb/consolidated-2023.json) y [unión global](tai-kb/consolidated-historical.json). Con 2026: 405 preguntas, 675 ocurrencias, 356 ordinarias con destino, 45 reservas y cuatro anuladas de 2024 excluidas. 320 destinos directos globales; 526 candidatos de recorrido expandido parcial (solo alternativas de 2026). Las alternativas de 2024/2023 siguen pendientes; cero destinos certificados. Siguiente: 2019 libre e interna por separado, luego distractores históricos. Sin cambios de producción.

## TAI-KB-PI-INVENTORY-01 — prioridad promoción interna moderna
[Inventario y reutilización](tai-kb/pi-inventory-01.md). Banco y ZIP originales sin PI 2026/2024/2023; diez enlaces principales localizados, dos provisionales 2024 legibles en origen, copias parciales alternativas pendientes de cotejo. Cinco cuestionarios, 425 apariciones y 255 posiciones nominales tras deduplicar modelos (222 ordinarias, 33 reservas); seis coincidencias literales preliminares PI/libre 2026. Priorizar TAI-KB-PI-IMPORT-LITE-01 antes de 2019: PI 2026, 2023 y 2024 según disponibilidad; mantener turnos y modelos, reutilizar conocimientos y separar frecuencia textual de frecuencia por turno. Ninguna nueva pregunta importada ni certificada; sin producción.

## TAI-KB-PI-IMPORT-LITE-01 — incorporación de ensayo
[Informe](tai-kb/pi-import-lite-01.md), [14 PDF oficiales](tai-kb/pi/official-pi-pdfs.zip), [banco PI](tai-kb/pi/bank-pi.json), [auditoría](tai-kb/pi/audit-pi.json). 425 apariciones, 255 posiciones, 170 parejas A/B textuales y 85 modelo único; una reserva anulada 2026. 136 DIRECT candidatos reutilizados (71 teoría y 65 prácticos con contexto e imágenes contrastados), 118 puntuables sin DIRECT. 118 destinos PI directos y 210 expandidos candidatos; unión libre+PI no crece todavía, frecuencias separadas por turno. Script offline determinista, originales y producción intactos. Siguiente: TAI-KB-PI-REUSE-LITE-02 (26/35/57 preguntas), sin certificar destinos pendientes.

## TAI-KB-PI-REUSE-LITE-02 — cobertura directa PI de ensayo
[Informe](tai-kb/pi-reuse-lite-02.md), [relaciones](tai-kb/pi/relations-pi-reuse.tsv), [auditoría](tai-kb/pi/audit-pi-reuse.json): 118 DIRECT nuevos como relaciones candidatas (41 solo unidades existentes, 77 nuevos/mixtos), 354 distractores clasificados; 254/254 posiciones puntuables PI vinculadas, una reserva anulada. 166 unidades nuevas candidatas (76 DIRECT, 90 solo ALT), 219/418 destinos PI directo/expandido, 400/692 combinados globales. 45 banderas de revisión y cero nuevos destinos certificados. Siguiente: TAI-KB-HIST-ALT-LITE-03: revisar los huecos ALT de 98 PI previamente reutilizadas y Libre históricos compartidos sin repetir trabajo, antes de 2019. Originales y producción intactos.


## TAI-KB-GSI-CROSSMATCH-01 — investigación externa, primera comparación
[Informe](tai-kb/gsi-crossmatch-01.md), [inventario](tai-kb/gsi/downloads.json), [cruce](tai-kb/gsi/crossmatch.json), [revisión](tai-kb/gsi/reviewed.json). Seis procesos GSI 2023/2024/2026 libre y PI: 25 PDF oficiales, 630 posiciones (30 reservas, 17 anuladas), 840 ocurrencias TAI primera parte incl. 2019, 0 identidades completas y 131 parejas léxicas candidatas; 32 relaciones revisadas positivas vinculadas a 20 unidades TAI existentes, 4 descartadas explícitamente. RAID5, hipervisor tipo 1, derechos digitales, PUE y patrón de pruebas de software destacan en GSI anterior. Sin atribuciones individuales ni nuevos destinos certificados. Corpus GSI externo, frecuencias TAI intactas. Siguiente transversal: GSI-REVIEW-LITE-02; no desplaza HIST-ALT-LITE-03.
