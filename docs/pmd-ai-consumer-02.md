# PMD-AI-CONSUMER-02 — diferencial de API convergente

Base d3027171f72453248e57224514d67cc7c146b445 (PR #200, código validado aadbfe3). No fusionar ni publicar. Pin inalterado da322a39c85a583df1020c8d2f07d68e88767965.

## Contrato comprobado estáticamente

En el núcleo fijado, docs/pmd-convergent.md documenta el ejemplo exacto con front matter pmd_version 1.0.0 y H1 Root. src/pmd/syntax.ts exige front matter y H1 único; usa encabezados H1–H6, directivas :::pmd previas al encabezado, IDs explícitos o derivados de ruta/título/ordinal, parent explícito referenciado, estructura tree_table con rows/cells que cubren exactamente hijos directos. role requiere catálogo. src/pmd/document.ts conserva semanticRole, extensions, referencias y estructura explícita. No se ha acreditado equivalencia directa de numberingOrigin, numbering, readable ni saltos BR de la lista compacta. No asumir que una extensión transportada aplica semántica Eco. El contrato convergente no es un archivo XMind nativo ni un cotejo BOE.

## Ensayo

tests/pmd-ai-consumer-02.test.mjs descarga el SHA exacto a directorio temporal, instala dependencias bloqueadas sin scripts, compila e importa dist/src/core-api.js. Extrae el ejemplo documental literal de docs/pmd-convergent.md del núcleo; añade fixture sintética de tabla de dos hijos explícitos para mutaciones independientes. Verifica cobertura sin mismatch, digest, validación tras serializar JSON; mutaciones digest, ID duplicado, pérdida de cobertura TreeTable, título alterado sin cambiar fuente. Art40 y Art13 A/B congelados: verificar SHA y controles del perfil de #200; intentar parseo directo y con solo front matter, sin transformar jerarquía. Hipótesis falsable: rechazo PMD_FRONTMATTER y PMD_CONTENT_ROOT respectivamente; si difiere, detener y diagnosticar. No adaptador ni cambio en consumidor, reglamento, pin, puente productivo o elaboraciones. CI experimental acotado a rama test/pmd-ai-consumer-02. Logs PMDAICONSUMER02_DOCUMENT, PMDAICONSUMER02_MUTATION, PMDAICONSUMER02_COMPACT.

## Estado

Código de ensayo preparado, resultados CI pendientes. No declarar compatibilidad ni incompatibilidad experimental hasta recuperar logs. Casos expuestos, no generalización. Si se demuestra frontera de gramática, diseñar contrato de transformación explícito con identidad, jerarquía, orden, roles, numeración, lectura, BR, cobertura y reversibilidad, antes de implementar. Sin generación masiva, aprobación ni escritura de contenido.
