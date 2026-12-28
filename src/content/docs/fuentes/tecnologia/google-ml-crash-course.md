---
navigation:
  id: Fuentes.Google.MLCrashCourse
  parent: Fuentes
  order: 45170
title: "Google — fundamentos de aprendizaje automático"
slug: fuentes/tecnologia/google-ml-crash-course
---

[Fuente de referencia](https://developers.google.com/machine-learning/crash-course). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-p-ml-paradigms">IA, aprendizaje automático y profundo</h2>

| Paradigma | Señal de aprendizaje | Ejemplo |
| --- | --- | --- |
| Supervisado | Objetivo conocido o etiquetas | Clasificación de solicitudes |
| No supervisado | Estructura sin etiquetas objetivo | Agrupar expedientes por similitud |
| Por refuerzo | Recompensa acumulada en entorno | Agente que selecciona acciones |
| IA / ML / deep learning | IA es el marco; ML aprende de datos | Deep learning usa redes multicapa |
| Generativo | Producción de contenido | No es necesariamente excluyente de los métodos anteriores |

[Referencia 1](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml) | [Referencia 2](https://developers.google.com/machine-learning/crash-course) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-ml-tasks">Tareas de aprendizaje automático</h2>

| Tarea | Salida | Ejemplo |
| --- | --- | --- |
| Clasificación | Clase discreta | Detectar spam |
| Regresión | Magnitud numérica | Estimar plazo |
| Agrupamiento | Grupos por similitud sin etiquetas objetivo | Agrupar incidencias |
| Reducción de dimensionalidad | Menos variables | Representación simplificada |
| Detección de anomalías | Casos atípicos | Identificar valores inusuales |

[Referencia 1](https://developers.google.com/machine-learning/crash-course) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-ml-splits">Entrenamiento, validación y prueba</h2>

- Entrenamiento
  - Ajusta parámetros
- Validación
  - Selecciona modelo e hiperparámetros
- Prueba
  - Estima rendimiento final sobre datos no usados
- Control de fugas
  - No contaminar el test; controlar duplicados y preprocesado
  - Validación cruzada cuando proceda

[Referencia 1](https://developers.google.com/machine-learning/crash-course) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-ml-generalization">Generalización y sobreajuste</h2>

- Sobreajuste
  - excelente entrenamiento y mal rendimiento fuera de muestra
- infraajuste
  - modelo insuficiente incluso sobre entrenamiento.
- Regularización, datos adecuados, parada temprana y validación ayudan a generalizar
- relación entre sesgo y varianza.

[Referencia 1](https://developers.google.com/machine-learning/crash-course) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-ml-metrics">Métricas de aprendizaje</h2>

| Métrica | Fórmula / definición | Qué mide |
| --- | --- | --- |
| Exactitud | (VP+VN)/total | Aciertos globales |
| Precisión | VP/(VP+FP) | Positivos predichos que son reales |
| Recall | VP/(VP+FN) | Positivos reales detectados |
| F1 | 2 × precisión × recall / (precisión + recall) | Media armónica |
| MAE / MSE / RMSE | Errores absolutos / cuadrados / raíz de MSE | Regresión |
| Ejemplo | VP=8, FP=2, FN=4, VN=86 | Exactitud 94%; precisión 80%; recall 66,7% |
| Aviso | Clases desequilibradas | Exactitud alta puede ocultar mala detección |

[Referencia 1](https://developers.google.com/machine-learning/crash-course) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-ml-training">Entrenamiento, inferencia y redes neuronales</h2>

- Entrenar ajusta pesos para minimizar función de pérdida
- inferencia aplica modelo entrenado a entradas nuevas.
- Red neuronal
  - capas, neuronas, pesos, activaciones
- descenso de gradiente y retropropagación. Hiperparámetros se configuran antes/durante el entrenamiento.

[Referencia 1](https://developers.google.com/machine-learning/crash-course) · Novedad de programa; sin frecuencia histórica atribuida.
