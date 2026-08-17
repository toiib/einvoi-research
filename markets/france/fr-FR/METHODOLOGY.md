# Methodology — France fr-FR

Each benchmark scenario declares synthetic input identifiers, an expected anomaly state and an outcome oracle before execution. The runner exercises deterministic import, accounting-control and relationship-classification paths, then compares the observation with that oracle.

Scenario-level TP, TN, FP and FN apply only to this corpus and version. Native-text PDF extraction and structured Factur-X/CII/UBL cases are included. Browser OCR quality is validated separately; the Node benchmark verifies the explicit OCR-required boundary for image-only input.

No customer document, private corpus, application source, credential or internal operational record is included in this public package.

Full canonical methodology: https://einvoi.com/fr/research/methodology
