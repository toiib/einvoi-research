# Factur-X compatibility evidence v1.2.0

This local evidence package strengthens the separate compatibility corpus to 31 runtime scenarios for Factur-X 1.09.2 and France_RFE v1.4.0.03. It does not modify or replace the historical v1.0.0 benchmark.

Runtime result: 31 PASS / 0 FAIL. Official offline oracle: 4 valid fixtures PASS and 2 negative mutations FAIL as expected.

Official validation artifacts are pinned by repository, tag, commit, path and SHA-256. Heavyweight XSD/Schematron assets remain CI oracles and are not shipped in the product runtime.

Einvoi a exécuté 31/31 scénarios de régression contrôlés Factur-X 1.09.2 / France_RFE v1.4.0.03. Séparément, 4 fixtures officielles ont passé XSD + Schematron de profil + BR-FR, 1 fixture publique BASIC WL a passé XSD + Schematron de profil, et 2 mutations négatives ont déclenché la règle attendue contre le commit officiel épinglé.
