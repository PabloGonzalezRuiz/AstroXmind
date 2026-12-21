# Equivalencia del escritor portátil XMind

## Conversión actual

[Conversión compartida](../src/lib/xmind-pmd.mjs) para crear el archivo desde PMD y proyectar o restaurar una tabla vinculada al original. El editor usa [las mismas filas](../src/lib/pmd-rows.mjs). El laboratorio moderno reutiliza las celdas del archivo. Los puntos de entrada históricos delegan en estas funciones. El generador del artículo 56 conserva su empaquetado y extensión de contador por compatibilidad. Resultado idéntico antes y después, SHA-256 `6501c7064a40282796bce931e9984d8a0f66a036cf865596b5e7712566960252`.

Medianas locales en ms de cinco lotes tras calentamiento frente a b86ef46. Primer positivo de scope-cases.json y artículo 56 sin editar. Los tiempos dependen del entorno.

| Operación por lote | Análisis PMD por operación | Antes | Después |
|---|---|---:|---:|
| 100 vinculaciones con identidad previa | 2 → 1 | 167 | 80 |
| 20 exportaciones modernas | 2 → 1 | 62 | 51 |
| 10 restauraciones sin edición | 3 → 1 | 457 | 394 |

Con edición se analiza cada versión una vez. Siempre se comprueban identidad, jerarquía y propiedades permitidas.

## Candidata externa

Comparación desde 3f2ebff con el núcleo verificado 0a9b5ec5 y la candidata 1214f7a. [Prueba reproducible](../experiments/phase1/calibration/writer-equivalence.test.mjs).

| Caso | Candidata original | Copia temporal con corrección de ordinales |
|---|---|---|
| Raíz e hijo | Equivalente | Equivalente |
| Contadores originales y editoriales, descriptores y estilos | Equivalente | Equivalente |
| Ordinales originales | Rechazo NATIVE_CREATE_NUMBER reproducido | Equivalente |

La comparación suministra al escritor los tópicos proyectados por el exportador aceptado. Verifica contenido, jerarquía, identidad, estilos, metadatos, manifiesto y hashes de recursos. Normaliza únicamente los IDs propios del grupo y marcadores personalizados. El puente proyecta y restaura cada ZIP por separado byte a byte. Emplea estilos sintéticos. La derivación independiente de PMD y la apariencia del cliente nativo requieren sus propias pruebas. La candidata original todavía tiene un bloqueo de ordinales para sustituir al exportador.

## Evidencias y rendimiento

H-ModernV2 conserva 17/17 identidades y sigue sin atribución inequívoca a Android. La pérdida de alineación superior se reproduce en la misma devolución. [Evidencia 01I](../experiments/phase1/reserve/work-01i.md).

La [reserva 01B](../experiments/phase1/reserve/work-01b.md) permanece cerrada con 475/480 estados legibles según la revisión de originales. Los estados pendientes requieren evidencia adicional.

Las dos ejecuciones completas comparables de CLEAN duraron 117 y 159 s. El tramo de Chromium pasó aproximadamente de 19 a 42 s y la compilación de 22,00 a 23,38 s. El run intermedio 49592124864 fue cancelado y queda excluido. Con esta muestra no se acredita causalidad ni se justifica alterar cachés o retirar controles. La nueva prueba reutiliza los bundles ya preparados en CI.


**BRANCH-EXPORT-01 — contrato visual posterior.** La referencia de rendimiento y el SHA de artículo 56 de arriba son históricos. El escritor oficial ahora aplica estilos de Alto contraste ausentes y declara temas de nodos nuevos y versión moderna DL. La candidata fijada sólo recibe estilos de mapa y celdas, no admite los nuevos valores temáticos ni las declaraciones de versión; la regresión comprueba esas diferencias declaradas y exige igualdad exacta del resto (incluidos estilo de cada celda, jerarquía, identidad, marcador, metadatos restantes, manifiesto y recursos). No se promueve la candidata ni se cambia el pin. La prueba independiente de creación calcula los estilos con la misma función canónica antes de llamar a la candidata. Las pruebas semánticas y los casos congelados permanecen intactos.
