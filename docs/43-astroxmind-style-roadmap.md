# AstroXmind Style — hoja de ruta de reanudación

05-12-2026. Sesión cerrada por Pablo; no iniciar la siguiente fase hasta que solicite reanudar.

## Cierre STYLE-01

Validado por Pablo en Desktop: artículo 159 V10, incluida la celda experimental procedente de V9 con fondo azul y tachado, transformada por el conversor exclusivamente por llevar D. Seis celdas descriptivas, 51 nodos, marcador importado con UUID diferente pero mismo PNG, identificadores y descendiente PRUEBA preservados; dos viajes estables, cero diagnósticos. 232 pruebas del conversor superadas en la primera implementación, pruebas específicas posteriores correctas. El catálogo XRB v0.3 (43 iconos, siete grupos) respetó los grupos al instalarse; el grupo inicial vacío que crea la UI puede eliminarse. Abrir un XMind con los iconos incrustados no instala los grupos locales. Los iconos sí sobreviven al guardar Desktop; la V8 conservó el marcador, recursos e identidad. El catálogo de distribución y el mapa autónomo son distintos.

Código separado, aún no fusionado/publicado en producción:
- [TreeTable y lector](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/feature/treetable-descriptive), base de código 02b638cc. Sintaxis no heredable `[descriptive=true]`, etiqueta visible y excluida de lectura, descendientes leídos; edición manual MDX inicial.
- [Puente nativo TypeScript](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/feature/native-descriptive-treetable), base de código d24fc837. Detecta por SHA-256 de recurso, admite las cuatro variantes de la D; V4 gris #404040, D blanca. El escritor está acotado a propiedades descriptivas de nodos existentes de un XMind ligado a su proyección, no a edición general de estructura ni sincronización de wiki.

## De dónde salen los colores

Hay tres capas independientes:
1. **Tema y formato nativo**: el documento original lleva su tema, estilos por nivel y estilos propios; el escritor conserva los nodos no marcados. El piloto reutiliza el estilo de los separadores de las tablas originales de la Constitución. No inferir que el color describe el significado.
2. **Perfil semántico descriptivo**: el marcador D activa un perfil explícito extraído de V3 en `src/adapters/xmind/native-descriptive.ts`: relleno #FFFFFF33 (blanco al 20 % sobre el tema), texto #613204ff, NeverMind Hand 13, negrita, mayúsculas de presentación, alineación izquierda, sin tachado, borde heredado, una palabra por línea. En la wiki, TreeTable aplica su CSS independiente al atributo `data-tree-descriptive`. El valor de color visible depende del fondo; no es la identidad semántica. Otros colores no están todavía centralizados en un perfil general.
3. **Agente AstroXmind Style**: decide segmentación, jerarquía, enumeración y roles, no asigna colores arbitrarios. Los motores de presentación eligen el estilo por perfil versionado. Futuro: catálogo común de reglas de apariencia por rol, precedencia explícita sobre estilo previo solo para reglas aprobadas (D); conservar estilos nativos restantes.

Preferencia visual de Pablo: la wiki actual resulta satisfactoria; mantenerla por ahora. Explorar más adelante un perfil de alto contraste para lectura prolongada, con gradación por niveles (títulos algo más claros y contenido progresivamente más oscuro) y legibilidad suficiente en tema claro y oscuro. Es una idea de diseño, no una orden de cambiar los estilos actuales.

## Orden de trabajo siguiente

- [x] STYLE-01 — marcador descriptivo, puente acotado y validación visual V10; catálogo XRB v0.3 validado.
- [ ] **STYLE-02 — agente independiente AstroXmind Style.** Formalizar prompt, reglas, ejemplos y validación literal. [Borrador del prompt](44-astroxmind-style-prompt.md).
- [ ] STYLE-03 — artículo 116 desde Markdown bruto, sin copiar el esquema previo; comparar con Pablo.
- [ ] STYLE-04 — repetir con 160/161, perfeccionar criterios de disposición y conjunciones.
- [ ] STYLE-05 — integración wiki y conversor general, pruebas de fuente MDX, estilo, lectura, CI y publicación controlada; no confundir con STYLE-01.
- [ ] SYNC-01 — exportación de ramas con identidad permanente documental, revisión, ID raíz y manifiesto; importador determinista con verificación de destino inequívoco, conflictos, vista previa y reversión. No depender de IA para localizar ni sustituir ramas.
- [ ] STYLE-06 — consolidar perfiles de tema y formato reutilizables; criterio visual de mayúscula inicial sin modificar literalidad; catálogo de marcadores y paquete de instalación adjunto opcional.
- [ ] XM-UX-01 — investigar persistencia de atajos de XMind y sugerencia de nombre al Guardar como.

Conservar prioridades y backlog históricos (Matrix, piloto pregunta→temario y COVER-01); no declararlos cerrados por esta prueba. No distribuir datos privados. No fusionar ramas ni publicar sin verificar integración.
