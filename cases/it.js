/* ONE en casos reales · textos en it. */
window.PC = {
 "ui": {
  "nav": "Casi reali",
  "title": "Cosa sa fare ONE, visto in azione",
  "sub": "Esempi di ONE in azione, tra casi reali con clienti e demo costruite dal team. Ogni scheda ha il contesto, un video e, quando c'è, il prompt da riusare nelle tue demo.",
  "live": "Disponibile",
  "lCase": "Il caso",
  "lHow": "Come funziona",
  "lWhy": "Perché funziona",
  "lAsked": "Cosa chiedeva il cliente",
  "lWow": "Effetto wow",
  "lWho": "Per chi funziona",
  "lResult": "Il risultato",
  "lPain": "Il problema",
  "lDoes": "Cosa fa",
  "lCredits": "Crediti",
  "copy": "Copia il prompt",
  "copied": "Copiato",
  "soon": "Video in arrivo",
  "soonSub": "La registrazione di questo caso verrà aggiunta qui.",
  "previewCap": "La vista costruita da ONE, con dati di esempio e in tedesco come nel caso originale. Passa il mouse sulle barre per vedere nome del turno e sede.",
  "one": "1 caso",
  "many": "{n} casi",
  "watch": "Guarda il video",
  "opensIn": "Si apre in {src}, con il tuo account Factorial.",
  "fromMin": "Dal minuto {t}."
 },
 "areas": {
  "it": "IT",
  "mgr": "Manager",
  "everyone": "Per tutti",
  "finance": "Finance",
  "exec": "Direzione",
  "hr": "HR",
  "hrit": "HR + IT",
  "ops": "Operations"
 },
 "items": {
  "cash-flow": {
   "title": "Previsione di cassa che si aggiorna da sola",
   "context": "Dare alla finanza una vista in avanti sulla cassa, costruita con i pagamenti e gli incassi che l'azienda già gestisce in Factorial.",
   "steps": [
    "Collega i conti bancari con l'open banking in Treasury e programma i pagamenti abituali: fatture fornitori, rimborsi spese, anticipi di stipendio e payroll.",
    "Chiedi a ONE una previsione di cassa per le prossime settimane.",
    "Mostrala come tabella di previsione con uscite, entrate e saldo finale per ogni data, sempre aggiornata."
   ],
   "wow": "Il foglio di cassa tenuto a mano diventa una previsione che esce direttamente dal sistema che l'azienda usa già.",
   "who": "CFO, finance manager e controller. Trattative guidate dalla finanza in cui serve mostrare valore su tutto il dominio finance, non modulo per modulo. Aziende che gestiscono i pagamenti in Factorial ma prevedono la cassa in Excel.",
   "promptLabel": "Prompt completo (in inglese)",
   "promptMeta": "Il prompt originale è in inglese. ONE risponde nella lingua del cliente.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Dashboard direzionale per CEO e CFO",
   "context": "Un cruscotto per il comitato esecutivo o il consiglio di amministrazione. Copre selezione, turnover, assenteismo, piano organico e attribuzione dei costi, e segnala i punti su cui la direzione deve discutere.",
   "why": [
    "Apre con gli obiettivi di ROI, non con le funzioni.",
    "Separa i benefici attesi dai risultati misurati.",
    "Mostra la proiezione salariale 2027 con le assunzioni riproporzionate per mese di ingresso.",
    "Segnala i dati mancanti invece di nasconderli, e così crea fiducia con chi lavora in finanza."
   ],
   "wow": "Un cruscotto da riunione di direzione, costruito da una sola richiesta e onesto sui dati che mancano.",
   "who": "Demo con CEO e CFO, in particolare quando serve discutere ROI e budget.",
   "promptLabel": "Prompt completo in italiano",
   "promptMeta": "Sostituisci [Client], gli obiettivi di ROI, la percentuale di aumento e gli intervalli di date in base al cliente. Il prompt è nella lingua scelta in questa pagina.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Crea un dashboard direzionale per [Client], con tutti i titoli e le spiegazioni in italiano. Metti al primo posto gli obiettivi di ROI: integrazione delle acquisizioni, requisiti di qualificazione richiesti dai clienti, ottimizzazione dei costi e autonomia dei responsabili. Distingui i benefici attesi dai risultati misurati.\n\nIncludi proiezioni salariali per il 2027 basate sia sui dati salariali individuali sia sul riepilogo del piano, mostrando separatamente eventuali discrepanze. Applica un aumento del 3% agli stipendi esistenti dal 1° gennaio 2027 e riproporziona le assunzioni previste in base al mese di ingresso, senza applicare un ulteriore aumento ai nuovi stipendi.\n\nMostra schede KPI, barre impilate dei componenti di costo, costi per posizione, spesa mensile prevista, calendario delle assunzioni e tabella di sintesi direzionale. Aggiungi organico, equivalenti a tempo pieno, ingressi, uscite e turnover mensile da gennaio a ottobre 2026, oltre ai dati disponibili su assenteismo e ore registrate rispetto a quelle previste.\n\nEvidenzia approvazioni delle assunzioni in sospeso, dati mancanti, differenze di popolazione, possibili doppi conteggi nelle sostituzioni e contributi datoriali, premi, budget, risparmi e perimetro del gruppo non verificati. Non considerare mai i valori sconosciuti come zero né la presenza come produttività.\n\nMostra l'andamento mese per mese di assenteismo e turnover da gennaio a ottobre 2026, con grafici a linee separati e una tabella di dettaglio mensile.\n\nTurnover: uscite ÷ media dell'organico iniziale e finale × 100. Mostra ingressi, uscite, il denominatore e le variazioni mensili in punti percentuali.\n\nAssenteismo: ore di assenteismo approvate ÷ ore previste per gli stessi giorni-dipendente × 100. Distingui l'assenteismo dal totale delle assenze, spiegando esplicitamente le categorie di congedo escluse.\n\nMostra per ogni mese i conteggi/le ore sottostanti, la copertura della popolazione e i dati mancanti. Rappresenta i mesi non disponibili come interruzioni, non come zero, e non collegare le linee attraverso i mesi mancanti.\n\nConfronta i tassi calcolati in modo indipendente con quelli riportati ed evidenzia le discrepanze. Non calcolare la media delle percentuali mensili per ottenere un tasso di periodo.\n\nMantieni la presenza separata dalla produttività, conserva entrambe le proiezioni salariali e gli avvisi esistenti, e mantieni tutti i titoli e le spiegazioni in italiano."
  },
  "assenze-malattia": {
   "title": "Monitoraggio delle assenze per malattia",
   "context": "Automatizzare il controllo delle assenze per malattia, delle soglie e dei report ricorrenti.",
   "steps": [
    "Configura i tipi di assenza per malattia, le soglie e i destinatari.",
    "Chiedi a ONE di riepilogare le assenze per malattia approvate e di raggruppare le persone per durata.",
    "Time Off recupera le assenze approvate e calcola giorni e occorrenze.",
    "Analytics e Routines mostrano il risultato come tabella o dashboard che si aggiorna in automatico."
   ],
   "wow": "Il tracciamento manuale su un blocco note diventa una vista sulle assenze sempre aggiornata.",
   "who": "Amministratori HR e People Ops in fase avanzata di valutazione. Risponde all'obiezione “tracciamo a mano regole complesse sulle malattie”. Settori con forza lavoro complessa.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Rettifiche dei contatori direttamente dalla busta paga",
   "context": "Prima le rettifiche dei contatori delle assenze si facevano a mano o con un template Excel. Ora ONE le ricava dall'ultima busta paga di ogni dipendente.",
   "steps": [
    "Carica le buste paga nella sezione Documenti dedicata.",
    "Chiedi a ONE di leggere l'ultima busta paga di ogni dipendente e di fare le rettifiche.",
    "ONE tiene conto delle specificità del caso: il periodo del ciclo, la conversione tra ore e giorni e altri accorgimenti.",
    "I contatori di Factorial hanno gli stessi valori dell'ultima busta paga."
   ],
   "wow": "In pochi passi i contatori hanno lo stesso valore dell'ultima busta paga, senza template e senza rettifiche a mano.",
   "who": "Team HR e payroll che allineano saldi di ferie e permessi con la busta paga, in particolare durante una migrazione a Factorial o dopo una chiusura mensile.",
   "promptLabel": "Prompt",
   "promptMeta": "Formulazione sintetica. Adatta il periodo e il gruppo di dipendenti al cliente.",
   "mods": [
    "ONE",
    "Assenze",
    "Documenti"
   ],
   "prompt": "Leggi l'ultima busta paga di ogni dipendente e fai le rettifiche dei contatori delle assenze, così che i saldi di Factorial coincidano con quelli della busta paga."
  },
  "documenti-disciplinari": {
   "title": "Documenti disciplinari in pochi secondi",
   "context": "Creare in un attimo qualsiasi documento di sanzione, pronto per la firma del dipendente.",
   "steps": [
    "Chiedi a ONE di emettere un richiamo scritto al dipendente indicato per non essersi presentato al lavoro all'orario previsto.",
    "Il documento è pronto per essere inviato al dipendente per la firma."
   ],
   "wow": "Non servono documenti diversi per ogni dipendente né firme su carta, e si risparmia tutto il tempo che richiedono.",
   "who": "Responsabili HR e People Ops che gestiscono richiami e sanzioni con modelli e firme su carta.",
   "mods": [
    "ONE",
    "Creazione documenti"
   ]
  },
  "onboarding-routine": {
   "title": "Onboarding dei nuovi assunti ogni lunedì, in automatico",
   "context": "Una Routine settimanale trova i nuovi assunti della settimana successiva, avvia il loro onboarding e assegna a ciascuno un portatile dal magazzino IT.",
   "steps": [
    "Prepara i nuovi assunti in arrivo, un modello di processo di onboarding e i portatili in magazzino.",
    "Chiedi a ONE: “Ogni lunedì alle 9:00 prepara i nuovi assunti della prossima settimana: avvia il loro onboarding e assegna a ciascuno un portatile dal magazzino”. ONE verifica di poterlo fare, mostra un'anteprima e tu confermi una volta sola.",
    "Parte il processo di onboarding di ogni nuovo assunto, con le prime attività già pronte. ONE riporta chi ha preparato e invia lo stesso riepilogo per email.",
    "In IT Inventory ogni nuovo assunto ha un portatile assegnato, pronto per il primo giorno."
   ],
   "wow": "La Routine non si limita a fare un report. Ogni lunedì avvia l'onboarding e consegna i portatili da sola.",
   "who": "People Ops e responsabili IT di aziende che assumono ogni settimana. Risponde a “l'onboarding si perde tra HR e IT e il primo giorno inizia con l'attesa”. Scale-up, tech, retail e hospitality con assunzioni costanti.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Vista turni raggruppata per sotto-team",
   "context": "Un cliente voleva vedere le assegnazioni dei turni a colpo d'occhio, con una vista che Shift Planning non offre. La vista è stata costruita in diretta con ONE come artifact.",
   "asked": [
    "Tutti i dipendenti del team, compresi i sotto-team, raggruppati per sotto-team.",
    "Ogni sotto-team ha il suo colore.",
    "Le assegnazioni settimanali sono barre. I giorni consecutivi con lo stesso turno formano un'unica barra con orario di inizio e fine.",
    "Compatta: una settimana, tutti i sotto-team in una sola pagina."
   ],
   "wow": "Una vista che il prodotto non ha, creata in diretta durante la conversazione con il cliente.",
   "who": "Aziende con team articolati in sotto-team e turni settimanali, per esempio retail e vendite.",
   "note": "Questa è una soluzione alternativa. La vista compatta di Shift Planning filtra per team e sotto-team ma non raggruppa i dipendenti per sotto-team con colori distinti. L'artifact copre questo vuoto.",
   "promptLabel": "Primo prompt (tradotto dall'originale)",
   "promptMeta": "Dopo il primo prompt ONE pone una domanda di chiarimento. Il caso completo usa più passaggi.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Crea una panoramica di tutti i dipendenti del team Retail e Vendite, compresi tutti i sotto-team, ordinati per sotto-team. Contrassegna ogni sotto-team con un colore proprio. Voglio anche vedere la panoramica settimanale delle assegnazioni come barre. I giorni consecutivi con lo stesso turno possono essere disegnati come un'unica barra su più giorni, con orario di inizio e fine."
  },
  "offsite": {
   "title": "Pianificare un offsite con il team, da un solo prompt",
   "context": "ONE controlla le assenze registrate del team, rispetta il budget, cerca hotel e ristoranti sul web e consegna un piano finito in PDF, tutto dentro Factorial e con i permessi di chi lo chiede.",
   "why": [
    "Contesto aziendale: legge le assenze reali del team, cosa che un'AI generica non può fare.",
    "Web e dati interni insieme: informazioni aggiornate su hotel e ristoranti, combinate con i dati di Factorial.",
    "Lavoro finito, non una risposta in chat: un PDF da inviare subito al team.",
    "Collegato agli altri prodotti: cena e viaggi passano da Expenses."
   ],
   "who": "Manager e team Office e People. È un'attività impegnativa: richiede il piano Plus o Max.",
   "promptLabel": "Prompt completo (in inglese)",
   "promptMeta": "Il prompt originale è in inglese. ONE risponde nella lingua dell'utente. Adatta destinazione, team, date e budget al cliente.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Creare un training da zero",
   "context": "ONE costruisce un training completo, con struttura e contenuti, pronto da assegnare al team.",
   "who": "HR, L&D e responsabili della formazione. È un'attività impegnativa: richiede il piano Plus o Max.",
   "promptLabel": "Prompt",
   "promptMeta": "Cambia argomento e durata in base al cliente.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Crea un training di onboarding di 30 minuti sulla nostra policy spese per i nuovi assunti."
  },
  "creare-ticket": {
   "title": "Aprire un ticket parlando con ONE",
   "context": "Il dipendente descrive il problema con parole sue e ONE apre il ticket. Con l'agente Ticket resolver il ticket può anche risolversi da solo.",
   "who": "Ogni dipendente.",
   "promptLabel": "Prompt",
   "promptMeta": "Esempio di richiesta di un dipendente.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "Mi serve l'accesso a Power BI, apri un ticket all'IT."
  },
  "creare-analisi": {
   "title": "Creare un'analisi dai dati dell'azienda",
   "context": "Fai una domanda sui dati dell'azienda e ottieni il grafico o la dashboard. Puoi salvarla e cambiare le date quando vuoi, senza consumare utilizzo.",
   "who": "Manager, HR, Finance e direzione.",
   "promptLabel": "Prompt",
   "promptMeta": "Cambia metrica e periodo in base al cliente.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Mostrami le ore di straordinario per team negli ultimi 3 mesi."
  },
  "creare-pdf": {
   "title": "Creare un PDF o un'immagine",
   "context": "Immagini, documenti, presentazioni e PDF, da zero o sui template dell'azienda.",
   "who": "Tutti.",
   "promptLabel": "Prompt",
   "promptMeta": "Esempio: un PDF con tutte le policy dell'azienda.",
   "mods": [
    "ONE",
    "Documenti"
   ],
   "prompt": "Crea un PDF con tutte le policy che ho nella mia azienda."
  },
  "creare-routine": {
   "title": "Una routine che invia il report ogni settimana",
   "context": "Imposti un prompt una volta e ONE lo esegue ogni giorno o ogni settimana: invia report e avvisi e può anche compiere azioni.",
   "who": "Manager.",
   "note": "Una routine usa il consumo personale di chi l'ha creata, non il pool di crediti dell'azienda, e consuma a ogni esecuzione.",
   "promptLabel": "Prompt",
   "promptMeta": "Esempio: le timbrature mancanti del team della settimana precedente.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Ogni lunedì alle 9:00 inviami le timbrature mancanti della settimana scorsa per il mio team."
  },
  "domanda-web": {
   "title": "Una domanda sul web, combinata con i dati dell'azienda",
   "context": "Informazioni aggiornate da internet con le fonti citate, combinate con i dati dell'azienda quando servono.",
   "who": "Tutti.",
   "promptLabel": "Prompt",
   "promptMeta": "Esempio: previsioni meteo a Barcellona e presenze previste in ufficio del team.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Controlla le previsioni meteo di Barcellona per i prossimi sette giorni e confrontale con le presenze in ufficio previste per il mio team. Consigliami il giorno migliore per un pranzo in terrazza, privilegiando tempo gradevole e asciutto e il giorno in cui è assente il minor numero di persone. Includi previsioni e presenze previste per il giorno di lavoro che consigli."
  },
  "creare-spesa": {
   "title": "Creare una spesa da una ricevuta",
   "context": "Carichi la ricevuta e ONE crea la spesa al posto tuo, senza moduli da compilare.",
   "who": "Dipendenti che viaggiano o sostengono spese.",
   "promptLabel": "Prompt",
   "promptMeta": "Allega la foto o il file della ricevuta alla richiesta.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Ecco la ricevuta del taxi di ieri per la visita al cliente, crea la spesa."
  },
  "pay-gap": {
   "title": "Divario retributivo di genere per ruolo",
   "context": "ONE analizza il divario retributivo per ruolo e anzianità a partire dai dati salariali e mostra dove sono concentrate le differenze.",
   "steps": [
    "Chiedi a ONE di analizzare il divario retributivo dell'azienda.",
    "ONE mostra il divario complessivo e poi quello per ruolo.",
    "Chiedi un'analisi approfondita, a parità di posizione, livello, ore di lavoro e anzianità.",
    "ONE segnala le discrepanze salariali che richiedono un approfondimento."
   ],
   "wow": "Si vede dove sono concentrate le differenze, invece di fermarsi alla media.",
   "who": "HR e direzione.",
   "promptLabel": "Prompt",
   "promptMeta": "Il secondo prompt è la richiesta di approfondimento.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Analizza il divario retributivo nella mia azienda.\n\nPoi fai un'analisi approfondita, confrontando le stesse posizioni e livelli, le ore di lavoro e l'anzianità."
  },
  "ag-ats-chiamate": {
   "title": "ATS: chiamate di screening con l'AI",
   "pain": "Basso tasso di contatto e ore dei recruiter spese nelle prime chiamate.",
   "does": "Chiama i candidati, li sottopone a uno screening e verifica le loro competenze linguistiche, in più lingue.",
   "credits": "20 crediti a chiamata",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: appunti e trascrizioni dei colloqui",
   "pain": "Gli appunti si perdono dopo i colloqui.",
   "does": "Raccoglie appunti e trascrizioni dei colloqui direttamente nell'ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: i ticket si risolvono da soli",
   "pain": "Richieste IT e HR ripetitive.",
   "does": "Analizza la richiesta, controlla l'inventario ed esegue il piano con un clic.",
   "credits": "10 crediti",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Policy spese: ogni spesa controllata",
   "pain": "Il team finance controlla ogni ricevuta a mano.",
   "does": "Controlla ogni spesa rispetto a una policy scritta in linguaggio naturale, prima dell'approvazione.",
   "credits": "2 crediti",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Timbrature mancanti: individuate e gestite",
   "pain": "Le timbrature mancanti si scoprono solo al momento della paga.",
   "does": "Individua e risolve le incongruenze secondo la policy, per esempio approvando in automatico gli straordinari sotto i 30 minuti.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Sostituzione turni: chiamate al personale disponibile",
   "pain": "I turni scoperti si coprono a mano, per telefono.",
   "does": "Chiama il personale disponibile in base alle regole dell'azienda.",
   "credits": "50 crediti",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
