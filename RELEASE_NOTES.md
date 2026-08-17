# Einvoi Factur-X Benchmark 2026 v1.0.0

## Status

Einvoi is a production e-invoice verification product for the currently documented France market.

## Controlled validation

20/20 declared benchmark scenarios passed.

## Scope

`controlled_synthetic_corpus` v1.

## Measured

- TP: 9
- TN: 11
- FP: 0
- FN: 0

## Covered evidence

- native PDF extraction;
- Factur-X with embedded CII;
- CII;
- UBL;
- VAT and totals accounting controls;
- exact and probable duplicate logic;
- conflict detection;
- explicit date disagreement;
- multichannel relationship;
- password, blank and unsupported boundaries.

## Production linkage

The documented capabilities are deployed in the current production Einvoi release where stated in `production-status.json`.

## Limit

This release does **not** measure representative real-customer accuracy.

## Canonical evidence

- Research: https://einvoi.com/fr/research
- Benchmark: https://einvoi.com/fr/research/factur-x-benchmark-2026
