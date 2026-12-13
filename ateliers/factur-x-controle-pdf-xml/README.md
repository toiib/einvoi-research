# Atelier pour une équipe comptable : pourquoi un écart PDF/XML peut-il faire réussir un test ?

Ressource proposée par Einvoi, éditeur du jeu d’essai. Durée indicative : dix minutes. Aucun dossier client nécessaire. Pour un atelier de cabinet, une formation ou un groupe technique.

**Question à poser avant de montrer le résultat** : le journal contient à la fois « PDF_XML_MISMATCH » et « PASS ». Le logiciel a-t-il laissé passer la facture ?

1. Ouvrir la [fiche publique](https://www.data.gouv.fr/datasets/jeu-de-tests-factur-x-1-09-2-tva-montants-doublons-et-coherence-pdf-xml). Dans la ressource JSON des cas, chercher COH-FXC-014 et COMPAT-FX1092-14.
2. Masquer la colonne de résultat du test. Lire le scénario et prédire le statut attendu. Sur le premier, le TTC imprimé et le TTC embarqué divergent. Sur le second, on cherche également une contradiction entre les deux représentations.
3. Comparer les colonnes expected_status, observed_status et test_outcome. Dans les deux cas, la divergence attendue a bien été signalée. Le test réussit précisément parce que le document pose problème. Un « PASS » dans cette dernière colonne n’est ni un bon à payer ni une certification de la facture.
4. Essai sur papier, distinct des données publiées : un visuel indique 840 € HT + 168 € de TVA = 1 008 € TTC ; le fichier indique 800 + 160 = 960 €. Chaque total est juste. L’écart de 48 € se décompose en 40 € de base et 8 € de taxe. Chercher la ligne de 40 € dans le bon de commande et la preuve de service avant de demander une pièce corrigée. Ne pas choisir automatiquement la copie la moins chère.

**Reproduire la lecture** : avec Node 22 ou plus récent, lancer `node atelier.mjs` ou fournir en argument le chemin du fichier JSON v1 téléchargé. Le script contrôle l’empreinte SHA‑256 et l’unicité des identifiants. Résultat vérifié : 29 lignes, deux scénarios ciblés, deux signaux attendus retrouvés. Il ne relance pas le validateur et ne mesure aucune fréquence sur des factures réelles. Deux scénarios ne constituent pas deux observations indépendantes du marché.

[Protocole](https://einvoi.com/fr/research/methodology) · [Benchmark](https://einvoi.com/fr/research/factur-x-benchmark-2026) · [Exercice pratique gratuit avec ses propres données de test](https://einvoi.com/fr/outils/controle-pdf-xml). Le jeu est publié par Einvoi, pas homologué par le portail qui l’héberge.
