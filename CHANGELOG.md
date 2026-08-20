# Public Evidence Changelog

## 2026-08-20 — Factur-X 1.09.2 compatibility evidence v1.2.0

- Expanded the controlled runtime corpus to 31 scenarios: 31 PASS / 0 FAIL.
- Added explicit MINIMUM, BASIC WL and BASIC profile fixtures alongside EN16931 and EXTENDED coverage.
- Added a real local PDF import with embedded CII contradiction evidence.
- Added GROUP, DETAIL and INFORMATION sub-line controls without double counting.
- Published a separate pinned offline oracle: four official positive fixtures,
  one public BASIC WL profile fixture and two negative mutations.
- Preserved the v1.0.0 and v1.1.0 release tags and artifacts unchanged.
- Kept certification and representative real-world accuracy explicitly unclaimed.

## 2026-08-17 — Factur-X 1.09.2 compatibility evidence v1.1.0

- Added 23 controlled compatibility scenarios: 23 PASS / 0 FAIL.
- Pinned France_RFE v1.4.0.03 at commit `a63e6b538bdaff460f17c38dc1bc5455cf1ba35a`.
- Added CII D22B, UBL 2.1, EN16931, EXTENDED, EXTENDED-CTC-FR,
  sub-line, code-list, BR-FR and hostile-XML evidence.
- Published JSON, CSV, methodology, provenance and SHA-256 checksums.
- Kept the v1.0.0 benchmark and its TP 9 / TN 11 / FP 0 / FN 0 result unchanged.
- Kept production deployment, controlled compatibility evidence and
  representative real-world evidence as separate facts.

## 2026-08-17 — Factur-X Benchmark 2026 v1.0.0 frozen release

- Created the versioned tag and public release `factur-x-benchmark-2026-v1.0.0`.
- Added citation metadata, a release manifest and SHA-256 checksums.
- Froze product status `production`, benchmark scope `controlled_synthetic_corpus`, 20/20 scenarios and TP 9 / TN 11 / FP 0 / FN 0.
- Kept representative real-world accuracy explicitly unmeasured.

The living `main` branch may receive future evidence updates. The v1.0.0 tag,
assets and URLs remain preserved; GitHub-enforced immutability was not enabled
for that historical release.

## 2026-08-17 — Global evidence architecture 1.0.0

- Published a market-first global index.
- Published the validated France `fr-FR` production package.
- Added machine-readable production and market manifests.
- Kept production status separate from the controlled synthetic benchmark scope.
- Added a proprietary-software rights boundary.

## 2026-08-16 — Factur-X Benchmark 2026 v1.0.0 benchmark publication

- Published 20 controlled synthetic scenarios.
- Published JSON and CSV results.
- Recorded TP 9, TN 11, FP 0 and FN 0 at scenario level.
