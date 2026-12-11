# PMD-AI-NUM-LITERAL-01

Base 8d0db6e34e21aea5e47c98f715b7e6d5781d4587 (#203). Pin original da322a39c85a583df1020c8d2f07d68e88767965 unchanged. No merge, publication, rule or production changes.

## Hypothesis and scope

Native projector currently requires whitespace and text after original prefix. TreeTable already supports a standalone original prefix with children and no automatic counter, using separate original number display, originalLabelHtml, enumerated folding and reading. Keep this semantic/display contract rather than discarding provenance or folding. Restrict initial experiment to Arabic/dotted numeric and Roman titles ending in period or parenthesis, original marker, children, no native numbering extension. Bare digit without punctuation, arbitrary text, leaf and unsupported numbering remain outside accepted contract. Treat original marker plus counter and isolated prefix as conflict rather than duplicate counter. Escape numeric-only Markdown title to prevent list ambiguity. No change to generator or TreeTable production behavior.

Patch actual native-enumeration.ts in a temporary independent checkout of exact pin, compile baseline and patched core separately. No diagnostics filtering, no modification to upstream repository or production pin. Test differential on Art40 and Art13 A/B, original 2+4+4 diagnostics expected to become zero; compare entire native topic projections, recovered compact tree, full recovered Eco plan, original-number segments of direct native projection, original node folding metadata and bound restore. Negative controls: arbitrary text, bare number, counter conflict; positive Roman and prefix with content. Repeat original six corruption tests against baseline. Verify exact LF diagnosis. No claim of arbitrary direct projection parity (heading bold, reading attributes and other decoration still transported separately); no Desktop acceptance.

Evidence tags PMDAINUM_LITERAL01 and PMDAINUM_LITERAL01_BOUNDARY. CI results pending. If failure, diagnose rather than weaken controls. If success, propose reviewed upstream patch with full native regression suite before pin changes. No integration authorised.

Previous #203 physical artifact upload was verified successful in job 150383861855, CI 48898676289; Wiki 48898676228 SUCCESS. Physical acceptance remains pending.
