---
navigation:
  id: Fuentes.OWASP.GenAI
  parent: Fuentes
  order: 45210
title: "OWASP — riesgos de aplicaciones de IA generativa"
slug: fuentes/tecnologia/owasp-genai
---

[Fuente de referencia](https://genai.owasp.org/llm-top-10/). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-p-ai-injection">Inyección de instrucciones y seguridad</h2>

- Prompt injection
  - datos no confiables intentan alterar instrucciones o causar acciones no autorizadas
- directa o indirecta (documento/web).
- Separar datos de instrucciones, limitar herramientas/permisos, validar salidas y exigir autorización en acciones sensibles.

[Referencia 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) | [Referencia 2](https://genai.owasp.org/llm-top-10/) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-ai-agency">Autonomía excesiva y acciones</h2>

- Riesgo cuando agente recibe herramientas, permisos o capacidad de decisión mayores de lo necesario.
- Mínimo privilegio, acciones reversibles, validación humana, límites de gasto/alcance y registro
- no delegar decisiones críticas sin control.

[Referencia 1](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) | [Referencia 2](https://genai.owasp.org/llm-top-10/) · Novedad de programa; sin frecuencia histórica atribuida.
