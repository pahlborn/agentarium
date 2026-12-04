# Pair 08 — independent two-original countercheck

**Both unchanged packet images are dark. The reported light-app/dark-reference inconsistency is not reproducible.**

Nova personally opened the exact two PNG originals and saw dark navy page/cards/fields, light text and lavender focus/selection treatment in both. The app shows the current parent profile form with 14 March and the fox emoji; the canonical reference shows the corresponding dark profile-edit scene.

| Original | SHA256 | Own identity result |
| --- | --- | --- |
| [08-app.png](/workspace/work/bq-ui-claude-review-20261204/handoffs/bq-ui-final-review-20261204/images/08-app.png) | 42d3cbab27abfd32d1075930766f136e990d60539170209f408c133d5fcd5ff7 | Byte-identical to R6 original, /records/109/captures/9 |
| [08-reference.png](/workspace/work/bq-ui-claude-review-20261204/handoffs/bq-ui-final-review-20261204/images/08-reference.png) | 812086e88cfa5f4a4dfad758217949866555b303b753364787ed29d1c8acc735 | Byte-identical to canonical original, /entries/208/fragments/0 |

Own read-only checks verified the R6 manifest SHA 6fa413ca…e758, P08-profile / su-parent-current-profile / 390-dark, source 8343a85, exact original viewport 390×900 and stable dark/touch/coarse/no-hover metadata before and after capture. The canonical reference index SHA a3b83da6…aa4b joins SG-08-scene-8-2-390-dark, unchanged 4e4996d, Auswahl Peter (02.12.).

Read-only RGB counts corroborate the actual image views: dark card RGB (26,35,56) occupies 243,092 app pixels and 213,715 reference pixels; dark app backdrop RGB (15,22,38) occupies 73,232 pixels. No image was transformed, repaired, replaced or re-exported.

The external handback from run 47333229734 says the app is light. That description does not match these exact files. Why its observation differs is unknown. A correction to app code, manifest or packet image is not indicated. Recheck **only this pair using the same two originals**, retaining the previous blocked report and fifteen unchallenged results.

This is a bounded two-image input/theme check, not a new whole-app visual, source-equivalence, CI or release approval. The app photo's save/footer lies below its viewport; the photo does not prove that lower state. Historical capture identity remains 8343a85, target from the packet remains 7c5b26e.

Actual role/runtime: Nova /root/nova_ui_audit_20261204; started 2026-12-04T12:24:37Z; observed 12:25:55Z; source_evidence=reported_checkpoint. Detailed exact proof: [countercheck.json](countercheck.json). No public monitor/native flight claimed; known URLundefined producer failure; cost/model/effort unknown.

