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
| TAI-KB-01 | Reglas mínimas de granularidad, identidad, reorganización y referencias; comprobar compatibilidad existente | Pendiente |
| TAI-KB-02 | Comparativa ligera de programas oficiales históricos, cambios de ubicación y agrupaciones recurrentes, con enlaces oficiales | Pendiente |
| TAI-KB-03 | Procesar último examen oficial y construir incrementalmente fuentes y relaciones | Pendiente |
| TAI-KB-04 | Procesar exámenes anteriores, reutilizar y ampliar unidades | Pendiente |
| TAI-KB-05 | Auditoría de cobertura pregunta→contenido, respuestas oficiales, duplicados e integridad | Pendiente |
| TAI-KB-06 | Asociar a árboles de convocatoria y generar recorridos global y anuales por ID | Pendiente |
| TAI-KB-07 | Completar progresivamente apartados oficiales no cubiertos por preguntas | Pendiente |

Preparar relaciones de convocatoria y recorridos desde la primera pregunta aunque su materialización se consolide en 06. Registrar avance por examen y lote, evidencias, unidades creadas/reutilizadas/ampliadas, preguntas pendientes y siguiente acción. Recuperar y verificar el análisis previo de IPv4 y el inventario histórico antes de repetirlo; cifras previas no certificadas aquí.

## Reanudación
Leer este documento y la continuidad general. Empezar por TAI-KB-01 y 02 de forma minimalista, después 03. No modificar código ni contenidos reales durante la planificación; reservar integración técnica para cuando se compruebe el contrato existente. No dar por ejecutada una fase sin evidencia.
