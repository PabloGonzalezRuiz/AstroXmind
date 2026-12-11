# PMD-VERTICAL-01 / PMD-PUNCT-01 / TT-ALIGN-01

Experimental, 2026-12-11. TCL is the priority visual acceptance device. Preserve PMD-AI v1.2.0-rc.2 semantic rules and BLIND-03/04 as user-accepted pedagogical references; do not silently rewrite references, migrate documents or publish.

## Formatting hypothesis
For a textual parent with children (including an editorially numbered parent), prefer compact lines of approximately two words, without mechanically splitting every two words. Prefer meaningful phrases; allow a single long word or a longer indivisible unit. Preserve every character of legal punctuation and the original token order. Prefer breaks after existing commas when content follows within the same label, never before a comma or creating a comma-only line. Do not add punctuation or split words. Existing source line breaks are not new semantic nodes. Keep heading, isolated original counters, metadata, enumeration membership, parent relations, order and descriptors unchanged. Use supported <br /> only. Compare rendered reading plan before/after with whitespace normalized; exact punctuation is mandatory. Measure maximum parent line length and line count, not just depth; physical TCL acceptance must decide whether extra height is worthwhile.

Synthetic example: "El órgano competente, según proceda" → "El órgano<br />competente,<br />según proceda". "fomentarán una política que garantice" → "fomentarán una<br />política que<br />garantice". A comma at the end of a label stays there. No comma is present after garantice in the legal article 40.

## Renderer
Determine parenthood from child relationships, not numbering. All non-heading text parents align top/right; terminal text top/left. Preserve heading and separate counters, fold/sticky behavior, reading plan and both classic/study profiles. Existing implementation excluded numbered parents. Regression exercises real HTML; computed CSS and physical TCL are separate evidence. No automatic migration or prompt release.
