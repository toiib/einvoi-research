# Intégrer le cas dans un atelier de recette

Une proposition technique de l’éditeur Einvoi. Aucun partenariat ni avis de conformité n’est sous-entendu.

1. Générez un exemplaire synthétique dans votre environnement d’essai, pas une facture réelle. Conservez un témoin cohérent. Comparez les totaux HT, TVA et TTC en centimes et la devise. Le montant payable doit être comparé à son équivalent, pas au TTC quand il existe un acompte.
2. Pour isoler la divergence métier, réutilisez les deux représentations chiffrées de la fiche participant. 84 000 + 16 800 = 100 800 ; 80 000 + 16 000 = 96 000. Le différentiel est de 4 800 centimes. Une vérification arithmétique seule peut réussir des deux côtés.
3. En extraction, [Akretion/factur-x](https://github.com/akretion/factur-x) permet de travailler sur le XML embarqué. En validation, distinguez les diagnostics du [validateur Mustangproject](https://github.com/ZUGFeRD/mustangproject) du rapprochement avec les valeurs visibles. Ne pas attribuer à ces projets une lecture du visuel qui n’a pas été testée.
4. Si vous avez des résultats comparables, documentez version du logiciel, profil, scénario, empreinte du fichier, statut de chaque couche et étape manuelle. « Non mesuré » est préférable à une valeur inventée. N’envoyez aucun fichier réel. Le jeu public contient des résultats synthétiques, pas un corpus indépendant de PDF clients.

Pour la fiche participant, la signature du bon établit un élément de preuve de l’intervention, pas à elle seule une modification de tarif. Demandez l’accord tarifaire, la référence initiale et la pièce rectificative liée. Ne libérez aucun ordre de paiement sur la seule foi d’un statut de test.
