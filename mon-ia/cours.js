// Les cours écrits pour l'IA. Chaque leçon : [question, réponse].
// Rien n'entre dans sa mémoire tant qu'on ne lui fait pas suivre le cours.
window.COURS = [{
  titre: 'Cybersécurité, les bases',
  chapitres: {
    'Cybersécurité : principes': [
      ["Qu'est-ce que la cybersécurité (sécurité informatique) ?", "La cybersécurité regroupe tout ce qui protège les appareils, les réseaux, les comptes et les données contre les attaques, les pannes et les erreurs."],
      ["Que signifie le triangle CIA : confidentialité, intégrité, disponibilité ?", "Ce sont les trois objectifs de la sécurité. Confidentialité : seules les personnes autorisées voient les données. Intégrité : les données ne sont pas modifiées en cachette. Disponibilité : le service marche quand on en a besoin."],
      ["Quelle différence entre menace, vulnérabilité et risque ?", "Une vulnérabilité est une faiblesse. Une menace est ce qui pourrait l'exploiter. Le risque combine la probabilité que cela arrive et la gravité des conséquences."],
      ["Qu'est-ce que le principe du moindre privilège ?", "Chaque personne ou programme reçoit seulement les droits nécessaires à son travail. Si un compte est piraté, les dégâts restent limités."],
      ["Qu'est-ce que la défense en profondeur ?", "On empile plusieurs protections différentes. Si l'une cède, les autres tiennent encore."],
      ["Qu'est-ce que le zero trust (confiance zéro) ?", "Aucun utilisateur ni appareil n'est cru sur parole, même à l'intérieur du réseau. Chaque accès est vérifié."],
      ["Quelle différence entre authentification et autorisation ?", "L'authentification vérifie qui tu es. L'autorisation décide ce que tu as le droit de faire."],
      ["Qu'est-ce que la surface d'attaque ?", "C'est l'ensemble des points par lesquels un attaquant peut essayer d'entrer. On la réduit en désinstallant ou en fermant ce qui ne sert pas."]
    ],
    'Cybersécurité : attaques': [
      ["Qu'est-ce que le phishing (hameçonnage) ?", "Le phishing est un faux message qui imite une banque, un service ou un proche pour voler des informations ou faire cliquer sur un lien piégé."],
      ["Comment reconnaître un message ou un mail de phishing (hameçonnage) ?", "Méfie-toi d'une urgence, d'une menace ou d'un gain inattendu. Regarde l'adresse exacte de l'expéditeur et celle du lien. Une demande de mot de passe ou de code est un signal d'alarme."],
      ["Comment se protéger du phishing (hameçonnage) ?", "Ne clique pas sur le lien : va toi-même sur le site officiel. Active la double authentification. Un gestionnaire de mots de passe aide aussi, car il ne remplit rien sur un faux site."],
      ["Qu'est-ce que le smishing, l'arnaque par SMS ?", "Le smishing est un hameçonnage envoyé par SMS, souvent sous prétexte d'un colis, d'une amende ou d'un compte bloqué."],
      ["Qu'est-ce que le vishing, l'arnaque par téléphone au faux conseiller bancaire ?", "Le vishing est un hameçonnage par appel vocal. Le numéro affiché peut être falsifié. Raccroche et rappelle ta banque au numéro inscrit sur ta carte."],
      ["Qu'est-ce que l'ingénierie sociale ?", "C'est l'art de manipuler les gens plutôt que les machines, en jouant sur la peur, l'urgence, l'autorité ou la confiance."],
      ["Qu'est-ce qu'un malware (logiciel malveillant) ?", "Un malware est un programme conçu pour nuire. Les virus, vers, chevaux de Troie, rançongiciels et logiciels espions en font partie."],
      ["Quelle différence entre un virus et un ver ?", "Un virus s'attache à un fichier et se répand quand on l'ouvre. Un ver se propage tout seul par le réseau."],
      ["Qu'est-ce qu'un cheval de Troie (trojan) ?", "C'est un programme qui paraît utile ou inoffensif mais qui cache une fonction malveillante."],
      ["Qu'est-ce qu'un ransomware (rançongiciel) ?", "Un ransomware chiffre les fichiers de la victime et réclame une rançon. Souvent, il vole aussi les données et menace de les publier."],
      ["Comment se protéger d'un ransomware (rançongiciel) ?", "Garde des sauvegardes, dont une débranchée du réseau. Installe les mises à jour. Méfie-toi des pièces jointes."],
      ["Qu'est-ce qu'un spyware (logiciel espion) ?", "Un spyware surveille en cachette ce que fait la victime. Un enregistreur de frappe, ou keylogger, note tout ce qui est tapé au clavier."],
      ["Qu'est-ce qu'une attaque DDoS (déni de service) ?", "Une attaque DDoS inonde un service de demandes venant de très nombreuses machines pour le rendre inaccessible."],
      ["Qu'est-ce qu'un botnet ?", "Un botnet est un réseau d'appareils infectés, commandés à distance à l'insu de leurs propriétaires."],
      ["Qu'est-ce qu'une attaque par force brute ?", "L'attaquant essaie automatiquement un très grand nombre de mots de passe. Un mot de passe long et un nombre d'essais limité la rendent inefficace."],
      ["Qu'est-ce que le credential stuffing (bourrage d'identifiants) ?", "L'attaquant réutilise des identifiants volés sur un site pour essayer d'entrer sur d'autres. C'est pourquoi il faut un mot de passe différent par site."],
      ["Qu'est-ce qu'une attaque de l'homme du milieu (man in the middle) ?", "L'attaquant se place entre deux interlocuteurs pour lire ou modifier leurs échanges. Le chiffrement avec vérification des certificats, comme HTTPS, protège contre cela."],
      ["Qu'est-ce qu'une faille zero-day (jour zéro) ?", "C'est une faille qui peut être exploitée avant que l'éditeur ait publié un correctif."],
      ["Qu'est-ce qu'une attaque de la chaîne d'approvisionnement (supply chain) ?", "L'attaquant passe par un fournisseur ou un composant logiciel de confiance pour atteindre sa vraie cible."]
    ],
    'Cybersécurité : mots de passe et comptes': [
      ["Comment créer un bon mot de passe solide ?", "Vise la longueur : au moins 12 caractères, ou une suite de plusieurs mots choisis au hasard. Il doit être unique pour chaque compte."],
      ["À quoi sert un gestionnaire de mots de passe ?", "Il crée et retient un mot de passe différent pour chaque site. Tu n'as plus qu'un seul mot de passe principal à retenir, qui doit être très solide."],
      ["Qu'est-ce que la double authentification (2FA, MFA) ?", "Elle demande une seconde preuve en plus du mot de passe, par exemple un code ou une clé physique. Un mot de passe volé ne suffit alors plus."],
      ["Quelle est la meilleure méthode de double authentification (2FA) ?", "Une clé de sécurité ou une passkey résiste le mieux au phishing. Une application de codes vient ensuite. Le SMS est le moins sûr, mais vaut mieux que rien."],
      ["Qu'est-ce qu'une passkey (clé d'accès) ?", "Une passkey remplace le mot de passe par une clé cryptographique gardée par ton appareil. Elle ne marche que sur le vrai site, donc un faux site ne peut pas la voler."],
      ["Comment les sites doivent-ils stocker les mots de passe ?", "Jamais en clair. Ils gardent un hachage lent et salé, calculé avec un algorithme comme Argon2, scrypt ou bcrypt."]
    ],
    'Cybersécurité : cryptographie': [
      ["Qu'est-ce que le chiffrement ?", "Le chiffrement rend des données illisibles pour toute personne qui n'a pas la clé."],
      ["Quelle différence entre chiffrement symétrique et asymétrique ?", "Le symétrique utilise la même clé pour chiffrer et déchiffrer, comme AES. L'asymétrique utilise une clé publique et une clé privée, comme RSA."],
      ["Qu'est-ce que le hachage (hash) ?", "Le hachage transforme des données en une empreinte de taille fixe, comme SHA-256. On ne peut pas revenir en arrière, contrairement au chiffrement."],
      ["À quoi sert le sel (salage) d'un mot de passe ?", "Le sel est une valeur aléatoire ajoutée avant le hachage. Deux mots de passe identiques donnent ainsi des empreintes différentes, et les tables précalculées deviennent inutiles."],
      ["Qu'est-ce qu'une signature numérique ?", "Elle prouve qui a signé un document et qu'il n'a pas été modifié. On signe avec sa clé privée, les autres vérifient avec la clé publique."],
      ["Qu'est-ce que HTTPS et TLS, le cadenas du navigateur ?", "HTTPS chiffre les échanges avec un site grâce au protocole TLS. Attention : le cadenas prouve que la connexion est chiffrée, pas que le site est honnête."],
      ["Qu'est-ce que le chiffrement de bout en bout ?", "Seuls l'expéditeur et le destinataire peuvent lire les messages. Même le service qui les transporte ne le peut pas."]
    ],
    'Cybersécurité : réseaux': [
      ["Qu'est-ce qu'une adresse IP ?", "C'est le numéro qui identifie un appareil sur un réseau, un peu comme une adresse postale."],
      ["Qu'est-ce qu'un port réseau ?", "Un port est un numéro qui désigne un service sur une machine. Par exemple 443 pour HTTPS, 80 pour HTTP, 22 pour SSH et 53 pour DNS."],
      ["Qu'est-ce que le DNS ?", "Le DNS traduit un nom de site en adresse IP. C'est l'annuaire d'Internet."],
      ["Qu'est-ce qu'un firewall (pare-feu) ?", "Un pare-feu autorise ou bloque les connexions réseau selon des règles."],
      ["À quoi sert un VPN ?", "Un VPN crée un tunnel chiffré entre ton appareil et un serveur. Il ne rend pas anonyme et ne protège ni du phishing ni des virus."],
      ["Comment sécuriser son wifi à la maison ?", "Utilise WPA3 ou WPA2 avec un mot de passe long. Change le mot de passe d'administration de la box. Mets-la à jour et crée un réseau invité pour les objets connectés."],
      ["Le wifi public est-il dangereux ?", "Le risque est plus faible avec HTTPS, mais un faux point d'accès peut te piéger. Pour une opération sensible, préfère ta connexion mobile."],
      ["Quelle différence entre un IDS et un IPS ?", "Un IDS détecte une activité suspecte et alerte. Un IPS peut en plus la bloquer."],
      ["Qu'est-ce que la segmentation réseau ?", "On découpe le réseau en zones séparées. Un attaquant entré dans une zone ne peut pas facilement passer aux autres."]
    ],
    'Cybersécurité : sites et applications': [
      ["Qu'est-ce que l'OWASP Top 10 ?", "C'est une liste de référence des grandes familles de risques pour les applications web, publiée par la fondation OWASP."],
      ["Qu'est-ce qu'une injection SQL ?", "Un texte saisi par un utilisateur est exécuté par erreur comme une commande de base de données. Cela peut exposer ou modifier les données."],
      ["Comment empêcher (éviter) une injection SQL ?", "Utilise des requêtes préparées avec paramètres. Ne colle jamais une saisie dans une requête. Donne au compte de la base le minimum de droits."],
      ["Qu'est-ce qu'une faille XSS (cross-site scripting) ?", "Un site affiche du code fourni par un attaquant, et ce code s'exécute dans le navigateur des visiteurs."],
      ["Comment empêcher (éviter) une faille XSS ?", "Échappe tout texte venant d'un utilisateur avant de l'afficher. Ajoute une politique CSP pour limiter les scripts autorisés."],
      ["Qu'est-ce qu'une attaque CSRF ?", "Un site piégé pousse ton navigateur à envoyer une action à un site où tu es connecté. On s'en protège avec un jeton anti-CSRF et des cookies SameSite."],
      ["Qu'est-ce qu'un contrôle d'accès défaillant ?", "Le site oublie de vérifier les droits, et un utilisateur accède aux données d'un autre. Chaque demande doit être vérifiée côté serveur."],
      ["Où un développeur doit-il ranger les clés API et les secrets ?", "Dans un coffre à secrets ou des variables protégées, jamais dans le code publié sur GitHub. Une clé publiée par erreur doit être révoquée aussitôt."],
      ["Pourquoi faire les mises à jour ?", "Elles corrigent des failles connues, que les attaquants cherchent à exploiter très vite après leur annonce."]
    ],
    'Cybersécurité : protection au quotidien': [
      ["Qu'est-ce que la règle de sauvegarde 3-2-1 ?", "Garde 3 copies de tes données, sur 2 supports différents, dont 1 dans un autre lieu. Vérifie de temps en temps que tu sais les restaurer."],
      ["Que faire si mon compte est piraté ?", "Change le mot de passe depuis un appareil sain. Déconnecte toutes les sessions. Active la double authentification. Vérifie l'adresse et le téléphone de récupération, puis préviens tes contacts."],
      ["Que faire si mon ordinateur est infecté par un virus ou un ransomware ?", "Coupe la connexion réseau. Ne paie pas la rançon. Garde les preuves. Fais analyser la machine, ou réinstalle-la puis restaure une sauvegarde saine."],
      ["Que faire si j'ai cliqué sur un lien de phishing et donné mes informations ?", "Change tout de suite le mot de passe concerné. Appelle ta banque si tu as donné ta carte. Surveille tes comptes et signale le message."],
      ["Où demander de l'aide en France en cas de cyberattaque ?", "Le site cybermalveillance.gouv.fr aide les victimes, et 17Cyber permet de parler à un policier ou un gendarme. Un SMS frauduleux se transfère au 33700."],
      ["Comment protéger son téléphone (smartphone) ?", "Mets un code solide. Fais les mises à jour. Installe les applications depuis la boutique officielle. Vérifie les autorisations et active la localisation à distance."],
      ["Un antivirus est-il utile, suffit-il ?", "Il aide à bloquer des menaces connues, mais ne suffit pas. Les mises à jour, les sauvegardes et la prudence comptent autant."]
    ],
    'Cybersécurité : métiers et loi': [
      ["Qu'est-ce qu'un test d'intrusion (pentest) ?", "C'est une attaque simulée, faite avec l'accord écrit du propriétaire, pour trouver les failles avant les criminels."],
      ["Quelles sont les étapes d'un test d'intrusion (pentest) ?", "On fixe d'abord le périmètre et l'autorisation. Viennent ensuite la reconnaissance, la recherche de failles, leur vérification, puis le rapport avec les corrections à faire."],
      ["Le piratage est-il illégal, que dit la loi en France ?", "Oui, entrer ou rester sans autorisation dans un système est un délit, puni par l'article 323-1 du code pénal. Même par curiosité, il faut l'accord du propriétaire."],
      ["Quelle différence entre un hacker white hat et black hat ?", "Le white hat, ou hacker éthique, cherche des failles avec autorisation pour les faire corriger. Le black hat agit illégalement pour nuire ou gagner de l'argent."],
      ["Qu'est-ce qu'un bug bounty ?", "C'est un programme où une entreprise récompense les personnes qui lui signalent des failles en respectant ses règles."],
      ["Que font la red team et la blue team ?", "La red team simule les attaquants. La blue team détecte et défend. Quand elles travaillent ensemble, on parle de purple team."],
      ["Qu'est-ce qu'un SOC et un SIEM ?", "Un SOC est l'équipe qui surveille la sécurité et réagit aux alertes. Un SIEM est l'outil qui rassemble les journaux et repère les événements suspects."],
      ["Qu'est-ce qu'une CVE et un score CVSS ?", "Une CVE est l'identifiant public d'une faille connue. Le score CVSS note sa gravité de 0 à 10."],
      ["Quelles sont les étapes de la réponse à incident ?", "Préparer, détecter et analyser, contenir, éradiquer, rétablir, puis tirer les leçons."],
      ["Que dit le RGPD en cas de fuite de données ?", "L'organisation doit prévenir l'autorité de protection, la CNIL en France, dans les 72 heures si la fuite présente un risque pour les personnes. Si le risque est élevé, elle prévient aussi les personnes concernées."],
      ["Comment apprendre la cybersécurité légalement et s'entraîner ?", "Apprends les réseaux, Linux et un langage comme Python. Entraîne-toi sur des plateformes prévues pour cela, comme Root-Me, TryHackMe ou Hack The Box, ou sur tes propres machines."]
    ]
  }
}];
