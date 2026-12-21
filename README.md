# Archivo de ramas de AstroXmind · 15 de diciembre de 2026

Sólo para recuperación. No fusionar esta rama en main. El árbol de este archivo contiene el inventario. Sus padres conservan las revisiones originales sin aplicar los cambios al sitio.

[Inventario](ramas.json) · [Nombre y revisión](refs.tsv) · [Base estable](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/eaac3b0f66474b1a0bfbfaeef62e40a76902f02f)

En un clon con historial completo, ejecutar `git fetch origin backup/archivo-2026-12-15` y `git worktree add --detach ../rescate SHA`, sustituyendo SHA por el valor de refs.tsv. Para recuperar una rama, comprobar que el nombre está libre y crearla desde ese commit sin forzar. En las cadenas de PR restaurar primero las bases. La conversación de cada PR se conserva en GitHub. Revisar los workflows antes de enviar cambios.

Las 142 entradas incluyen 137 con diferencias, 3 con las rutas tocadas idénticas a main y 2 cuyo parche se puede invertir sobre main. Una diferencia puede corresponder a trabajo pendiente, a una edición posterior o a una alternativa descartada. La prueba de parche no garantiza equivalencia funcional. Cada delta usa el ancestro común con la base indicada. Para las PR encadenadas se compara solo el eslabón propio.

## Propuestas conservadas

Revisar de forma aislada las pruebas de #5 y #74, la persistencia de #138 y el contrato [HYBRID-EDIT-01](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/79bb04eeebd0dd4ac872c7c5205847d42edf3a4f/docs/hybrid-edit-01.md) de #196 cuando se retome ese objetivo. La reserva de PMD-AI sigue cerrada. La presencia de una propuesta aquí no acredita aceptación ni autoriza reactivar servicios o publicar.

