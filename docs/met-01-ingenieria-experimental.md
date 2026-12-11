# MET-01 — Ingeniería experimental verificable

Estado: contrato metodológico permanente, propuesto para integración el 2026-12-11 por petición de Pablo. No acredita por sí mismo ninguna capacidad técnica.

## 1. Objetivo y alcance

Construir sistemas correctos, generalizables, verificables, reproducibles y mantenibles. Medir antes de optimizar; optimizar antes de escalar. Aplica al desarrollo de AstroXmind y, con especial rigor, a PMD-AI y futuros agentes. No sustituye contratos funcionales, políticas de privacidad, autorizaciones, prioridades operativas, CHAIN-01 ni DEV-COST. OBS permanece diagnóstico no bloqueante conforme a CI-LITE/TEST-LITE; los controles críticos vigentes siguen siendo obligatorios.

## 2. Jerarquía documental

1. MET-01: metodología transversal.
2. AGENTS.md, prompt maestro y contratos de arquitectura/consumidores: comportamiento y procedimiento del proyecto.
3. Reglamentos, catálogos y prompts de generación: instrucciones operativas del dominio.

El [protocolo SEM-BLIND-01](semantic-blind-regression.md) concreta la generación ciega. No copiar respuestas históricas, ni introducir reglas para reproducir un artículo concreto. Artículo 159 es calibración, no prueba de generalización. La metodología no modifica las reglas PMD, el pin del núcleo ni las aprobaciones existentes.

## 3. Principios obligatorios

- Contract-first: distinguir comportamiento deseado, implementado y demostrado; revisar código, contratos, consumidores y estándares existentes antes de crear mecanismos.
- Separar generación, validación determinista y juicio semántico independiente. No autoaprobar una generación.
- Congelar fuente, conocimiento y configuración cuando se comparan experimentos; versionar cambios y conservar originales.
- Diseñar pruebas positivas, negativas, adversariales y alternativas válidas. Buscar falsos positivos y negativos, no solo el camino feliz.
- Separar calibración, desarrollo y holdout reservado. Si un holdout influye en el diseño, deja de ser reservado y se sustituye por casos nuevos.
- Diagnosticar antes de corregir: regla incumplida, ambigua, ausente o contradictoria; defecto de validador o consumidor; limitación del modelo; configuración, contaminación o interpretación errónea del objetivo.
- Reutilizar estándares y herramientas existentes cuando resulten adecuados. No añadir capas sin necesidad demostrada.
- Proteger identidades, datos privados, credenciales y contenido aprobado. No ampliar permisos ni publicar automáticamente.
- Las pruebas locales, CI, despliegue, aceptación física y generalización son evidencias distintas; no extrapolar.

## 4. Secuencia de trabajo

1. Consultar HEAD, trabajo concurrente, contratos y cola vigente.
2. Definir objetivo, restricciones, criterios de aceptación y línea base reproducible.
3. Separar responsabilidades: fuente, contrato, conocimiento, adaptadores, generación, validador, evaluación independiente, corpus de calibración/control, consumidor, evidencias y orquestación, según necesidad.
4. Congelar entradas y construir verificadores deterministas. Crear pruebas de casos correctos, incorrectos y adversariales.
5. Contrastar el validador con el consumidor real; comprobar equivalencia y documentar discrepancias.
6. Ejecutar generaciones individuales aisladas sin respuestas esperadas; preservar la respuesta original antes de consultar referencias.
7. Evaluar dimensiones independientes: sintaxis, literalidad, estructura, lectura, funcionalidad, utilidad semántica y pedagógica, representación, robustez y generalización.
8. Clasificar defectos y formular hipótesis generales falsables. Corregir la capa responsable, no compensar indiscriminadamente una capa con otra.
9. Ejecutar regresiones comparables; mantener o revertir la revisión según evidencia. Registrar excepciones y variables modificadas.
10. Evaluar sobre casos inéditos, con revisión independiente. Escalar o integrar solo capacidades demostradas y autorizadas.

Se permite explorar y prototipar antes de formalizar un contrato para reducir incertidumbre, pero no presentar un prototipo como capacidad consolidada. Justificar cambios de orden y limitar coste conforme a DEV-COST.

## 5. Evaluación semántica y PMD-AI

Las puertas deterministas comprueban sintaxis, integridad, literalidad, numeración, lectura y estructura según contrato. V06 evalúa utilidad semántica/pedagógica separadamente: verticalidad, dependencias gramaticales, enumeraciones reales, descriptores, puntuación, saltos naturales y aprovechamiento visual. Usar criterios observables, contraejemplos y alternativas igualmente válidas; registrar evidencia por criterio y desacuerdos. No inventar puntuaciones agregadas ni exigir coincidencia textual con una elaboración histórica. Un PMD válido no equivale a una buena elaboración.

Mantener el bundle normativo congelado hasta que la evidencia justifique cambiarlo. Verificar bytes y SHA-256. El generador recibe únicamente conocimiento autorizado y fuente objetivo; la evaluación y referencias permanecen separadas. Aislamiento de entradas no implica sandbox del sistema operativo ni ausencia de conocimientos previos del modelo. Contrastar TreeTable, Eco y reversibilidad con el motor real y versiones concretas. No habilitar lotes ni publicar propuestas sin evidencia y autorización correspondientes.

## 6. Registro mínimo de experimentos

Registrar identificador, fecha, versión/commit, hash de fuente y conocimiento, modelo/proveedor solicitado y efectivo, parámetros, solicitud saneada, respuesta original, resultados deterministas, evaluación independiente, defectos, hipótesis, cambios, regresiones, limitaciones y decisión. En errores conservar evidencia de transporte/parseo sin secretos. Identificar simulaciones como tales. Registrar los casos usados para diseñar reglas y los reservados, sin exponer respuestas de control al generador.

## 7. Puertas de aceptación y entrega

- Contrato y alcance identificados.
- Evidencia reproducible de controles críticos aplicables y regresiones relevantes; evitar repetir controles verdes del mismo SHA sin motivo.
- Compatibilidad con consumidor real demostrada cuando corresponda.
- Artefacto definitivo comprobado desde extracción limpia si se distribuye ZIP; inventario SHA-256 completo, excluyendo el propio inventario de su lista.
- CI, revisión, publicación y aceptación física registrados separadamente cuando procedan.
- Limitaciones, incertidumbres y capacidades no probadas explícitas.

Si falta una puerta necesaria, estado pendiente o bloqueado, nunca aceptado. La revisión documental no requiere fingir pruebas funcionales ni activar nuevas puertas de CI automáticamente.

## 8. Continuidad CHAIN-01

En cada iteración consultar estado real, ejecutar el siguiente trabajo autorizado, verificar, registrar resultados y limitaciones, actualizar documentación y preparar la continuación. Agrupar cambios relacionados, coordinar por HEAD y conservar trabajo concurrente. Evitar confirmaciones rutinarias y acciones no autorizadas. Separar prioridad operativa de metodología; no abrir tareas ajenas al alcance.

## 9. Origen y criterio de éxito

La transición surge de la revisión de PMD-AI: la modificación intuitiva de prompts a partir de Art159 no distinguía causas, regresiones ni generalización. La revisión de Gemini impulsó la separación del conocimiento y las pruebas; la continuación establece validación adversarial, evaluación independiente y comparación diferencial. Las generaciones reales y calidad pedagógica siguen requiriendo evidencia propia; no se certifican por esta decisión documental.

Éxito: aplicar reglas generales a entradas inéditas, detectar incumplimientos y evolucionar sin perder capacidades verificadas. Construir primero la capacidad de medir, después mejorar y finalmente escalar.
