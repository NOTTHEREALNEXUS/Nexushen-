NEXUSHEN 0.5.2 - HEN 2.2.0 BETA

Le payload HEN personnalisé est hébergé dans ce module, mais son lancement
public est désactivé :
- launcher/nexushen.bin : HEN 2.2.0 BETA + menu NEXUSHEN 0.5.2 (référence) ;
- launcher/nexushen-v1.bin à -v4.bin : quatre variantes d'essai préparées ;
- launcher/index.html : vérification des fichiers, sans lancement ;
- launcher/essai.html : poste d'essai, seul chemin qui peut encore lancer ;
- launcher/run.html : page de chargement, refusée hors du poste d'essai.

Essai du 12/12/2026 sur PS4 14.02 : kernel panic et erreurs de mémoire.
Le HEN 2.2.0 amont n'annonce que le support 5.05 - 12.02 ; le support 14.02
n'a jamais été validé sur console. Ne pas réactiver le bouton public avant
d'avoir identifié la couche fautive.

Le poste d'essai (launcher/essai.html) rouvre le lancement pour un essai à la
fois, avec les mêmes vérifications. La vérification part au chargement de la
page ; dès qu'elle réussit, V1 est présélectionnée et le bouton de lancement
s'active sans clic supplémentaire. Il arme une intention marquée test:true,
acceptée par gate.js uniquement si le référent est essai.html, et seulement
pour un des payloads de sa liste. Le garde de slopkit/jb.js accepte cette page
au même titre que index.html. C'est le seul chemin ouvert : le bouton public
reste fermé.

Les quatre variantes ne changent que la configuration lue par le payload. Elles
ont été produites par patch d'octets sur nexushen.bin, sans recompilation ; la
taille est identique et seules les valeurs de configuration et le numéro de
version diffèrent. Chacune embarque sa configuration et un numéro de version
(config_version 4 à 7). Si le hen.ini présent sur la clé USB ou dans /data/hen
porte une autre version, le payload le remplace par le sien et le relit
immédiatement : le réglage s'applique dès le premier essai.

- V1 (config_version 4) : enable_plugins = 0, upload_prx = 0 ;
- V2 (config_version 5) : exploit_fixes = 0 ;
- V3 (config_version 6) : enable_plugins = 0, upload_prx = 0, exploit_fixes = 0 ;
- V4 (config_version 7) : exploit_fixes, mmap_patches, disable_aslr, plugins
  et upload_prx à 0.

Le module conserve aussi le dossier de préparation d'origine : identité,
notes de développement et inventaire local avec empreintes SHA-256, export et
restauration JSON, séparés des réglages et sauvegardes Guardian.

Le payload était prévu pour le firmware 14.02, chargé par la chaîne afterglow
après application du correctif kernel 14.02 puis démarré comme thread. C'est
l'installation du kpayload en ring 0 qui échoue sur 14.02. Le menu HTTP devait
écouter entre 8080 et 8084 et le FTP sur 2121.

Limite honnête : la vérification des fichiers compare taille et SHA-256 ; elle
ne prouve ni la provenance, ni la sûreté, ni la compatibilité avec une console
donnée. Les variantes sont des patchs d'octets non testés sur console. Un essai
réel a eu lieu le 12/12/2026 et a échoué.

Fichiers :
- manifest.json : état et périmètre du projet ;
- project.js : validation, format JSON, stockage local ;
- app.js : inventaire et interface ;
- launcher/ : payloads, vérification, porte de lancement et chargeur ;
- index.html, style.css : espace de préparation.

Les fichiers sélectionnés dans le dossier de préparation sont lus localement
pour calculer leur empreinte. Leur contenu n'est ni conservé par ce module, ni
exécuté, ni envoyé en ligne.