| PR | Rama | Base | Propuesta |
|---|---|---|---|
| [#4](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/4) | [docs/architecture-locations-20261115](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/813456e715985c57be75e74e49c12ef38039627f) | main | Documentar ubicaciones, wiki operativa y diagrama de AstroXmind |
| [#5](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/5) | [feature/ast-012-markdown-regression-tests](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/51c9b694dd16edc758d9ed39e810330817005039) | main | AST-012 · Pruebas de regresión del lenguaje Markdown/XMind |
| [#10](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/10) | [docs/ast-035-astro-editing-survey](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/40f2fdb6192d4e0021dbd3f7e2c8fab5f5d13cd0) | main | docs: document Astro wiki editing patterns |
| [#11](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/11) | [docs/estudio-tai](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/0bd92171e1bda8b27ae962d5d456c213313e77e3) | main | EST-H01 · Gestor de convocatorias y metadatos |
| [#24](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/24) | [feature/idx-01-inicializar](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/c338701429bec8eb5c6d38b837b702c53eb5d046) | main | IDX-01: inicialización controlada del catálogo vacío |
| [#74](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/74) | [feature/matrix-02a-regression](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/2e1182b670d31492a14bb18334a49389f2e5ea4a) | main | MATRIX-02A: pruebas de regresión dedicadas |
| [#109](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/109) | [docs/chain-01-continuation](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/6b4f2e2ccadcc9a6fec1275bb87fa68bae1f7820) | main | docs: CHAIN-01 protocolo encadenado y bloqueo CI |
| [#110](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/110) | [fix/vis02-tt-header](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/c4d1f7cb8901d1a770acb65a4a27b64f1d1eb872) | main | fix: VIS-02 contextual width and TT-HEADER-01 article 55 |
| [#112](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/112) | [fix/obs-gate-manual-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/7a6b1894df801a28d89793b058ab5f97a5f56813) | main | fix: OBS-GATE-MANUAL-01 event-aware validation base |
| [#134](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/134) | [fix/sem-vis-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/259d447273dca46a465c38dee97e2f7c4267ae2d) | main | SEM-VIS-01 — transformación directa y estructura Art56 |
| [#138](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/138) | [fix/sem-storage-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/4c2e3d850a731e247d4d5871bd5e5d9bdab0a702) | main | SEM-STORAGE-01 — Persistencia semántica separada |
| [#139](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/139) | [fix/dev-context-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/140ab3f3d71e097bda12ac9a64790dad6689ff63) | main | DEV-CONTEXT-01 — Contexto operativo compacto |
| [#140](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/140) | [docs/audit-20261208-operational](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/110f2f9d553b9dc0ba5efe4f25965914e3ad7bd4) | main | Auditoría integral — checkpoint operativo y curso de acción |
| [#153](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/153) | [fix/sem-prompt-numbered-content](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/e1ac8d1a18385bfc0a8725aa8057460baad6c281) | main | SEM-PROMPT-NODE-01: prohibit empty numbered PMD nodes |
| [#168](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/168) | [feat/sem-agent-interactive](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/c071afbdde302d161005da2e658939d621d3c831) | main | SEM-AGENT-02 interactive GitHub Models generation |
| [#169](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/169) | [feat/sem-det-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/2f37b37f6d2c63451a9e6b71489c689419a44b19) | main | SEM-DET-01: deterministic PMD baseline and corpus audit |
| [#172](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/172) | [docs/leg-approval-01d-checkpoint](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/a2d0979d58b7626b130b71bc7fc4dad8ac1f31a0) | main | Documentar el punto de arranque de LEG-APPROVAL-01D |
| [#185](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/185) | [feat/legislative-prompt-catalog](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/e0267b763a9cc4b176df3e1a1df6e0c52eb31994) | main | Versionar el prompt legislativo de TreeTable |
| [#186](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/186) | [feat/laboratorio-visual-159](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/2cd4132431fa399e2c1362ff35ff85d4f40a8257) | main | Laboratorio visual aislado del artículo 159 |
| [#189](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/189) | [docs/pmd-ai-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/10f3aa499e7602effd293b11d76ddbe67a4a428a) | main | PMD-AI-01: provider-neutral generation and evaluation protocol |
| [#194](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/194) | [test/tt-root-01b](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/7aca0601838e428e0fd769f610c6dd9fc071384b) | main | TT-ROOT-01B — laboratorio de raíz única (NO FUSIONAR) |
| [#195](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/195) | [test/sem-lab-13b2](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/265e4053353a2cd3313e3fc202cf47d0794b55d2) | test/tt-root-01b | SEM-LAB-13B.2 — contraste A/B (NO FUSIONAR) |
| [#196](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/196) | [docs/hybrid-edit-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/79bb04eeebd0dd4ac872c7c5205847d42edf3a4f) | main | docs: HYBRID-EDIT-01 objetivo permanente posterior a PMD-AI |
| [#200](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/200) | [test/pmd-ai-consumer-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/d3027171f72453248e57224514d67cc7c146b445) | main | PMD-AI-CONSUMER-01 — root profile compatibility (NO FUSIONAR) |
| [#201](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/201) | [test/pmd-ai-consumer-02](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/4ecb3977d7d3b76e74193f9fdb830f8ff5ac50ab) | test/pmd-ai-consumer-01 | PMD-AI-CONSUMER-02 — pinned convergent API differential (NO FUSIONAR) |
| [#202](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/202) | [test/pmd-ai-consumer-03](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/a5ce85a803a3b06c054cd14ce13b9be85601f788) | test/pmd-ai-consumer-02 | PMD-AI-CONSUMER-03 — reversible bridge experiment (NO FUSIONAR) |
| [#203](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/203) | [test/pmd-ai-consumer-04](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/8d0db6e34e21aea5e47c98f715b7e6d5781d4587) | test/pmd-ai-consumer-03 | PMD-AI-CONSUMER-04 — native archive transport (NO FUSIONAR) |
| [#204](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/204) | [test/pmd-ai-num-literal-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/48f4301d1ec2e5513f94e85621ac637f51e16201) | test/pmd-ai-consumer-04 | PMD-AI-NUM-LITERAL-01 — isolated original numeric titles (NO FUSIONAR) |
| [#205](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/205) | [test/pmd-ai-num-literal-03](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/e80c78070e18ce9c1955d63a2f1141299d9da578) | test/pmd-ai-num-literal-01 | PMD-AI-NUM-LITERAL-03 — upstream 0.2.0 integration (NO FUSIONAR) |
| [#206](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/206) | [test/pmd-ai-num-literal-04](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/26e86a2a9eb22a6f21809818adbd9d18a206cd2e) | test/pmd-ai-num-literal-03 | PMD-AI-NUM-LITERAL-04 — real Chromium integration (NO FUSIONAR) |
| [#207](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/207) | [test/pmd-ai-num-literal-05](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/b6e8bdda7a679ccae96b050835fd26629a61f1f6) | test/pmd-ai-num-literal-04 | PMD-AI-NUM-LITERAL-05 — physical candidate Art40 archive (NO FUSIONAR) |
| [#208](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/208) | [test/xm-native-presentation-01](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/8bc4a3d1f55cc3e476e49f8f021b1c15030600bf) | test/pmd-ai-num-literal-05 | XM-NATIVE presentation — metadata, style, literal (NO FUSIONAR) |

## Ampliación del 16 de diciembre

Se incorporan #1 (dependencias), #2 (cuadernos TAI) y #217 (escritor alternativo), comparadas con cbd7aba6. El inventario acumulado conserva 145 revisiones, incluidas las 35 PR abiertas en esa base. La restauración sigue el procedimiento anterior.

## Ampliación del 21 de diciembre · SANEAMIENTO-PR-02

Inventario de 54 ramas y 36 PR abiertas sobre main `cea1a769`. [Auditoría y decisiones](auditoria-2026-12-21.json) · [SHA a retirar](refs-2026-12-21.tsv). Se conservan 42 HEAD exactos (33 PR antiguas y nueve ya integradas); los nueve SHA de squash originales se añaden como padres. La retirada está condicionada a comprobar ascendencia y HEAD vigentes; las propuestas divergentes no quedan certificadas ni integradas. Recuperar cambios selectivamente desde una rama nueva de main, nunca fusionar el archivo. #245, #1, #2 y ramas operativas quedan fuera de la retirada.
