# Recuperación de desarrollos

Las 35 propuestas tienen commits exclusivos y diferencias respecto a main en rutas tocadas. Conservar todas. La tabla compara cada rama con el ancestro común de su base declarada. Las rutas son muestras, no una recomendación de fusión. [Manifiesto previo](recovery-00.json) incluye también ramas sin PR, fecha, SHA, ancestro, distancia y rutas distintas respecto a main. PR recoge tanto origen como destino. La posición de cada PR en el array prs indica número, origen, SHA, destino y estado.

## Prioridades de revisión futura

1. #74 conserva una regresión de matriz en tests/matrix-view.test.mjs. Evaluar la prueba aisladamente antes de recuperar cambios de package.json.
2. #194 → #195 y #200 → #201 → #202 → #203 → #204 → #205 → #206 → #207 → #208 son cadenas de bases. Extraer evidencias y casos negativos por eslabón evitando contar el trabajo heredado dos veces. Comparar después con #212 y #215.
3. #185 conserva evidencia del catálogo de prompts. Contrastar con la versión declarada en el laboratorio. #196 documenta edición híbrida. Evitar restaurar instrucciones históricas sobre el maestro.
4. #217 mantiene la integración del candidato TS en aislamiento. Evaluar aparte equivalencia y conservación de metadatos. #134 queda suspendida.

