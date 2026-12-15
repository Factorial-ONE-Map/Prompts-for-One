/* ONE en casos reales · textos en fr. */
window.PC = {
 "ui": {
  "nav": "Cas réels",
  "title": "Ce que ONE sait faire, vu en action",
  "sub": "Des exemples de ONE en action, entre cas réels avec des clients et démos conçues par l'équipe. Chaque fiche comprend le contexte, une vidéo et, quand il y en a un, le prompt à réutiliser dans vos démos.",
  "live": "Disponible",
  "lCase": "Le cas",
  "lHow": "Comment ça marche",
  "lWhy": "Pourquoi ça marche",
  "lAsked": "Ce que demandait le client",
  "lWow": "Effet waouh",
  "lWho": "Pour qui ça marche",
  "lResult": "Le résultat",
  "lPain": "Le problème",
  "lDoes": "Ce qu'il fait",
  "lCredits": "Crédits",
  "copy": "Copier le prompt",
  "copied": "Copié",
  "soon": "Vidéo à venir",
  "soonSub": "L'enregistrement de ce cas sera ajouté ici.",
  "previewCap": "La vue construite par ONE, avec des données d'exemple et en allemand, comme dans le cas d'origine. Survolez les barres pour voir le nom du poste et le site.",
  "one": "1 cas",
  "many": "{n} cas",
  "watch": "Voir la vidéo",
  "opensIn": "S'ouvre dans {src}, avec votre compte Factorial.",
  "fromMin": "À partir de la minute {t}."
 },
 "areas": {
  "it": "IT",
  "mgr": "Managers",
  "everyone": "Pour tous",
  "finance": "Finance",
  "exec": "Direction",
  "hr": "RH",
  "hrit": "RH + IT",
  "ops": "Opérations"
 },
 "items": {
  "cash-flow": {
   "title": "Prévision de trésorerie qui se met à jour toute seule",
   "context": "Donner à la finance une vue prospective de la trésorerie, construite à partir des paiements et des encaissements que l'entreprise gère déjà dans Factorial.",
   "steps": [
    "Connectez les comptes bancaires via l'open banking dans Treasury et programmez les paiements habituels : factures fournisseurs, notes de frais, avances sur salaire et paie.",
    "Demandez à ONE une prévision de trésorerie pour les prochaines semaines.",
    "Affichez-la sous forme de tableau de prévision avec décaissements, encaissements et solde final pour chaque date, toujours à jour."
   ],
   "wow": "Le tableur de trésorerie tenu à la main devient une prévision qui sort directement du système que l'entreprise utilise déjà.",
   "who": "DAF, responsables financiers et contrôleurs de gestion. Ventes pilotées par la finance où il faut montrer la valeur sur tout le périmètre financier, et pas module par module. Entreprises qui gèrent leurs paiements dans Factorial mais prévoient leur trésorerie dans Excel.",
   "promptLabel": "Prompt complet (en anglais)",
   "promptMeta": "Le prompt d'origine est en anglais. ONE répond dans la langue du client.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Tableau de bord de direction pour DG et DAF",
   "context": "Un tableau de bord pour le comité exécutif ou le conseil d'administration. Il couvre le recrutement, le turnover, l'absentéisme, le plan d'effectifs et l'imputation des coûts, et signale les points que la direction doit discuter.",
   "why": [
    "Il s'ouvre sur les objectifs de ROI, pas sur les fonctionnalités.",
    "Il sépare les bénéfices attendus des résultats mesurés.",
    "Il montre la projection salariale 2027 avec les embauches proratisées selon le mois d'arrivée.",
    "Il signale les données manquantes au lieu de les cacher, ce qui crée la confiance avec les équipes financières."
   ],
   "wow": "Un tableau de bord pour la réunion de direction, créé à partir d'une seule demande et honnête sur les données qui manquent.",
   "who": "Démos avec des DG et des DAF, surtout quand il faut parler de ROI et de budget.",
   "promptLabel": "Prompt complet en français",
   "promptMeta": "Remplacez [Client], les objectifs de ROI, le pourcentage d'augmentation et les plages de dates selon le client. Le prompt est dans la langue choisie sur cette page.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Crée un tableau de bord de direction pour [Client], avec tous les titres et explications en français. Place en premier les objectifs de ROI : intégration des acquisitions, exigences de qualification des clients, optimisation des coûts et autonomie des managers. Distingue les bénéfices attendus des résultats mesurés.\n\nInclus des projections salariales 2027 en utilisant à la fois la base salariale individuelle et la base du récapitulatif du plan, en affichant séparément tout écart. Applique une augmentation de 3 % aux salaires existants à partir du 1er janvier 2027 et proratise les recrutements prévus selon leur mois d'arrivée, sans appliquer d'augmentation supplémentaire aux nouveaux salaires.\n\nAffiche des cartes KPI, des barres empilées par composante de coût, les coûts de recrutement par poste, les dépenses mensuelles prévues, un calendrier des recrutements et un tableau de synthèse pour la direction. Ajoute l'effectif, les ETP, les entrées, les sorties et le turnover mensuel de janvier à octobre 2026, ainsi que les données disponibles d'absentéisme et d'heures pointées par rapport aux heures prévues.\n\nSignale clairement les validations de recrutement en attente, les données manquantes, les écarts de population, les doubles comptages possibles liés aux remplacements, ainsi que les cotisations patronales, primes, budgets, économies et périmètre du groupe non vérifiés. Ne traite jamais les valeurs inconnues comme zéro ni la présence comme de la productivité.\n\nAffiche l'évolution mois par mois de l'absentéisme et du turnover de janvier à octobre 2026, avec des courbes séparées et un tableau détaillé par mois.\n\nTurnover : sorties ÷ moyenne de l'effectif de début et de fin de mois × 100. Affiche les entrées, les sorties, le dénominateur et les variations mensuelles en points de pourcentage.\n\nAbsentéisme : heures d'absentéisme validées ÷ heures prévues pour les mêmes jours-salarié × 100. Distingue l'absentéisme du total des absences, en expliquant explicitement les catégories de congés exclues.\n\nAffiche pour chaque mois les effectifs/heures sous-jacents, la couverture de la population et les données manquantes. Représente les mois indisponibles comme des trous, et non comme des zéros, et ne relie pas les courbes à travers les mois manquants.\n\nCompare les taux calculés de façon indépendante aux taux déclarés et signale les écarts. Ne fais pas la moyenne des pourcentages mensuels pour obtenir un taux sur la période.\n\nGarde la présence séparée de la productivité, conserve les deux projections salariales et les alertes existantes, et garde tous les titres et explications en français."
  },
  "assenze-malattia": {
   "title": "Suivi des absences pour maladie",
   "context": "Automatiser le suivi des absences pour maladie, des seuils et des rapports récurrents.",
   "steps": [
    "Configurez les types d'absence pour maladie, les seuils et les destinataires.",
    "Demandez à ONE de résumer les absences pour maladie approuvées et de regrouper les personnes par durée.",
    "Time Off récupère les absences approuvées et calcule les jours et les occurrences.",
    "Analytics et Routines affichent le résultat sous forme de tableau ou de tableau de bord qui s'actualise automatiquement."
   ],
   "wow": "Le suivi manuel sur un bloc-notes devient une vue des absences toujours à jour.",
   "who": "Administrateurs RH et People Ops en phase avancée d'évaluation. Répond à l'objection « nous suivons à la main des règles complexes sur les arrêts maladie ». Secteurs avec des effectifs complexes.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Régularisation des compteurs directement depuis le bulletin de paie",
   "context": "Avant, les régularisations des compteurs d'absences se faisaient à la main ou avec un modèle Excel. Désormais, ONE les déduit du dernier bulletin de paie de chaque salarié.",
   "steps": [
    "Importez les bulletins de paie dans la section Documents dédiée.",
    "Demandez à ONE de lire le dernier bulletin de chaque salarié et de faire les régularisations.",
    "ONE tient compte des spécificités du cas : la période du cycle, la conversion entre heures et jours et d'autres détails.",
    "Les compteurs de Factorial affichent les mêmes valeurs que le dernier bulletin de paie."
   ],
   "wow": "En quelques étapes, les compteurs correspondent au dernier bulletin de paie, sans modèle et sans régularisation manuelle.",
   "who": "Équipes RH et paie qui alignent les soldes de congés et d'absences sur le bulletin de paie, notamment lors d'une migration vers Factorial ou après une clôture mensuelle.",
   "promptLabel": "Prompt",
   "promptMeta": "Formulation courte. Adaptez la période et le groupe de salariés au client.",
   "mods": [
    "ONE",
    "Absences",
    "Documents"
   ],
   "prompt": "Lis le dernier bulletin de paie de chaque salarié et fais les régularisations des compteurs d'absences, afin que les soldes de Factorial correspondent à ceux du bulletin."
  },
  "documenti-disciplinari": {
   "title": "Documents disciplinaires en quelques secondes",
   "context": "Créer en un instant n'importe quel document de sanction, prêt pour la signature du salarié.",
   "steps": [
    "Demandez à ONE d'émettre un avertissement écrit au salarié indiqué pour ne pas s'être présenté au travail à l'heure prévue.",
    "Le document est prêt à être envoyé au salarié pour signature."
   ],
   "wow": "Pas besoin de documents différents pour chaque salarié ni de signatures sur papier, et on gagne tout le temps que cela demande.",
   "who": "Responsables RH et People Ops qui gèrent avertissements et sanctions avec des modèles et des signatures sur papier.",
   "mods": [
    "ONE",
    "Création de documents"
   ]
  },
  "onboarding-routine": {
   "title": "Intégration des nouveaux arrivants chaque lundi, en pilote automatique",
   "context": "Une Routine hebdomadaire repère les nouvelles recrues de la semaine suivante, lance leur onboarding et attribue à chacune un ordinateur portable du stock IT.",
   "steps": [
    "Préparez les nouvelles recrues à venir, un modèle de processus d'onboarding et des ordinateurs portables en stock.",
    "Demandez à ONE : « Chaque lundi à 9 h 00, prépare les nouvelles recrues de la semaine prochaine : lance leur onboarding et attribue à chacune un portable du stock. » ONE vérifie qu'il peut le faire, affiche un aperçu et vous confirmez une seule fois.",
    "Le processus d'onboarding de chaque recrue démarre, avec les premières tâches déjà prêtes. ONE indique qui il a préparé et envoie le même récapitulatif par e-mail.",
    "Dans IT Inventory, chaque recrue a un portable attribué, prêt pour le premier jour."
   ],
   "wow": "La Routine ne se contente pas de faire un rapport. Chaque lundi, elle lance l'onboarding et distribue les portables toute seule.",
   "who": "People Ops et responsables IT d'entreprises qui recrutent chaque semaine. Répond à « l'onboarding se perd entre les RH et l'IT et le premier jour commence par l'attente ». Scale-ups, tech, retail et hôtellerie avec des recrutements réguliers.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Vue des plannings regroupée par sous-équipe",
   "context": "Un client voulait voir les affectations de postes en un coup d'œil, avec une vue que Shift Planning ne propose pas. La vue a été construite en direct avec ONE sous forme d'artifact.",
   "asked": [
    "Tous les salariés de l'équipe, sous-équipes comprises, regroupés par sous-équipe.",
    "Chaque sous-équipe a sa propre couleur.",
    "Les affectations hebdomadaires sont des barres. Les jours consécutifs avec le même poste forment une seule barre avec l'heure de début et de fin.",
    "Compacte : une semaine, toutes les sous-équipes sur une seule page."
   ],
   "wow": "Une vue que le produit n'a pas, créée en direct pendant l'échange avec le client.",
   "who": "Entreprises dont les équipes sont organisées en sous-équipes avec des plannings hebdomadaires, par exemple le retail et la vente.",
   "note": "Il s'agit d'une solution de contournement. La vue compacte de Shift Planning filtre par équipe et sous-équipe mais ne regroupe pas les salariés par sous-équipe avec des couleurs distinctes. L'artifact comble ce manque.",
   "promptLabel": "Premier prompt (traduit de l'original)",
   "promptMeta": "Après le premier prompt, ONE pose une question de clarification. Le cas complet comprend plusieurs étapes.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Crée un aperçu de tous les salariés de l'équipe Retail et Ventes, sous-équipes comprises, triés par sous-équipe. Marque chaque sous-équipe d'une couleur propre. Je veux aussi voir l'aperçu hebdomadaire des affectations sous forme de barres. Les jours consécutifs avec le même poste peuvent être dessinés comme une seule barre sur plusieurs jours, avec l'heure de début et de fin."
  },
  "offsite": {
   "title": "Organiser un séminaire d'équipe à partir d'un seul prompt",
   "context": "ONE consulte les absences enregistrées de l'équipe, respecte le budget, cherche hôtels et restaurants sur le web et livre un plan finalisé en PDF, le tout dans Factorial et avec les permissions de la personne qui le demande.",
   "why": [
    "Contexte d'entreprise : il lit les absences réelles de l'équipe, ce qu'une IA générique ne peut pas faire.",
    "Web et données internes ensemble : informations à jour sur les hôtels et restaurants, combinées aux données de Factorial.",
    "Un travail abouti, pas une réponse de chat : un PDF à envoyer directement à l'équipe.",
    "Relié aux autres produits : le dîner et les déplacements passent par Expenses."
   ],
   "who": "Managers et équipes Office et People. C'est une tâche lourde : elle nécessite l'offre Plus ou Max.",
   "promptLabel": "Prompt complet (en anglais)",
   "promptMeta": "Le prompt d'origine est en anglais. ONE répond dans la langue de l'utilisateur. Adaptez la destination, l'équipe, les dates et le budget au client.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Créer une formation de A à Z",
   "context": "ONE construit une formation complète, avec sa structure et ses contenus, prête à être assignée à l'équipe.",
   "who": "RH, L&D et responsables de la formation. C'est une tâche lourde : elle nécessite l'offre Plus ou Max.",
   "promptLabel": "Prompt",
   "promptMeta": "Changez le sujet et la durée selon le client.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Crée une formation d'onboarding de 30 minutes sur notre politique de dépenses pour les nouvelles recrues."
  },
  "creare-ticket": {
   "title": "Ouvrir un ticket en parlant à ONE",
   "context": "Le salarié décrit le problème avec ses propres mots et ONE ouvre le ticket. Avec l'agent Ticket resolver, le ticket peut même se résoudre tout seul.",
   "who": "Tous les salariés.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemple de demande d'un salarié.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "J'ai besoin d'un accès à Power BI, ouvre un ticket à l'IT."
  },
  "creare-analisi": {
   "title": "Créer une analyse à partir des données de l'entreprise",
   "context": "Posez une question sur les données de l'entreprise et obtenez le graphique ou le tableau de bord. Vous pouvez l'enregistrer et changer les dates quand vous voulez, sans consommer d'usage.",
   "who": "Managers, RH, Finance et direction.",
   "promptLabel": "Prompt",
   "promptMeta": "Changez la métrique et la période selon le client.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Montre-moi les heures supplémentaires par équipe sur les 3 derniers mois."
  },
  "creare-pdf": {
   "title": "Créer un PDF ou une image",
   "context": "Images, documents, présentations et PDF, de zéro ou sur les modèles de l'entreprise.",
   "who": "Tout le monde.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemple : un PDF avec toutes les politiques de l'entreprise.",
   "mods": [
    "ONE",
    "Documents"
   ],
   "prompt": "Crée un PDF avec toutes les politiques de mon entreprise."
  },
  "creare-routine": {
   "title": "Une routine qui envoie le rapport chaque semaine",
   "context": "Vous définissez un prompt une fois et ONE l'exécute chaque jour ou chaque semaine : il envoie des rapports et des alertes et peut aussi effectuer des actions.",
   "who": "Managers.",
   "note": "Une routine utilise le quota personnel de la personne qui l'a créée, pas le pool de crédits de l'entreprise, et consomme à chaque exécution.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemple : les pointages manquants de l'équipe la semaine précédente.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Chaque lundi à 9 h 00, envoie-moi les pointages manquants de la semaine dernière pour mon équipe."
  },
  "domanda-web": {
   "title": "Une question sur le web, combinée aux données de l'entreprise",
   "context": "Des informations actuelles issues d'internet, avec les sources citées, combinées aux données de l'entreprise quand c'est utile.",
   "who": "Tout le monde.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemple : les prévisions météo de Barcelone et la présence prévue de l'équipe au bureau.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Consulte les prévisions météo de Barcelone pour les sept prochains jours et compare-les à la présence prévue de mon équipe au bureau. Recommande-moi le meilleur jour pour un déjeuner en terrasse, en privilégiant un temps agréable et sec et le jour où le moins de personnes sont absentes. Inclus les prévisions et la présence prévue pour le jour de travail que tu recommandes."
  },
  "creare-spesa": {
   "title": "Créer une note de frais à partir d'un reçu",
   "context": "Vous importez le reçu et ONE crée la dépense à votre place, sans formulaire à remplir.",
   "who": "Salariés qui voyagent ou engagent des dépenses.",
   "promptLabel": "Prompt",
   "promptMeta": "Joignez la photo ou le fichier du reçu à la demande.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Voici mon reçu de taxi de la visite client d'hier, crée la dépense."
  },
  "pay-gap": {
   "title": "Écart de rémunération entre femmes et hommes par poste",
   "context": "ONE analyse l'écart de rémunération par poste et ancienneté à partir des données salariales et montre où se concentrent les différences.",
   "steps": [
    "Demandez à ONE d'analyser l'écart de rémunération de l'entreprise.",
    "ONE affiche l'écart global, puis l'écart par poste.",
    "Demandez une analyse approfondie, à poste, niveau, temps de travail et ancienneté équivalents.",
    "ONE signale les écarts salariaux qui méritent un examen plus poussé."
   ],
   "wow": "On voit où se concentrent les différences, au lieu de s'arrêter à la moyenne.",
   "who": "RH et direction.",
   "promptLabel": "Prompt",
   "promptMeta": "Le second prompt est la demande d'analyse approfondie.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Analyse l'écart de rémunération dans mon entreprise.\n\nFais ensuite une analyse approfondie, en comparant les mêmes postes et niveaux, le temps de travail et l'ancienneté."
  },
  "ag-ats-chiamate": {
   "title": "ATS : appels de présélection par l'IA",
   "pain": "Faible taux de contact et heures de recruteurs consacrées aux premiers appels.",
   "does": "Appelle les candidats, les présélectionne et teste leurs compétences linguistiques, en plusieurs langues.",
   "credits": "20 crédits par appel",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS : notes et transcriptions des entretiens",
   "pain": "Les notes se perdent après les entretiens.",
   "does": "Recueille les notes et les transcriptions des entretiens directement dans l'ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver : les tickets se résolvent tout seuls",
   "pain": "Demandes IT et RH répétitives.",
   "does": "Analyse la demande, vérifie l'inventaire et exécute le plan en un clic.",
   "credits": "10 crédits",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Agent de politique de dépenses : chaque dépense vérifiée",
   "pain": "La finance contrôle chaque reçu à la main.",
   "does": "Vérifie chaque dépense par rapport à une politique écrite en langage naturel, avant l'approbation.",
   "credits": "2 crédits",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Pointages manquants : repérés et traités",
   "pain": "Les pointages manquants ne sont découverts qu'au moment de la paie.",
   "does": "Repère et résout les incohérences selon la politique, par exemple en approuvant automatiquement les heures supplémentaires de moins de 30 minutes.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Remplacement de postes : appels au personnel disponible",
   "pain": "Les postes à pourvoir se comblent à la main, par téléphone.",
   "does": "Appelle le personnel disponible selon les règles de l'entreprise.",
   "credits": "50 crédits",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
