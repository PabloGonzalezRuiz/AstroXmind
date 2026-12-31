---
navigation:
  id: Fuentes.Google.LLM
  parent: Fuentes
  order: 45180
title: "Google — modelos de lenguaje y embeddings"
slug: fuentes/tecnologia/google-llm
---

[Fuente de referencia](https://developers.google.com/machine-learning/crash-course/llm/transformers). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-p-genai">IA generativa</h2>

- Modelos generan contenido (texto, imagen, audio, código) a partir de patrones aprendidos
- distinguir de clasificación discriminativa.
- Ejemplos de familias
  - modelos autoregresivos, difusión, GAN
- probabilísticos, no garantizan verdad.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-transformer">Transformers y atención</h2>

- Arquitectura basada en mecanismos de atención
- self-attention relaciona tokens del contexto
- embeddings y codificación de posición.
- Encoder, decoder y encoder-decoder según modelo
- paralelismo de entrenamiento frente a generaciones autoregresivas.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-llm">Grandes modelos de lenguaje (LLM)</h2>

- Modelos grandes entrenados con texto y otros datos
- predicen/generan secuencias de tokens. Preentrenamiento, posible ajuste e inferencia.
- Contexto y conocimiento no equivalen a base de datos fiable
- límites de actualidad, sesgo y alucinación.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-tokens">Tokenización y ventana de contexto</h2>

- Token es unidad de texto procesada (palabra, subpalabra, carácter)
- tokenizador convierte texto a IDs.
- Ventana de contexto limita tokens de entrada/salida
- no equivale a memoria permanente
- costes/rendimiento según longitud.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-embeddings">Embeddings</h2>

- Representaciones vectoriales densas que capturan características/relaciones semánticas
- similitud coseno/distancia para comparación.
- Usos
  - recuperación semántica, agrupamiento y recomendación
- no son texto cifrado ni base de conocimiento literal.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/embeddings/obtaining-embeddings) | [Referencia 2](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-rag">RAG: generación aumentada por recuperación</h2>

- 1. Recuperar
  - Seleccionar documentos relevantes del corpus/indexación
  - Respetar permisos y calidad de recuperación
- 2. Aumentar contexto
  - Introducir fragmentos recuperados en contexto
  - Sin cambiar parámetros del modelo
- 3. Generar
  - Producir respuesta con el contexto recuperado
- 4. Verificar
  - Cotejar fuentes y referencias; RAG no elimina alucinaciones

[Referencia 1](https://developers.google.com/machine-learning/glossary/) | [Referencia 2](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-finetuning">Ajuste fino (fine-tuning)</h2>

- Continúa entrenamiento de un modelo preentrenado con datos específicos
- modifica parámetros o adaptadores (p. ej., LoRA).
- Distinguir de prompting (no cambia pesos) y RAG (recupera contexto)
- riesgo de sobreajuste y fuga de datos.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/llm/tuning) | [Referencia 2](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-prompts">Diseño de instrucciones (prompts)</h2>

- Definir objetivo, contexto, restricciones, formato y ejemplos
- zero-shot sin ejemplos, few-shot con ejemplos.
- Evaluar respuestas y separar instrucciones de datos no confiables
- no introducir secretos ni confiar ciegamente en salida.

[Referencia 1](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-agents">Agentes de IA</h2>

- Combinan modelo, planificación, herramientas y acciones orientadas a un objetivo
- pueden iterar con observaciones.
- Distinguir chatbot de agente con herramientas
- permisos mínimos, supervisión y límites a acciones irreversibles.

[Referencia 1](https://buscadorcursos.inap.es/fichacurso/31829) | [Referencia 2](https://developers.google.com/machine-learning/crash-course/llm/transformers) · Novedad de programa; sin frecuencia histórica atribuida.