| PR | Tratamiento | Base | Rutas | Muestra |
|---|---|---|---:|---|
| [#1](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/1) | Investigar | `main` | 27 | `scripts/check_navigation.py`, `scripts/license_distribution_evidence.py`, `scripts/test_check_navigation.py` |
| [#2](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/2) | Investigar | `main` | 15 | `scripts/generate-app-assets.mjs`, `src/content/docs/index.mdx`, `src/content/docs/iphone.md` |
| [#4](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/4) | Investigar | `main` | 4 | `src/content/docs/ubicaciones.mdx`, `README.md`, `astro.config.mjs` |
| [#5](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/5) | Investigar | `main` | 3 | `tests/remark-semantic.test.mjs`, `.github/workflows/wiki-ci.yml`, `package.json` |
| [#10](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/10) | Investigar | `main` | 1 | `docs/26-astro-editing-patterns.md` |
| [#11](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/11) | Investigar | `main` | 19 | `src/components/estudio/GestorConvocatorias.astro`, `src/content/docs/estudio/convocatorias.mdx`, `src/content/docs/index.mdx` |
| [#24](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/24) | Investigar | `main` | 4 | `src/lib/oposiciones.mjs`, `src/pages/laboratorio-indice.astro`, `tests/oposiciones.test.mjs` |
| [#74](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/74) | Investigar | `main` | 2 | `tests/matrix-view.test.mjs`, `package.json` |
| [#109](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/109) | Investigar | `main` | 3 | `AGENTS.md`, `docs/00-master-prompt.md`, `docs/09-continuation.md` |
| [#110](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/110) | Investigar | `main` | 43 | `src/components/navigation/Sidebar.astro`, `src/content/docs/fuentes/legislacion/000_constitucion-1978/0030-articulo-001.mdx`, `src/content/docs/fuentes/legislacion/000_constitucion-1978/0040-articulo-002.mdx` |
| [#112](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/112) | Investigar | `main` | 7 | `scripts/obs-gate.mjs`, `tests/obs-gate.test.mjs`, `.github/workflows/ci.yml` |
| [#134](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/134) | Suspendida | `main` | 8 | `scripts/obs-gate.mjs`, `src/components/WikiEditor.astro`, `src/lib/semantic-core.mjs` |
| [#138](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/138) | Investigar | `main` | 24 | `src/components/WikiEditor.astro`, `src/components/navigation/PageTitle.astro`, `src/lib/semantic-editor.mjs` |
| [#139](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/139) | Investigar | `main` | 12 | `scripts/dev-context.mjs`, `scripts/dev-preflight.mjs`, `scripts/dev-report.mjs` |
| [#140](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/140) | Investigar | `main` | 8 | `AGENTS.md`, `docs/00-master-prompt.md`, `docs/03-roadmap.md` |
| [#153](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/153) | Investigar | `main` | 4 | `src/pages/sem-review.astro`, `docs/00-master-prompt.md`, `docs/03-roadmap.md` |
| [#168](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/168) | Investigar | `main` | 3 | `src/lib/semantic-agent-ui.mjs`, `src/lib/semantic-agent.mjs`, `src/pages/sem-review.astro` |
| [#169](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/169) | Investigar | `main` | 18 | `scripts/semantic-deterministic-audit.mjs`, `scripts/semantic-xmind-align.py`, `src/lib/semantic-deterministic-metrics.mjs` |
| [#172](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/172) | Investigar | `main` | 5 | `AGENTS.md`, `docs/00-master-prompt.md`, `docs/03-roadmap.md` |
| [#185](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/185) | Investigar | `main` | 9 | `scripts/semantic-agent.mjs`, `src/pages/sem-review.astro`, `tests/semantic-lab.test.mjs` |
| [#186](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/186) | Investigar | `main` | 9 | `scripts/laboratorio-159-ciego.mjs`, `scripts/laboratorio-159.mjs`, `src/examples/tree-table/articulo-159-visual.mdx` |
| [#189](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/189) | Investigar | `main` | 38 | `scripts/pmd-contract-check.mjs`, `scripts/semantic-blind-manual.mjs`, `tests/pmd-contract.test.mjs` |
| [#194](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/194) | Experimental | `main` | 4 | `src/lib/semantic-batch-review.mjs`, `src/lib/semantic-lab.mjs`, `tests/semantic-lab.test.mjs` |
| [#195](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/195) | Experimental | `test/tt-root-01b` | 1 | `tests/semantic-lab.test.mjs` |
| [#196](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/196) | Experimental | `main` | 4 | `AGENTS.md`, `docs/00-master-prompt.md`, `docs/03-roadmap.md` |
| [#200](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/200) | Experimental | `main` | 4 | `src/lib/semantic-batch-review.mjs`, `src/lib/semantic-lab.mjs`, `tests/semantic-lab.test.mjs` |
| [#201](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/201) | Experimental | `test/pmd-ai-consumer-01` | 4 | `tests/pmd-ai-consumer-02.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-consumer-02.md` |
| [#202](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/202) | Experimental | `test/pmd-ai-consumer-02` | 4 | `tests/pmd-ai-consumer-03.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-consumer-03.md` |
| [#203](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/203) | Experimental | `test/pmd-ai-consumer-03` | 4 | `tests/pmd-ai-consumer-04.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-consumer-04.md` |
| [#204](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/204) | Experimental | `test/pmd-ai-consumer-04` | 4 | `tests/pmd-ai-num-literal-01.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-num-literal-01.md` |
| [#205](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/205) | Experimental | `test/pmd-ai-num-literal-01` | 3 | `tests/pmd-ai-num-literal-03.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-num-literal-03.md` |
| [#206](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/206) | Experimental | `test/pmd-ai-num-literal-03` | 3 | `tests/pmd-ai-num-literal-04-chromium.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-num-literal-04.md` |
| [#207](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/207) | Experimental | `test/pmd-ai-num-literal-04` | 3 | `tests/pmd-ai-num-literal-04-chromium.test.mjs`, `.github/workflows/ci.yml`, `docs/pmd-ai-num-literal-05.md` |
| [#208](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/208) | Experimental | `test/pmd-ai-num-literal-05` | 4 | `tests/pmd-ai-num-literal-04-chromium.test.mjs`, `.github/workflows/ci.yml`, `docs/xm-native-presentation-01.md` |
| [#217](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/217) | Experimental | `main` | 11 | `scripts/prepare-tt05-core.mjs`, `scripts/tt-native-create-candidate.mjs`, `src/lib/semantic-batch-review.mjs` |
