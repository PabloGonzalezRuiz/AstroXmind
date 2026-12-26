# Lote 02 — Bases de datos / SQL
Borrador no publicado. Claves provisionales independientes de ubicación. Convocatoria 2025, ordinario 23-05-2026; modelos según inventario.

## kb-sql-unique — Restricciones de unicidad
UNIQUE impide repetir valores de una columna o combinación de columnas. PRIMARY KEY además exige no nulos y solo existe una por tabla; puede haber varias UNIQUE. FOREIGN KEY asegura integridad referencial, CHECK valida una condición, NOT NULL exige valor. En Oracle una UNIQUE de una columna permite varios NULL; en claves compuestas hay matices para valores parcialmente nulos. Ejemplo: ALTER TABLE ALUMNO ADD CONSTRAINT uq_email UNIQUE (email); para una combinación: UNIQUE(id_alumno,id_programa). No confundir unicidad de la combinación con unicidad individual. Fuente técnica de consulta: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html

## kb-sql-join — Combinación de tablas
INNER JOIN devuelve pares que cumplen ON; LEFT JOIN conserva todas las filas izquierdas, RIGHT las derechas, FULL ambas; CROSS JOIN genera producto cartesiano. Ejemplo del supuesto: SELECT * FROM ALUMNO INNER JOIN MATRICULA ON ALUMNO.id_alumno = MATRICULA.id_alumno; es la alternativa técnicamente correcta entre las recuperadas, aunque devuelve columnas de ambas tablas y puede repetir alumnos. Para solo datos de alumnos sin multiplicación: SELECT a.* FROM ALUMNO a WHERE EXISTS (SELECT 1 FROM MATRICULA m WHERE m.id_alumno=a.id_alumno); IN requiere subconsulta o lista, no nombre de tabla aislado. Una tabla no incluida en FROM no puede referenciarse directamente en WHERE. Fuente: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html

## kb-sql-group — Agregación
GROUP BY agrupa filas por valores; COUNT(*) cuenta filas, COUNT(columna) excluye NULL, COUNT(DISTINCT columna) cuenta valores distintos no nulos. SUM suma valores numéricos, no admite SUM(*). WHERE filtra filas antes de agrupar, HAVING filtra grupos. Ejemplo: SELECT id_programa, COUNT(*) FROM MATRICULA GROUP BY id_programa; para programas con más de cinco matrículas añadir HAVING COUNT(*) > 5. En Oracle las expresiones seleccionadas no agregadas deben estar agrupadas (salvo expresiones constantes y otras permitidas). Para incluir programas sin matrícula usar LEFT JOIN desde PROGRAMA y COUNT(m.id_matricula), no COUNT(*). Fuente: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html

## Cobertura candidata
| Supuesto I A | B | Unidad | Resultado técnico | Evidencia |
|---|---|---|---|---|
|1|3|kb-sql-unique|UNIQUE|A provisional b en banco; enunciado completo y B pendientes|
|2|2|kb-sql-join|INNER JOIN, opción b en ambos textos|A provisional b; B sin plantilla en banco|
|3|1|kb-sql-group|COUNT(*) GROUP BY id_programa, opción c en ambos textos|A provisional c; B sin plantilla en banco|

Banco recuperado bank.json: Libre-2026-2026Libre1Mod1/Mod2, supuesto i, reserva 0, números anteriores. JOIN y GROUP BY cotejados con enunciados y alternativas extraídos de ambos modelos; no PDF original. UNIQUE relación según inventario y respuesta provisional A, no certificada. Réplicas definitivas A/B inaccesibles en esta sesión; no declarar respuesta oficial definitiva ni ausencia de anulaciones. Asociación candidata III.3 separada de agrupación genérica. Fuentes Oracle indicadas para revisión, no abiertas en esta sesión. Recorridos candidatos global y 2026: tres claves adicionales. 

Siguiente lote: Java y Spring Boot, supuesto I A4–7/B5,4,6,7: controlador REST, excepciones, comparación Java, Maven/Spring Boot. Recuperar enunciados y opciones; mantener pendientes las definitivas y cotejo UNIQUE.

## METADATA-01 — Origen e importancia por unidad
Convocatoria 2025, examen ordinario 23-05-2026, turno libre, no reserva. IDs de ocurrencia reconstruidos según formato del banco e inventario; cotejo individual pendiente donde no se recuperó registro completo. Código editorial pendiente de confirmar bloque, semántica del año y sintaxis práctica. No confundir ID de ocurrencia con UID hash. Estado de respuesta según tabla anterior.

| Unidad | Origen | ID modelo 1 | ID modelo 2 | Código editorial | Relación |
|---|---|---|---|---|---|
| kb-sql-unique | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:1` | `Libre-2026-2026Libre1Mod2:supuesto i:0:3` | pendiente | candidata |
| kb-sql-join | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:2` | `Libre-2026-2026Libre1Mod2:supuesto i:0:2` | pendiente | candidata |
| kb-sql-group | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:3` | `Libre-2026-2026Libre1Mod2:supuesto i:0:1` | pendiente | candidata |

| Unidad | Preguntas distintas directas candidatas | Dependencias candidatas | Ocurrencias asociadas | Años efectivos | Preguntas definitivas certificadas |
|---|---:|---:|---:|---:|---:|
| kb-sql-unique | 1 | 0 | 2 | 1 | 0 |
| kb-sql-join | 1 | 0 | 2 | 1 | 0 |
| kb-sql-group | 1 | 0 | 2 | 1 | 0 |

Importancia histórica provisional = frecuencia directa deduplicada; dependencia separada. No sumar modelos como preguntas distintas. No publicar como frecuencia certificada.

## CERT-04A — Cotejo de identidad (prevalece sobre pendientes anteriores)
T=teoría, I/II=supuesto; A/B números ordinarios. IDs de tablas anteriores confirmados. UID originales y respuesta A provisional; B sin respuesta en banco.

| Pareja | UID A | UID B | A provisional |
|---|---|---|---|
| I1/3 | q-18cfb8315f49d8e1dbe0d922d32f8ad1821971ff84249b3297a89e9d1995ae99 | q-b746711c51e9558c404cca45d9e1a569fe27d1fefd55ec1e5e253ea129af80f8 | b |
| I2/2 | q-15ee0dd079547e342e151ffd37ef5b4151e4ac5696bc05fecf81fb3d0c6ea30e | q-0fcedb1ce67aaf034b7123c643b1af26d0aee145dd8b27910e1488256261b8d7 | b |
| I3/1 | q-a31e893ad87003a495252a7b0a74715ecf18bc31ae2f08647e078a59bf25fde0 | q-3587adc9bf1cc883306d59fd202bf424c51db05d92aa29524b2fbd6749e7d8ce | c |
Todas las parejas coinciden por duplicate_group.
