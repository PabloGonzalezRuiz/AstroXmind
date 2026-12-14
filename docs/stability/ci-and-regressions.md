# CI y coste relativo

[Inventario](coverage.json) de 11 workflows y 44 archivos tests/*.test.mjs. Las referencias son literales. Un listado vacío puede corresponder a selección indirecta. Se excluyen otros repositorios y pruebas fuera de tests/.

| Control | Disparador y alcance | Coste relativo |
|---|---|---|
| CI general | push a main o test/remark-directive, PR y manual. Instalación, check, build, semantic:check y laboratorio separado | Alto |
| Wiki Build | En PR vuelve a instalar y construir. Tras CI de main reutiliza el artefacto validado | Alto en PR |
| Pages | Consumir únicamente el resultado validado de main según wiki-pages.yml | Sin nueva compilación de la aplicación en esa ruta |
| Geometría Chromium | Sólo workflow_dispatch en ci.yml | Medio |
| Editor y barra | PR fix/pmd-editor-01 y fix/tt-toolbar-01 respectivamente | Medio |
| Estilo y equivalencia | PR fix/xm-native-style-03 y test/xm-core-02-equivalence respectivamente | Medio a alto |

En la ejecución 49158118620 pasaron los registros semánticos y se omitieron geometría y equivalencia. La condición por rama impide que esas pruebas se ejecuten automáticamente sobre cambios equivalentes en otra PR. El candidato #217 añadió una comprobación propia en su rama.

## Recomendación aplazada

Mantener integridad semántica y verificaciones críticas. Para documentación comprobar enlaces, JSON, rutas permitidas y hashes. Para cambios en render y exportación seleccionar Chromium por rutas y dependencias compartidas. Investigar reutilizar artefacto por SHA también en PR sólo tras verificar permisos, aislamiento y checks obligatorios. ci.yml y wiki-ci.yml no declaran caché npm explícita con cache: npm. Medir instalación antes de proponerla. Sin medición de minutos ni cambios en Actions.
