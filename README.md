# Einvoi — E-Invoice Verification Research & Production Evidence

Einvoi is a production e-invoice verification product. The currently documented production market is France (`fr-FR`). This repository publishes concise research, benchmark, production-status and machine-readable evidence only.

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

## Rights notice

Einvoi software and application source code are proprietary and are not contained in this repository. This repository contains public research and evidence only. No software licence is granted. Factual linking and reasonable citation of the published evidence are permitted under the [research terms](RESEARCH_TERMS.md). Accessing or cloning this repository grants no rights to Einvoi software.
