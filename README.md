# Einvoi — E-Invoice Verification Research & Production Evidence

Einvoi is a production e-invoice verification product. The currently documented production market is France (`fr-FR`). This repository publishes concise research, benchmark, production-status and machine-readable evidence only.

## Latest public evidence release

**Factur-X compatibility evidence v1.2.0** publishes 31 controlled runtime
scenarios for Factur-X 1.09.2 and France_RFE v1.4.0.03, alongside a separate
offline standards oracle.

- [Version-specific analysis](https://einvoi.com/fr/factur-x-1-09-2)
- [GitHub Release v1.2.0](https://github.com/toiib/einvoi-research/releases/tag/factur-x-benchmark-2026-v1.2.0)
- [Results JSON](https://einvoi.com/research/factur-x-1.09.2/results.json)
- [Results CSV](https://einvoi.com/research/factur-x-1.09.2/results.csv)
- [Official oracle JSON](releases/factur-x-benchmark-2026-v1.2.0/official-oracle-results.json)
- [Release package](releases/factur-x-benchmark-2026-v1.2.0)
- [Historical compatibility release v1.1.0](https://github.com/toiib/einvoi-research/releases/tag/factur-x-benchmark-2026-v1.1.0)

The runtime result is 31 PASS / 0 FAIL. Separately, four official fixtures
passed XSD, profile Schematron and BR-FR checks, one public BASIC WL fixture
passed XSD and profile Schematron checks, and two negative mutations failed as
expected. This is not certification, FNFE/AFNOR endorsement or representative
real-customer accuracy. Einvoi is not a Plateforme Agréée.

## Historical benchmark release

**Factur-X Benchmark 2026 v1.0.0** is the first frozen, versioned snapshot of
the declared France evidence package. GitHub reports
`releaseImmutabilityEnforced: false` for this historical release; its tag,
assets and citation URLs remain preserved.

- [GitHub Release](https://github.com/toiib/einvoi-research/releases/tag/factur-x-benchmark-2026-v1.0.0)
- [Canonical research page](https://einvoi.com/fr/research)
- [Canonical benchmark](https://einvoi.com/fr/research/factur-x-benchmark-2026)
- [Methodology](https://einvoi.com/fr/research/methodology)
- [Results JSON](https://einvoi.com/research/factur-x-2026/results.json)
- [Results CSV](https://einvoi.com/research/factur-x-2026/results.csv)

## Current production capabilities

The validated France release includes:

- native PDF invoice extraction;
- browser-local OCR fallback;
- local handling of password-protected PDFs;
- Factur-X, CII and UBL processing;
- PDF/XML contradiction detection;
- duplicate, probable-duplicate and conflict classification;
- issue-date conflict evidence;
- the multi-document **Vue du lot**;
- controlled ingestion up to 300 documents;
- machine-readable public evidence.

Production deployment and benchmark performance are separate facts. Einvoi is in production, while the published 20/20 benchmark result applies only to the declared controlled synthetic corpus. It is not representative real-world accuracy.

## Public evidence

- [Production product](https://einvoi.com/fr)
- [Research hub](https://einvoi.com/fr/research)
- [Factur-X Benchmark 2026 v1](https://einvoi.com/fr/research/factur-x-benchmark-2026)
- [Methodology](https://einvoi.com/fr/research/methodology)
- [Production status JSON](https://einvoi.com/research/production-status.json)
- [Benchmark results JSON](https://einvoi.com/research/factur-x-2026/results.json)
- [Benchmark results CSV](https://einvoi.com/research/factur-x-2026/results.csv)

## Market-first structure

Evidence is organized first by market/product variant, then by locale/language. A translation is not treated as evidence for another regulatory or product market.

Current package:

- [`markets/france/fr-FR`](markets/france/fr-FR/README.md)

No speculative market package is published. Future packages will be added only when market-specific product and evidence exist.

## Evidence versioning

- `v1.0.0`: first frozen France evidence package;
- `v1.1.0`: separate Factur-X 1.09.2 / France_RFE v1.4.0.03 compatibility evidence;
- `v1.2.0`: expanded 31-scenario runtime corpus and separate pinned official oracle;
- a future major version is required for a material benchmark methodology or oracle change.

The living `main` branch may receive future evidence updates. Release tags
remain versioned citation surfaces; GitHub-enforced immutability is stated only
when the release API confirms it. See [VERSIONING.md](VERSIONING.md).

## Rights notice

Einvoi software and application source code are proprietary and are not contained in this repository. This repository contains public research and evidence only. No software licence is granted. Factual linking and reasonable citation of the published evidence are permitted under the [research terms](RESEARCH_TERMS.md). Accessing or cloning this repository grants no rights to Einvoi software.
