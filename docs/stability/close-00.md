> **Histórico** · Las fechas, prioridades y estados siguientes corresponden al corte original. Consultar el [índice operativo](../saneamiento/README.md).

# ASTROXMIND-STABLE-00 · 14-12-2026

## Estado operativo

La [PR 221](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/221) se fusionó en `237b6a34cf0dd4bc0d429408cfa1c6fcc13306cb`. [CI](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49238164978), [Wiki](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49238443577) y [Pages](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49238443506) correctos. La revisión de cierre se identifica mediante la PR de docs/stable-00-close. Verificar su merge_commit_sha y sus propios checks antes de etiquetar. El SHA final no puede incluirse en el mismo commit que lo genera.

## Operaciones

- De 290 ramas tras #221 a 166 antes de la PR de cierre. De 147 ancestros se retiraron 124 con inicio y fin cotejados, sin commits exclusivos, sin PR abiertas como origen o destino y sin referencias en los workflows inspeccionados. Se revisaron las pantallas de protecciones clásicas y reglas. Se comprobó cada commit desde un worktree separado. Las bajas se hicieron por interfaz con contador de adelanto cero. El control de concurrencia de la interfaz no es una operación atómica por SHA.
- Conservar 23 ancestros por referencias, experimentos, contenido protegido o respaldo. fix/leg-header-01 mantiene enlaces históricos. La rama automation/ci-run-index avanzó durante los checks y se respetó. [Resultado y nombres retirados](changes-00.json). El campo candidata del [manifiesto previo](recovery-00.json) es el filtro preliminar, no la lista de bajas.
- [Catálogo de PR](rescue-00.md). Ningún cierre por obsolescencia. Se conservan 142 ramas con historia divergente y main.
- [Análisis estático](static-00.json) de 777 rutas. Sin duplicados SHA-256 ni temporales .bak, .tmp, .old o ~. Mantener AstroXmind-NAV-04.zip hasta determinar su función histórica. Nueve scripts sin referencia literal externa por nombre base en los archivos JS, MJS, TS, Astro, MDX, CSS, YAML .yml y package.json inspeccionados. Pueden ser utilidades manuales o dinámicas. Verificar invocaciones externas antes de retirar nada. El barrido no demuestra ausencia de imports sin uso.
- Los 20 paquetes directos coinciden en rango con la raíz del lockfile. Cada entrada indica grupo, rango, versión resuelta y número de archivos con mención textual. @astrojs/check y typescript son herramientas del chequeo de Astro. Conservarlas. Hay 54 nombres con varias versiones instalables. Revisar primero las cadenas de dependencia y compatibilidad en un entorno separado. No deduplicar a ciegas. El pin TT05 y los SHA auxiliares constan en [baseline](baseline.json).

## Criterios para resolver instrucciones contradictorias

Las instrucciones del encargo vigente determinan alcance. Aplicar los contratos completos de cada dominio. El [registro](task-registry.json) controla estado y dependencias. La continuidad orienta la reanudación. Los informes fechados y propuestas sustituidas acreditan historia. La prohibición de publicación de la primera campaña se levantó exclusivamente para #221 y este cierre documental. No autoriza otros despliegues.

- MET-01 exige medición y regresión. SEM-BLIND exige congelar la propuesta antes del cotejo. El artículo 40 expuesto no sirve como reserva ciega. SEM-PROMPT-05 se ofrece en el laboratorio y su documento sigue siendo experimental. El selector 03 no convierte todas las propuestas en 03. Preservar el reglamento y registrar versión real.
- La comparación de lectura con espacios normalizados no certifica igualdad de bytes. Una prueba visual de TreeTable tampoco aprueba legislación. Mantener las comprobaciones de identidad y fuente, la revisión individual y la separación de Aurora.
- CHAIN-01 se aplica dentro del alcance autorizado. DEV-COST permite reutilizar resultados para el mismo SHA. OBS es diagnóstico. CI y aceptación física se registran por separado. El candidato TS #217 no sustituye al pin TT05.

## Ahorro propuesto, sin cambios de workflows

Consultar [inventario de pruebas](coverage.json). En #221 CI y Wiki vuelven a compilar en PR. En main se consume el artefacto validado. La consulta de jobs no devolvió tiempos de inicio y fin. Medir instalación y build por separado antes de cambiar cachés. Cachear descargas npm por SO, Node y digest del lockfile. Invalidar artefactos ante cambios de SHA, motor o entorno. En cambios mixtos unir controles. Ante rutas desconocidas mantener la batería completa y todos los controles obligatorios.

| Categoría | Validación propuesta | Coste relativo |
|---|---|---|
| A Documentación | Enlaces, JSON, hashes y alcance del diff | Bajo |
| B Contenido | Índice, navegación, render y fuentes | Medio |
| C Visual | Chromium por componente y geometría responsive | Alto |
| D Funcional | Check, pruebas de unidad e integración, build | Alto |
| E XMind | Pin, equivalencia, exportación y lectura de vuelta | Alto |
| F Semántica | Integridad, literalidad, identificadores y persistencia | Medio |
| G Seguridad | Lockfile, límites de transporte y pruebas de seguridad | Medio |
| H Publicación | Comprobar origen, SHA vigente y digest antes de reutilizar el artefacto | Bajo con artefacto |

## Restauración y continuidad

Para recuperar una rama usar su SHA previo tras comprobar que sigue libre el nombre. En un clon con historial ejecutar git cat-file -e sobre el SHA y crear una rama local mediante git branch NOMBRE SHA. No sobrescribir referencias. Los hashes iniciales de checkpoint.json se verifican en 7cc11d7, antes de actualizar la hoja de ruta. Para esta revisión comprobar SHA256SUMS desde la raíz con sha256sum -c docs/stability/SHA256SUMS. El manifiesto excluye su propio fichero.

En Work leer los [puntos de control](blocks-00.json) y verificar main, el resultado de la PR de cierre y la etiqueta remota. Si falta la etiqueta sólo queda publicarla con Git autenticado sobre el SHA verificado y comprobar su objeto anotado. La siguiente fase requiere un encargo distinto. Su primer paso sería cotejar los seis documentos de 05 y sus hashes sin generar propuestas.

## Cierre de STABLE-16 · 14 de diciembre de 2026

Fase 0 cerrada por decisión del titular con publicación de etiqueta aplazada. La [PR #222](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/222) se integró en `33b41d871afbeed199a2dd8117cf8eb0c1b5b07a` con [CI](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49239970053), [Wiki](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49240271199) y [Pages](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49240271246) correctos. Las 336 sumas verificadas en la recuperación corresponden a esa revisión.

La consulta remota no devolvió la etiqueta. El objeto anotado local `astroxmind-stable-00` es `05570c37e0fe6376b76e889a69ed76d4c413aa1c`. Conservar el bundle homónimo. Al reanudar con autorización, verificar objeto y destino, publicar sólo esa referencia sin forzar y comprobar ambos SHA remotos. Detenerse ante cualquier discrepancia. Esta excepción no bloquea PMD-AI-01.

### Publicación completada · 14 de diciembre de 2026

El titular autorizó reanudar la publicación. La [ejecución 49245878037](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49245878037) publicó la etiqueta original sin forzar. Una segunda consulta con `git ls-remote origin 'refs/tags/astroxmind-stable-00*'` confirmó el objeto anotado `05570c37e0fe6376b76e889a69ed76d4c413aa1c` y el destino `33b41d871afbeed199a2dd8117cf8eb0c1b5b07a`. Queda resuelto el aplazamiento anterior. El workflow puntual se retiró de la rama operativa sin modificar main.
