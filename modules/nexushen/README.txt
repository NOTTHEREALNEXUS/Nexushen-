NEXUSHEN 0.5.2 - HEN 2.2.0 BETA

Le payload HEN personnalisé est hébergé dans ce module :
- launcher/nexushen.bin : HEN 2.2.0 BETA + menu NEXUSHEN 0.5.2 ;
- launcher/index.html : vérification des fichiers puis lancement manuel ;
- launcher/run.html : page de chargement, réservée à la PS4 en 14.02.

Le module conserve aussi le dossier de préparation d'origine : identité,
notes de développement et inventaire local avec empreintes SHA-256, export et
restauration JSON, séparés des réglages et sauvegardes Guardian.

Le payload est prévu pour le firmware 14.02. Il est chargé par la chaîne
afterglow du site après application du correctif kernel 14.02, puis démarré
comme thread. Le menu HTTP écoute sur le premier port libre entre 8080 et 8084 ;
le FTP d'origine reste sur 2121.

Limite honnête : aucun test sur console physique n'a été effectué dans cet
environnement. La vérification des fichiers compare taille et SHA-256 ; elle
ne prouve ni la provenance, ni la sûreté, ni la compatibilité avec une console
donnée.

Fichiers :
- manifest.json : état et périmètre du projet ;
- project.js : validation, format JSON, stockage local ;
- app.js : inventaire et interface ;
- launcher/ : payload, vérification, porte de lancement et chargeur ;
- index.html, style.css : espace de préparation.

Les fichiers sélectionnés dans le dossier de préparation sont lus localement
pour calculer leur empreinte. Leur contenu n'est ni conservé par ce module, ni
exécuté, ni envoyé en ligne.
