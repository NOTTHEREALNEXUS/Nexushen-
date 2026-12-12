NEXUSHEN 0.5.2 - HEN 2.2.0 BETA

Le payload HEN personnalisé est hébergé dans ce module, mais son lancement
est désactivé :
- launcher/nexushen.bin : HEN 2.2.0 BETA + menu NEXUSHEN 0.5.2 ;
- launcher/index.html : vérification des fichiers, sans lancement ;
- launcher/essai.html : poste d'essai, seul chemin qui peut encore lancer ;
- launcher/run.html : page de chargement, refusée hors du poste d'essai.

Essai du 12/12/2026 sur PS4 14.02 : kernel panic et erreurs de mémoire.
Le HEN 2.2.0 amont n'annonce que le support 5.05 - 12.02 ; le support 14.02
n'a jamais été validé sur console. Ne pas réactiver le lancement avant un
correctif du payload.

Le poste d'essai (launcher/essai.html) rouvre le lancement pour un essai à la
fois, avec les mêmes vérifications. Il arme une intention marquée test:true,
acceptée par gate.js uniquement si le référent est essai.html. Le garde de
slopkit/jb.js accepte cette page au même titre que index.html. C'est le seul
chemin ouvert : le bouton public reste fermé.

Le module conserve aussi le dossier de préparation d'origine : identité,
notes de développement et inventaire local avec empreintes SHA-256, export et
restauration JSON, séparés des réglages et sauvegardes Guardian.

Le payload était prévu pour le firmware 14.02, chargé par la chaîne afterglow
après application du correctif kernel 14.02 puis démarré comme thread. C'est
l'installation du kpayload en ring 0 qui échoue sur 14.02. Le menu HTTP devait
écouter entre 8080 et 8084 et le FTP sur 2121.

Limite honnête : la vérification des fichiers compare taille et SHA-256 ; elle
ne prouve ni la provenance, ni la sûreté, ni la compatibilité avec une console
donnée. Un essai réel a eu lieu le 12/12/2026 et a échoué.

Fichiers :
- manifest.json : état et périmètre du projet ;
- project.js : validation, format JSON, stockage local ;
- app.js : inventaire et interface ;
- launcher/ : payload, vérification, porte de lancement et chargeur ;
- index.html, style.css : espace de préparation.

Les fichiers sélectionnés dans le dossier de préparation sont lus localement
pour calculer leur empreinte. Leur contenu n'est ni conservé par ce module, ni
exécuté, ni envoyé en ligne.
