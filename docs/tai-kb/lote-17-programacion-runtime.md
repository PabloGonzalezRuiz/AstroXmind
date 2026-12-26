# Lote 17 — Programación y plataformas
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false.

## kb-sql-trigger
CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento es el inicio solicitado. BEFORE actúa antes del evento; AFTER después; INSTEAD OF sustituye operación donde soportado. Distinguir disparadores por fila y sentencia; sintaxis del cuerpo y acceso OLD/NEW dependen del SGBD. SQL Server no admite BEFORE como tal. Relacionar kb-sql-unique: restricciones declarativas preferibles cuando suficientes.

## kb-pattern-observer
Observer es patrón de comportamiento: sujeto mantiene suscriptores y notifica cambios mediante interfaz común; desacopla emisor y receptores. Singleton y Factory Method son creacionales; Adapter estructural. Relación contextual eventos DOM, sin frecuencia adicional.

## kb-oop-overriding
Sobrescritura especializa método heredado con firma compatible; despacho dinámico según tipo real. Sobrecarga usa distintas listas de parámetros; ocultación de campos no es polimorfismo de métodos. En Java @Override permite comprobar intención; métodos final no se sobrescriben, static se ocultan, private no se heredan como métodos sobrescribibles.

## kb-java-jit
javac compila fuente a bytecode; JVM ejecuta bytecode mediante interpretación y/o compilación JIT a código máquina según implementación. JIT optimiza durante ejecución; GC recupera memoria de objetos inalcanzables. Jakarta EE es plataforma de especificaciones empresariales sobre Java, no compilador. Relación contextual kb-java-exceptions.

## kb-dotnet-runtime
CLR ejecuta código administrado, gestiona excepciones, GC, tipos y compilación JIT cuando procede. MSBuild construye proyectos; NuGet gestiona paquetes; Kestrel servidor web. .NET moderno usa CoreCLR habitualmente, admite AOT según modalidad. Relacionar kb-csharp-async y kb-dotnet-trace.

## kb-dotnet-assemblies
Ensamblado unidad de implementación, identidad y versionado; normalmente DLL o EXE, contiene manifiesto, metadatos y código IL o recursos según tipo. Carga bajo demanda es característica preguntada (no garantía absoluta para todos los mecanismos de carga). GAC (Global Assembly Cache), no GAP, permite compartir ensamblados de .NET Framework con nombre seguro; no trasladar a .NET moderno. CLR usa manifiesto y metadatos, no IIS para resolver versiones.

## METADATA-01
| Unidad | A | B | Provisional A | Evidencia |
|---|---|---|---|---|
| kb-sql-trigger | 44 | pendiente | d | A texto completo en banco antiguo |
| kb-pattern-observer | 45 | 46 | b | hash coincide |
| kb-oop-overriding | 46 | 45 | c | hash coincide |
| kb-java-jit | 47 | 49 | c | texto y opciones coinciden |
| kb-dotnet-runtime | 48 | 48 | c | hash coincide |
| kb-dotnet-assemblies | 49 | 47 | d | hash coincide |
IDs Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N cuando número conocido.
UID A45 q-1beb70e66bf834ebbd734932f355f785534cf698f1782bc0c2d52e2fbdc01af8; B46 q-ebc7a185f1dd8b9d5b17fcf0dfc76a8b22882a938b72a46f94d4f7e2e8365383; A46 q-2b835cebadca083ee580b814bccc9340442a472826a7d8ca577f119f59275e9b; B45 q-aaf96eebc450312bd174219283c8ba74e695713c3cd5b847cf2fdcd2aec23a46; A47 q-bad77ce607d9694c2ab9ef1e7933e8978400ad24edfa6628a576d2c402b7372d; B49 q-3b22ef04656ebdb12efe06dfb4290cc3eeee7f6b34fe2738535bbee6aa45dd48; A48 q-353bdfc502a8bc240e147c8fcfbc2887e2c288ff04edcc4e885e74cdbf91de93; B48 q-2ab63d909e4734f78da75f63f1c595ceb5829661ec2a7ac45166f63c23b16ce4; A49 q-43d5e8140048e8088b7bf8dcc41f716c128ba6192ae8eb977f0b9a530ccbdebb; B47 q-8592ab5121266a129a0f214550cb7374a5df5e38686a0051401797d27aba2b0b. A44 UID y B equivalente pendientes.
Origen directo, frecuencia ordinaria 1 por unidad, reserva 0, un año, cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas III.3/III.4/III.5. Referencias contextuales no suman frecuencia. Fuentes técnicas no consultadas, ejemplos no ejecutados. Siguiente A38–43; DENY A42/B44 y ROLLBACK A43 ya localizados. Sin producción.

LOTE-18: resuelta equivalencia A44/B42 por texto y opciones; B UID q-cd55406017b247f81c230f44b795ff51c1926bd5a09bb5df418a57d0d803ecc8. A UID pendiente. Frecuencia permanece 1. Véase lote 18.

## CERT-04D — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. Primera parte ordinaria. IDs Libre-2026-2026Libre1Mod1/Mod2:primera parte:0:N. Hash y grupo idénticos en cada pareja. A provisional; B missing.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 44/42 | q-dcf28e8a8fe9a15947023f6cdb2db2940382a7b1a80db72f1c40e98226a53784 | q-cd55406017b247f81c230f44b795ff51c1926bd5a09bb5df418a57d0d803ecc8 | d |
| 45/46 | q-1beb70e66bf834ebbd734932f355f785534cf698f1782bc0c2d52e2fbdc01af8 | q-ebc7a185f1dd8b9d5b17fcf0dfc76a8b22882a938b72a46f94d4f7e2e8365383 | b |
| 46/45 | q-2b835cebadca083ee580b814bccc9340442a472826a7d8ca577f119f59275e9b | q-aaf96eebc450312bd174219283c8ba74e695713c3cd5b847cf2fdcd2aec23a46 | c |
| 47/49 | q-bad77ce607d9694c2ab9ef1e7933e8978400ad24edfa6628a576d2c402b7372d | q-3b22ef04656ebdb12efe06dfb4290cc3eeee7f6b34fe2738535bbee6aa45dd48 | c |
| 48/48 | q-353bdfc502a8bc240e147c8fcfbc2887e2c288ff04edcc4e885e74cdbf91de93 | q-2ab63d909e4734f78da75f63f1c595ceb5829661ec2a7ac45166f63c23b16ce4 | c |
| 49/47 | q-43d5e8140048e8088b7bf8dcc41f716c128ba6192ae8eb977f0b9a530ccbdebb | q-8592ab5121266a129a0f214550cb7374a5df5e38686a0051401797d27aba2b0b | d |
