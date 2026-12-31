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

✅ 2023 supuesto I P9 A. Reutiliza la definición anterior; el contraste es con una interfaz web híbrida, no con la plataforma .NET en general. [Comparación de MAUI y Blazor Hybrid](doc:Fuentes.Microsoft.DotNet#ref-dotnet-2023-si9). [Volver a la pregunta 9](doc:TAI.Examen.Y2023.S3#ref-q-fa4bbcb6501c270c8957a0b0b66a8a1d3be32e65de7fd84dc205fec592a3ae5b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-dotnet-poco">POCO — Plain Old CLR Object</h2>

✅ 2023 P49 D (seleccionar la INCORRECTA conforme al glosario estricto). El [glosario oficial de .NET](https://learn.microsoft.com/en-us/dotnet/standard/glossary#poco) describe un POCO puro como estructura sencilla de datos con propiedades o campos públicos:
- No se añaden otros miembros tales como métodos, eventos y delegados en esa definición.
- No deriva de una clase base propia de un marco ni implementa interfaz en la formulación de POCO puro (en C# toda clase deriva directa o indirectamente de Object).
- Se suele utilizar como DTO (*Data Transfer Object*) y con serialización.
- POCO significa *Plain Old CLR Object*; también se usa la expansión *plain old class object*.

**Matiz importante:** no es una restricción del lenguaje C# ni de todos los POCO del mundo .NET. La propia documentación de [Entity Framework](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/ef/terminology) utiliza POCO para entidades independientes de su infraestructura de persistencia, y [EF Core/DDD](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/infrastructure-persistence-layer-implementation-entity-framework-core) admite que esas entidades encapsulen comportamiento mediante métodos y campos privados. En ese uso más amplio D no es universalmente falsa. El enunciado y alternativas reproducen de cerca la definición estricta del glosario; se conserva respuesta oficial D sin enseñar una generalización errónea. III.5. [Volver a la pregunta 49](doc:TAI.Examen.Y2023.S1#ref-q-ce99bcf2a9e3f1b1c598a9e3a2f98d0529162eff7e158e0177aa0529041989a0) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-dotnet-2023-si9">Aplicaciones de escritorio .NET</h2>

✅ 2023 supuesto I P9 A según CPS. [MAUI](doc:Fuentes.Microsoft.DotNet#ref-kb-dotnet-maui) proporciona aplicaciones móviles y de escritorio con controles nativos, C# y XAML. La propia documentación de Microsoft denomina nativas también a las aplicaciones contenedoras de Blazor Hybrid: la interfaz híbrida se renderiza con tecnologías web. La distinción más precisa es UI nativa frente a UI híbrida, **no** que Blazor Hybrid sea incapaz de crear aplicaciones de escritorio .NET. Ya se documentaba soporte WPF/Windows Forms en 2022. [Microsoft 2022](https://devblogs.microsoft.com/dotnet/introducing-dotnet-maui-one-codebase-many-platforms/). Programa III.5/III.7. [Volver a la pregunta 9](doc:TAI.Examen.Y2023.S3#ref-q-fa4bbcb6501c270c8957a0b0b66a8a1d3be32e65de7fd84dc205fec592a3ae5b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-blazor-hybrid">Blazor Hybrid</h3>

⚠ 2023 supuesto I P9 B · distractor técnicamente defendible con matiz. Componentes Razor ejecutados en el proceso nativo .NET, con interfaz web renderizada en WebView; no ejecuta los componentes en WebAssembly dentro del navegador. Se integra con MAUI, WPF y Windows Forms. No equivale a UI de controles nativos exclusivamente. [Microsoft](https://learn.microsoft.com/en-us/aspnet/core/blazor/hybrid/) · [anuncio 2022](https://devblogs.microsoft.com/dotnet/introducing-dotnet-maui-one-codebase-many-platforms/). [Volver a la pregunta 9](doc:TAI.Examen.Y2023.S3#ref-q-fa4bbcb6501c270c8957a0b0b66a8a1d3be32e65de7fd84dc205fec592a3ae5b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-javafx">JavaFX</h3>

⚠ 2023 supuesto I P9 C. Plataforma de aplicaciones cliente con interfaces para escritorio, móviles y sistemas embebidos basada en Java (OpenJFX); no es un framework .NET. [OpenJFX](https://openjfx.io/). [Volver a la pregunta 9](doc:TAI.Examen.Y2023.S3#ref-q-fa4bbcb6501c270c8957a0b0b66a8a1d3be32e65de7fd84dc205fec592a3ae5b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-webview">WebView</h3>

⚠ 2023 supuesto I P9 D. Control para renderizar contenido web (HTML, CSS, JavaScript) dentro de una aplicación; por sí solo no constituye un framework completo de escritorio. Existen controles WebView en distintos SDK, p. ej., [MAUI](https://learn.microsoft.com/en-us/dotnet/maui/user-interface/controls/webview) y [Android](https://developer.android.com/reference/android/webkit/WebView). [Volver a la pregunta 9](doc:TAI.Examen.Y2023.S3#ref-q-fa4bbcb6501c270c8957a0b0b66a8a1d3be32e65de7fd84dc205fec592a3ae5b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

⚠ 2023 supuesto I P16 A. El control no constituye el mecanismo de entrega push nativa; puede integrarse en una aplicación que emplee otro servicio de notificación. [Volver a la pregunta 16](doc:TAI.Examen.Y2023.S3#ref-q-d8f66fdc47ff782ab8597032652802605e1d16d897f4df15365aa44f64d7833b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
