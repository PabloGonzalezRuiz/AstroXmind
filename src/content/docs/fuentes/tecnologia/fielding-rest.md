---
navigation:
  id: Fuentes.Fielding.REST
  parent: Fuentes
  order: 45510
title: "Roy Fielding — estilo arquitectónico REST"
slug: fuentes/tecnologia/fielding-rest
---

Fuente canónica parcial ampliable: [disertación de Roy Fielding, capítulo 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm) (2000). Programa III.6.

<h2 id="ref-kb-rest-stateless">REST y comunicación sin estado</h2>

⚠ 2023 P50 ANULADA. REST es *Representational State Transfer*, un estilo arquitectónico de sistemas distribuidos, no un protocolo concreto. Incluye restricciones cliente-servidor, sin estado, caché, interfaz uniforme, sistema por capas y código bajo demanda (opcional). Cada solicitud contiene lo necesario para que el servidor la entienda sin depender del contexto de sesión de solicitudes anteriores. No equivale a que el servidor no pueda almacenar datos ni al estado de los recursos; las aplicaciones pueden usar HTTP para aplicar REST. D describe la restricción sin estado pero denomina a REST imprecisamente «protocolo».

<h2 id="ref-kb-rest-uri">Identificación y manipulación de recursos</h2>

REST define recursos identificables (no necesariamente objetos de un lenguaje OO). Su interfaz uniforme distingue identificación de recursos y manipulación mediante sus representaciones; las URI identifican, las operaciones y representaciones realizan la manipulación. En HTTP, por ejemplo, GET/PUT/DELETE operan sobre recursos identificados, de acuerdo con su semántica. B es una simplificación: no se manipula la URI como si fuera el objeto. Véase [RFC 3986: URI](doc:Fuentes.RFC3986#ref-kb-uri) y [Fielding, §§5.1.5 y 5.2](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm). C desarrolla mal la sigla. No se asigna letra oficial ni se presume la causa de la anulación; esta pregunta no aporta peso positivo de acierto, los conceptos siguen siendo pertinentes. [Volver a la pregunta 50](doc:TAI.Examen.Y2023.S1#ref-q-46c4bcf829f97c49e6bc408350bb4fdd5fba4c84b10102a8eb10e3a84f4501b4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
