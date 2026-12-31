# TAI-KB-GSI-CROSSMATCH-01 — ensayo documental (2026-12-27)

Estado: completada la primera comparación estructural y revisión selectiva; no exhaustividad semántica, certificación de fuentes ni incorporación a producción. Base de trabajo 760e6df232e98f9ff90a9ae631ce25e6ff7054a0. Los seis procesos ordinarios de GSI (A2) se inventarían independientemente del banco TAI. Ver [cruce nominal de tribunales](tribunal-crosswalk-01.md).

## Fuentes y cronología

- 2023: [libre](https://sede.inap.gob.es/gsil-oep-2020-2021-2022), [PI](https://sede.inap.gob.es/gsipi-oep-2020-2021-2022), convocatoria [BOE-A-2023-2175](https://www.boe.es/buscar/doc.php?id=BOE-A-2023-2175), fecha [BOE-A-2023-11959](https://www.boe.es/buscar/doc.php?id=BOE-A-2023-11959): GSI 16/09/2023, TAI 17/09/2023.
- 2024: [libre](https://sede.inap.gob.es/es/gsil-2024), [PI](https://sede.inap.gob.es/es/gsipi-2024), convocatoria [BOE-A-2024-14098](https://www.boe.es/buscar/doc.php?id=BOE-A-2024-14098), fecha [BOE-A-2024-21333](https://www.boe.es/buscar/doc.php?id=BOE-A-2024-21333): ambos el 14/12/2024.
- 2026: [libre](https://sede.inap.gob.es/es/procedimientos-y-servicios/seleccion/procesos-selectivos-de-cuerpos-y-escalas-generales/cuerpo-de-gestion-de-sistemas-e-informatica-de-la-administracion-del-estado-ingreso-libre-convocatoria-2025), [PI](https://sede.inap.gob.es/es/procedimientos-y-servicios/seleccion/procesos-selectivos-de-cuerpos-y-escalas-generales/cuerpo-de-gestion-de-sistemas-e-informatica-de-la-administracion-del-estado-promocion-interna-convocatoria-2025), convocatoria [BOE-A-2025-26262](https://www.boe.es/buscar/doc.php?id=BOE-A-2025-26262), fecha [BOE-A-2026-6249](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-6249): ambos el 23/05/2026. No confundir con nueva convocatoria OEP 2026 aún sin examen en este alcance.

Inventario reproducible: [enlaces y SHA-256 de 25 PDFs](gsi/downloads.json). Seis test, seis provisionales, seis definitivas, seis enunciados prácticos ordinarios y un práctico extraordinario PI 2024. Todos descargados desde los enlaces oficiales, con cabecera PDF y lectura Poppler comprobadas. Los prácticos son ejercicios de desarrollo (dos supuestos por PDF), no test con plantilla; conservados, sin segmentación ni cotejo semántico aquí. Sin afirmación de solución oficial individual no publicada.

Archivos originales, separados por año:
- [2023](gsi/official-gsi-2023.zip), SHA-256 71d264a34f633ec40f514596b4c18b07e62bf67fe7c7642acdddbfb74df63c0b.
- [2024](gsi/official-gsi-2024.zip), SHA-256 c902592622a56b6d3ea9497c17d1b0694a3b52764dfe254de1d711f8be381c58.
- [2026](gsi/official-gsi-2026.zip), SHA-256 6bb850c19b61dd48f0757fa0acf6a561548513d1c474a45e4693819759a55a2c.

## Comparación de programas

Se leyeron los tres BOE completos (PDF, no solo extracto). Contaje de temas numerados por bloque I/II/III/IV: los tres años tienen los siguientes totales, sin asumir que todos los textos de los temas sean iguales entre años.

| Programa | I (Administración) | II (Tecnología básica) | III (Desarrollo) | IV (Sistemas y comunicaciones) | Total |
|---|---:|---:|---:|---:|---:|
| TAI libre | 9 | 5 | 9 | 10 | 33 |
| TAI PI | 5 | 3 | 8 | 9 | 25 |
| GSI libre | 10 | 16 | 15 | 16 | 57 |
| GSI PI | 6 | 5 | 15 | 16 | 42 |

Mapa temático manual a nivel de bloque (no porcentaje de equivalencia de temas):
- I: Constitución, organización básica, transparencia, igualdad, servicios de confianza, protección de datos y administración electrónica; comprobar el ámbito concreto de cada artículo y diferencias entre turnos.
- II: equipos, SO, estructuras de datos, lenguajes y SGBD. GSI añade mayor profundidad en arquitectura, inteligencia de negocio, auditoría, proyectos, licencias, CRM y gestión documental. No todos sus temas tienen un destino TAI.
- III: modelos de datos, SQL, programación, Java/Jakarta, .NET, web, accesibilidad y pruebas. GSI desarrolla ciclo de vida, planificación, requisitos, métricas de calidad, minería de datos.
- IV: almacenamiento, virtualización, redes, OSI/TCP-IP, administración y seguridad. GSI profundiza en CPD, configuración, WAN, sistemas convergentes y comunicaciones móviles. Priorizar el núcleo común: RAID, hipervisores, PUE como candidato ya existente, redes y protocolos.

PDF BOE SHA-256: 2023 45b2203ccd0f9b3a77224e1ae694d1e7362c16c59a8a6570dffc02099d3a9463; 2024 69d484935addb549c036e341d1f8292be3d74c8dad6e6e0411a07b441cbca720; 2026 c3063f0665554d67fcb9f45a8a4f59dba9bb883e197ad3c3269539927c35bb47.

## Extracción y cruce determinista

[Banco de ensayo GSI](gsi/bank-gsi.json), [cruce automático](gsi/crossmatch.json), [revisión selectiva](gsi/reviewed.json). IDs externos GSI, UID de mismo contrato pero namespace GSI; preguntas originales, opciones literales (saltos y sangrías de PDF normalizados para comparación), página y respuesta provisional/definitiva. Nunca reemplaza los PDF como fuente visual.

| Año | Libre ordinarias/reservas | PI ordinarias/reservas | Anuladas L/PI |
|---|---:|---:|---:|
| 2023 | 100/5 | 100/5 | 4/3 |
| 2024 | 100/5 | 100/5 | 4/1 |
| 2026 | 100/5 | 100/5 | 3/2 |

630 posiciones, 600 ordinarias, 30 reservas, 17 anuladas y una modificación adicional de letra en 2024-L Q12. No se infiere activación de reservas. Entre GSI libre y PI: 75 grupos idénticos según texto normalizado + alternativas sin importar orden (31/24/20 por año), 71 con respuesta definitiva común y 4 con al menos una anulación. Frecuencia por turno distinta de frecuencia por contenido.

TAI: 840 apariciones de primera parte (700 modernas y 140 de 2019 como referencia adicional), 564 grupos textuales por año/turno/reserva; pequeñas diferencias de modelos se conservan. Se excluyeron los supuestos TAI del cotejo automático para evitar falsos positivos contextuales. Banco original de Library con SHA-256 70a31944aff0426996fe1f05f3373551af91d4333a0305138528193943462a23, igual a histórico; 6 blobs de PI/consolidados contrastados con HEAD. No se altera ni se publica el banco TAI completo. Los vínculos DIRECT existentes se reutilizan solo como candidatos.

Resultado:
- 0 identidades completas entre GSI y TAI (enunciado y cuatro alternativas, normalización estricta de espacios y orden de opciones). No equivale a ausencia de reformulación.
- 2 enunciados genéricos iguales con alternativas distintas, descartados como identidad semántica.
- 131 parejas lexicales candidatas, índice de palabras TF-IDF y similitud coseno >=0,35, máximo 5 por GSI; 36 GSI anterior por fecha (incluye 14 de un día antes), 72 TAI anterior, 23 mismo día. No son 131 relaciones validadas ni cobertura semántica exhaustiva.
- Revisión dirigida de 36 parejas: 11 mismo hecho, 15 relacionado, 6 mismo patrón de pregunta, 4 descartadas explícitamente. Las 32 positivas vinculan 20 unidades DIRECT TAI ya existentes como candidatos, sin certificarlas ni crear destinos. Algunas se detectaron con búsqueda adicional de términos técnicos (RAID, PUE, WCAG, SNMP, Kubernetes) fuera del umbral léxico. El resto de candidatos automáticos siguen en cola de revisión.
- No sumar duplicados libre/PI o A/B como evidencia independiente. No trasladar respuestas anuladas a conocimiento válido. Conservar respuesta TAI provisional/missing cuando lo indique el banco, aunque GSI tenga plantilla definitiva.

## Evidencias de interés

| GSI anterior | TAI posterior | Unidad | Relación |
|---|---|---|---|
| 2024-L Q80 / PI Q70 | 2026-L A Q27 | kb-raid-levels | RAID 5 tolera un disco fallido; mismo hecho |
| 2024-L Q82 | 2026-L A Q62 | kb-hypervisor-types | Hipervisor tipo 1 directamente sobre hardware |
| 2023-L reserva Q3 | 2026-L A Q16 | kb-lo3-2018-art79 | Derechos y libertades aplicables en Internet; formulación distinta |
| 2024-PI Q34 | 2026-L A Q56 / PI A Q28 | kb-testing-tools | Mismo patrón de identificar producto que no es herramienta de pruebas; cambia respuesta, Cucumber común |
| 2023-L Q80 / PI reserva Q2 | 2024-PI A Q42 | kb-cpd-pue | Valor eficiente vs definición del indicador |
| 2023-PI Q1 | 2024-L A Q13 / PI A Q5 | kb-dnie-certificados-vigencia | Límite 5 años, ámbitos normativos distintos |

Otros cruces: GSI 2023-PI Q1 y TAI 2023-L Q12 / PI Q2 (certificados cualificados, 5 años); GSI 2023-L Q45 y TAI 2023-L Q33 (ACID); ambos solo un día de diferencia y no acreditan anticipación practicable ni publicación antes de TAI. En sentido inverso TAI ACID 2023 → GSI PI 2026; WCAG TAI 2023 → GSI libre 2024. Mismo día 2026: CLR y Neo4j (dos hechos relacionados). Ninguna atribución a miembro concreto ni inferencia de causalidad o predicción. Se detectó una posible imprecisión sobre hosts frente a direcciones IPv4 en GSI 2023 PI Q80; conservar como plantilla histórica, no certificar.

## Verificación y reproducción

Desde la raíz del repo, extraer los tres ZIP oficiales en una carpeta común; usar el banco TAI original de Library (no publicado) y los ficheros PI de la rama. El motor reutiliza texto Poppler, hash y UID de los scripts existentes, sin librerías nuevas ni IA externa.

```sh
python3 scripts/tai-kb-gsi-crossmatch.py \
  --pdfs /ruta/pdfs --downloads docs/tai-kb/gsi/downloads.json \
  --bank /ruta/banco.json --pi-bank docs/tai-kb/pi/bank-pi.json \
  --kb docs/tai-kb --pi-audit docs/tai-kb/pi/audit-pi.json \
  --pi-reuse docs/tai-kb/pi/audit-pi-reuse.json --out /ruta/resultados
```

Auditoría: hash PDF por fuente, 105 posiciones y cuatro alternativas por examen, 630 UID únicos, plantilla provisional y definitiva completas. Segunda ejecución con los mismos inputs/rutas: banco, cruce y grupos TAI byte a byte idénticos. No se ejecutan pruebas de producción/CI manuales. Las parejas revisadas son una selección humana-asistida en ChatGPT, no un clasificador validado; archivo separado.

## Siguiente paso

TAI-KB-GSI-REVIEW-LITE-02: revisar candidatos restantes y ejecutar búsqueda dirigida por unidad/tema (no solo palabras) para hallar más parejas en años anteriores. Usar control de coincidencias comunes de otras oposiciones, separar mismo hecho, patrón, falsa similitud, fecha de publicación, norma vigente y transferencia real. Mantener apartado GSI externo, no aumentar frecuencias TAI. Priorizar equipo/redes/seguridad y pruebas herramientas; después A1 TIC, manteniendo TAI-KB-HIST-ALT-LITE-03 como línea principal de contenidos de enero. No generar nuevas preguntas todavía.
