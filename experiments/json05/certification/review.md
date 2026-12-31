# UNIFIED-02 qualification — 20-12-2026

[Run 50665716796](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/50665716796) PASS; five calls, all literal/TreeTable/isolated-word gates PASS. Three UNIFIED-02 and two same-configuration JSON-05 controls. Protocol frozen before generation. S01 is synthetic; 103 already had an unapproved historical elaboration, not sent. 159 is development regression, historical baseline not cap-matched. No independent blind human review.

| Case | UNIFIED-02 | JSON-05 |
|---|---|---|
| 159 | 52 nodes, 25 editorial, 10 highlights, depth 5 | 52 nodes, 25 editorial, depth 5 (archived) |
| 103 | 27 nodes, 17 editorial, depth 4 | 28 nodes, 17 editorial, depth 4 |
| S01 | 29 nodes, 11 editorial, 6 highlights, depth 4 | 29 nodes, 7 editorial, 6 highlights, depth 4 |

## Semantic review against predeclared gates
- 159: all quotas, authorities and majority retained; categories and incompatibilities recursively split, durations and renewal frequency separate, as in previous OpenAI JSON-05. Improvement: parent does not contain shared "en" before separate prepositions in "en un partido político o" / "en un sindicato y"; no repeated preposition on alternative reading. Minor heading/theme change. No critical regression identified.
- 103: both five principles, shared legal subjection, created/regulated/coordinated under common subject, five regulated matters and nested merit/capacity. JSON-05 divides the final guarantee and its purpose, UNIFIED-02 preserves it as a single unit. Both retain scope; difference in granularity, not demonstrated material loss.
- S01: both preserve three object alternatives, two verification means under descriptor, common deadline, condition, consequence and exception, all six highlights and membership allocation. UNIFIED-02 treats the paired predicates as editorial lists and nests exception in secretary's branch; JSON-05 uses linear text and an exception sibling. Whether linear versus editorial is preferable depends on pedagogical judgement; no change of literal or clear scope violation. No claim that every hierarchy is uniquely correct.

## Cache and cost
Candidate 159 cold writes 3272; 103 and S01 each read all 3272, no writes. Control 103 cold writes 3382; S01 reads 3382. Observed candidate new pair $0.0111592 vs control $0.0165786, but cold/warm differ because candidate 159 primed its cache. Counterfactual same uncached tariffs on recorded usage: $0.017376 vs $0.018946 (8.29% lower); same warm prefix: $0.0111592 vs $0.0125202 (10.87% lower). Estimates, not reconciled invoice. New cost $0.0404118; cumulative $0.1533538; available experimental $2.3466462.

## Decision
UNIFIED-02 qualifies as preferred **experimental** prompt for this comparison, as no critical regressions detected, meaningful correction from 040, 099 and simpler cacheable architecture with lower normalized observed cost. Preserve JSON-05 and SEM-PROMPT-05 byte-for-byte, as controls and rollback; no production promotion and no universal certification. Need independent multi-case review for stronger certification. Make all five results selectable in the existing lab, no paid frontend calls.
