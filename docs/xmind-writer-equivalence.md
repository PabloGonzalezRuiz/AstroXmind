# Equivalencia del escritor portátil XMind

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
