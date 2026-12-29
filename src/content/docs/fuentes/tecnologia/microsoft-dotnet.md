---
navigation:
  id: Fuentes.Microsoft.DotNet
  parent: Fuentes
  order: 45340
title: "Microsoft Learn — .NET y CLR"
slug: fuentes/tecnologia/microsoft-dotnet
---

[Fuente de referencia](https://learn.microsoft.com/en-us/dotnet/standard/clr). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-kb-dotnet-runtime">.NET y CLR</h2>

- .NET es plataforma de código abierto y multiplataforma
- C#, F# y Visual Basic
- CLR ejecuta código administrado (IL), JIT, gestión de memoria y excepciones.
- Distinguir .NET moderno de .NET Framework y bibliotecas de clases.

[Referencia 1](https://learn.microsoft.com/en-us/dotnet/standard/clr) · Conocimiento histórico; relación con exámenes candidata.

✅ 2023 P48 B. .NET moderno es una plataforma gratuita, abierta y multiplataforma, mantenida por Microsoft y la comunidad, no por Google. Permite desarrollo web, escritorio, móvil, servicios en la nube, microservicios, juegos o IoT; C# es uno de sus lenguajes principales, además de F# y Visual Basic. Distinguir .NET moderno del .NET Framework histórico principalmente orientado a Windows. [Microsoft: What is .NET?](https://dotnet.microsoft.com/en-us/learn/dotnet/what-is-dotnet) · [Introducción a .NET](https://learn.microsoft.com/en-us/dotnet/core/introduction). III.5. [Volver a la pregunta 48](doc:TAI.Examen.Y2023.S1#ref-q-dc58c425b3b25a93dc516afbc9227c32e13853d5ca84c263154da9f4f1c3eea1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-dotnet-maui">.NET MAUI</h2>

⚠ 2023 P48 C (exclusividad falsa). Multi-platform App UI permite crear aplicaciones nativas móviles y de escritorio utilizando C# y XAML con una base de código compartida para Android, iOS, macOS y Windows. Es uno de varios modelos de aplicación de .NET, no toda la plataforma. [Microsoft Learn, .NET MAUI](https://learn.microsoft.com/en-us/dotnet/maui/what-is-maui). [Volver a la pregunta 48](doc:TAI.Examen.Y2023.S1#ref-q-dc58c425b3b25a93dc516afbc9227c32e13853d5ca84c263154da9f4f1c3eea1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-dotnet-poco">POCO — Plain Old CLR Object</h2>

✅ 2023 P49 D (seleccionar la INCORRECTA conforme al glosario estricto). El [glosario oficial de .NET](https://learn.microsoft.com/en-us/dotnet/standard/glossary#poco) describe un POCO puro como estructura sencilla de datos con propiedades o campos públicos:
- No se añaden otros miembros tales como métodos, eventos y delegados en esa definición.
- No deriva de una clase base propia de un marco ni implementa interfaz en la formulación de POCO puro (en C# toda clase deriva directa o indirectamente de Object).
- Se suele utilizar como DTO (*Data Transfer Object*) y con serialización.
- POCO significa *Plain Old CLR Object*; también se usa la expansión *plain old class object*.

**Matiz importante:** no es una restricción del lenguaje C# ni de todos los POCO del mundo .NET. La propia documentación de [Entity Framework](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/ef/terminology) utiliza POCO para entidades independientes de su infraestructura de persistencia, y [EF Core/DDD](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/infrastructure-persistence-layer-implementation-entity-framework-core) admite que esas entidades encapsulen comportamiento mediante métodos y campos privados. En ese uso más amplio D no es universalmente falsa. El enunciado y alternativas reproducen de cerca la definición estricta del glosario; se conserva respuesta oficial D sin enseñar una generalización errónea. III.5. [Volver a la pregunta 49](doc:TAI.Examen.Y2023.S1#ref-q-ce99bcf2a9e3f1b1c598a9e3a2f98d0529162eff7e158e0177aa0529041989a0) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-dotnet-2023-si9">Aplicaciones de escritorio .NET</h2>

✅ 2023 supuesto I P9 A. .NET MAUI permite interfaces nativas multiplataforma; Blazor Hybrid integra componentes Razor en una aplicación nativa mediante WebView, por lo que también permite aplicaciones de escritorio híbridas. JavaFX pertenece al ecosistema Java; WebView es un componente de visualización web. [MAUI](https://learn.microsoft.com/dotnet/maui/what-is-maui).
