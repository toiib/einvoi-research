# Factur-X 1.09.2 / France_RFE v1.4.0.03 — methodology

Release: factur-x-benchmark-2026-v1.1.0

## Scope

This package records 23 controlled compatibility scenarios for Factur-X 1.09.2, France_RFE v1.4.0.03, XP Z12-012 v1.4, CII D22B and UBL 2.1.

The scenario oracle is declared before execution. Einvoi's deterministic parser and accounting controls are tested locally. A separate offline CI oracle executes pinned official XSD, profile Schematron and BR-FR XSLT artifacts from fnfempe/France_RFE commit a63e6b538bdaff460f17c38dc1bc5455cf1ba35a.

No invoice is submitted to an online validation service.

## Published claim

Einvoi a validé 23/23 scénarios contrôlés de compatibilité Factur-X 1.09.2 / France_RFE v1.4.0.03 contre les artefacts XSD, Schematron de profil et BR-FR officiels épinglés. Ce corpus contrôlé ne constitue ni une certification, ni une mesure représentative de factures clients réelles, et Einvoi n’est pas une Plateforme Agréée.

## Validation architecture

- Runtime: deterministic local parser and accounting controls.
- CI oracle: official pinned XSD, profile Schematron and BR-FR XSLT.
- External validation API: none.
- Runtime Schematron claim: none.

## Measurement

Each scenario has one expected PASS/FAIL outcome. This is a conformance-oriented compatibility suite, not a binary anomaly-classification benchmark, so TP/TN/FP/FN are not applicable and are published as null.

## Reproduction

1. Check the source revision and upstream commit in manifest.json.
2. Verify SHA256SUMS.txt.
3. Run the focused compatibility suite.
4. Run the offline standards oracle against the pinned upstream tree.
5. Compare results.json and results.csv to the declared 23 scenarios.

## Limits

- Controlled corpus only; no representative customer accuracy is measured.
- No certification, FNFE endorsement or AFNOR certification is claimed.
- Einvoi is not a Plateforme Agréée.
- Complete PDF/A-3 container certification is outside this corpus.
- The public package contains no application source or private customer document.
