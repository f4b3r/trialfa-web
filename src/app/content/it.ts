import { SiteContent } from './content.model';

export const IT: SiteContent = {
  nav: [
    { label: 'Servizi', fragment: 'servizi' },
    { label: 'Progetti', fragment: 'progetti' },
    { label: 'Prezzi', fragment: 'prezzi' },
    { label: 'Chi siamo', fragment: 'chi-siamo' },
  ],
  navCta: 'Prenota una call',
  hero: {
    title: 'Creiamo software su misura, qualunque sia la vostra esigenza',
    lead: 'Automazioni, gestionali, assistenti AI e siti web per piccole e medie aziende. Parlate direttamente con chi fa il lavoro, dalla prima call alla consegna.',
    primaryCta: 'Prenota una call di 30 minuti',
    secondaryCta: 'Vedi i prezzi',
    facts: [
      'Anni di gestionali, piattaforme e AI',
      'Prima call gratuita, 30 minuti',
      'Proposta scritta, a prezzo fisso dove il lavoro è definito',
    ],
  },
  showcase: {
    label: 'Cosa costruiamo',
    tabs: [
      {
        kind: 'automations',
        label: 'Automazioni',
        title: 'Ordini da WhatsApp, già nel gestionale',
        text: 'I messaggi dei clienti diventano ordini, senza ricopiarli a mano.',
        link: { label: 'Come funzionano le automazioni', path: '/', fragment: 'automazioni' },
      },
      {
        kind: 'software',
        label: 'Gestionali',
        title: 'Turni e presenze in una schermata',
        text: 'Al posto del foglio Excel condiviso: chi lavora, quando, e chi è in ferie.',
        link: { label: 'Come costruiamo i gestionali', path: '/', fragment: 'gestionali' },
      },
      {
        kind: 'assistant',
        label: 'Assistenti AI',
        title: 'Risposte prese dai vostri documenti',
        text: 'L’assistente risponde a clienti e colleghi e dice da dove ha preso la risposta.',
        link: { label: 'Cosa fa un assistente AI', path: '/', fragment: 'assistenti-ai' },
      },
      {
        kind: 'websites',
        label: 'Siti web',
        title: 'Siti veloci, accessibili, pronti per Google',
        text: 'Pagine che si leggono bene dal telefono e portano richieste di contatto.',
        link: { label: 'Prezzi e tempi dei siti', path: '/siti-web' },
      },
      {
        kind: 'accessibility',
        label: 'Accessibilità',
        title: 'Audit di accessibilità, con le correzioni',
        text: 'Cosa non funziona per chi usa tastiera o screen reader, e come si sistema.',
        link: { label: 'Com’è fatto l’audit', path: '/audit-accessibilita' },
      },
    ],
  },
  problem: {
    title: 'Quante ore passano in lavoro che potrebbe fare un programma?',
    paragraphs: [
      'Ordini ricopiati dalle mail al gestionale. Presenze raccolte su un foglio Excel e poi ricontrollate a mano. Le stesse domande dei clienti, ogni giorno. Report messi insieme il venerdì sera. Sono ore che non producono niente.',
      'Un software costruito sul vostro modo di lavorare, con l’AI dove serve, ve le restituisce: legge, ordina, calcola e avvisa. A voi restano le decisioni.',
    ],
    cta: 'Raccontateci un processo che vi fa perdere tempo',
    cardTitle: 'Cosa automatizziamo più spesso',
    items: [
      { text: 'Ordini che arrivano via mail o WhatsApp, portati nel gestionale', tag: 'AI' },
      { text: 'Presenze, turni e ferie del personale', tag: 'Gestionale' },
      { text: 'Preventivi e fatture a partire dai dati che avete già', tag: 'Automazione' },
      { text: 'Risposte alle domande frequenti di clienti e dipendenti', tag: 'AI' },
      { text: 'Report settimanali dai vostri fogli Excel', tag: 'Automazione' },
    ],
  },
  services: {
    title: 'Cosa facciamo',
    items: [
      {
        id: 'automazioni',
        title: 'Automazioni aziendali',
        text: 'Colleghiamo i programmi che già usate e togliamo i passaggi fatti a mano. Ogni automazione vi avvisa se qualcosa non torna.',
        examples: [
          'Ordini da mail o WhatsApp portati nel gestionale',
          'Documenti di trasporto e fatture letti e registrati',
          'Solleciti e report che partono da soli',
        ],
      },
      {
        id: 'gestionali',
        title: 'Gestionali e portali su misura',
        text: 'Applicazioni web per i processi che oggi vivono tra fogli Excel e mail, costruite sul vostro modo di lavorare.',
        examples: ['Personale, turni, presenze e ferie', 'Commesse, pratiche e ordini', 'Area riservata per clienti e fornitori'],
      },
      {
        id: 'assistenti-ai',
        title: 'Assistenti AI sui vostri dati',
        text: 'Un assistente che usa solo le vostre fonti e dice da dove prende ogni risposta.',
        examples: [
          'Risposte a clienti e dipendenti da manuali e listini',
          'Messaggi e moduli trasformati in dati ordinati',
          'Riassunti di documenti lunghi',
        ],
      },
      {
        id: 'siti-web',
        title: 'Siti web e restyling',
        text: 'Siti aziendali e landing page veloci da telefono, accessibili e pronti per Google e per le ricerche fatte con l’AI.',
        examples: ['Sito aziendale o landing page', 'Restyling senza perdere le pagine indicizzate', 'Modulo collegato al gestionale'],
        link: { label: 'Prezzi e tempi dei siti', path: '/siti-web' },
      },
      {
        id: 'accessibilita',
        title: 'Accessibilità dei siti',
        text: 'Verifichiamo il sito sulle WCAG 2.1 AA e correggiamo il codice, anche insieme alla vostra agenzia.',
        examples: ['Primo controllo gratuito', 'Audit completo con priorità', 'Monitoraggio dopo ogni rilascio'],
        link: { label: 'Com’è fatto l’audit', path: '/audit-accessibilita' },
      },
    ],
  },
  projects: {
    title: 'Alcuni progetti',
    intro: 'Alcuni esempi di cosa costruiamo: software che legge i dati al posto vostro, l’AI che toglie lavoro ripetitivo a una piccola attività e app che si usano dal telefono.',
    items: [
      {
        kind: 'portfolio',
        title: 'Portfolio reader: gli investimenti in una schermata',
        text: 'Si carica l’estratto del conto titoli scaricato dalla banca o dal broker, in formato Excel, e in pochi secondi il portafoglio è ricostruito. Da lì si segue l’andamento nel tempo, senza ricopiare niente a mano.',
        highlights: [
          'Importazione dell’estratto Excel del broker, senza inserimenti manuali',
          'Prezzo medio di carico, guadagni e perdite per titolo e in totale',
          'Ripartizione del portafoglio e andamento nel tempo',
          'Sezione AI che analizza il portafoglio e segnala concentrazioni, squilibri e possibili opportunità da valutare',
        ],
      },
      {
        kind: 'orders',
        title: 'Ordini da WhatsApp, direttamente in cucina',
        text: 'Pensate a una pizzeria che il venerdì sera riceve decine di ordini su WhatsApp. Un assistente AI legge ogni messaggio, capisce cosa è stato ordinato, con varianti e orario di ritiro, e lo trasforma in una comanda ordinata sullo schermo della cucina.',
        highlights: [
          'Capisce anche i messaggi scritti di fretta, con abbreviazioni e varianti',
          'Se manca qualcosa, come l’orario o l’indirizzo, lo chiede al cliente',
          'Calcola il totale e manda la conferma: nessun ordine sfugge',
          'Lo staff vede le comande in ordine di ritiro e conferma con un tocco',
        ],
      },
      {
        kind: 'expenses',
        title: 'Splitta: le spese condivise, divise senza fogli Excel',
        text: 'Due persone pagano le spese di casa con carte diverse. A fine mese caricano gli estratti conto scaricati dalla banca e l’app dice chi deve quanto all’altro, senza ricopiare un movimento.',
        highlights: [
          'Importazione degli estratti conto di carte e banche diverse, ognuna con il suo formato',
          'Ogni spesa si segna come condivisa o personale, con la sua categoria',
          'Riepilogo del mese: totali per categoria e saldo finale tra le due persone',
          'Dati condivisi e protetti da accesso, consultabili da entrambi su telefono e computer',
        ],
      },
      {
        kind: 'converter',
        title: 'Convertitore di valute che funziona anche senza rete',
        text: 'Un’app per il telefono, pensata per chi viaggia o lavora con l’estero. Si installa direttamente dal browser e converte tra 33 valute con i tassi aggiornati.',
        highlights: [
          'Si installa sul telefono dal browser, senza passare dagli store',
          'Tassi aggiornati in automatico, con l’ora dell’ultimo aggiornamento sempre in vista',
          'Senza rete usa gli ultimi tassi scaricati e lo dice chiaramente',
          'Ricorda le valute preferite e l’ultima coppia usata',
        ],
      },
    ],
  },
  process: {
    title: 'Come lavoriamo',
    steps: [
      { title: 'Call di 30 minuti', text: 'Ci raccontate il sito o il processo. È gratuita e senza impegno.' },
      { title: 'Proposta scritta', text: 'Entro 24 ore ricevete cosa facciamo, in quanto tempo e a che prezzo.' },
      { title: 'Lavoro', text: 'Vi aggiorniamo ogni settimana su cosa è fatto e cosa manca.' },
      { title: 'Consegna', text: 'Verifichiamo insieme il risultato. Codice e account restano intestati a voi.' },
    ],
  },
  pricing: {
    title: 'Prezzi',
    caption: 'Prezzi dei servizi, IVA esclusa',
    headers: ['Servizio', 'Prezzo'],
    rows: [
      { service: 'Prima call di 30 minuti', price: 'Gratuita' },
      {
        service: 'Automazione di un processo',
        detail: 'Un flusso completo: ad esempio ordini da mail o WhatsApp portati nel gestionale, o un report che si prepara da solo.',
        price: '800 – 3.000 €',
      },
      {
        service: 'Assistente AI sui vostri dati',
        detail: 'Risponde a clienti o dipendenti a partire dai vostri documenti, oppure legge messaggi e moduli e li trasforma in dati.',
        price: '1.500 – 6.000 €',
      },
      {
        service: 'Gestionale o portale su misura',
        detail: 'Personale, turni, pratiche, ordini, area clienti: il prezzo dipende da quante funzioni servono.',
        price: '3.000 – 15.000 €',
      },
      {
        service: 'Landing page',
        detail: 'Una pagina per un servizio o una campagna, con modulo di contatto.',
        price: '700 – 1.500 €',
      },
      {
        service: 'Sito aziendale o restyling',
        detail: 'Le pagine che i clienti cercano, accessibili e pronte per Google. Nel restyling teniamo gli indirizzi già indicizzati.',
        price: '1.500 – 4.000 €',
      },
      {
        service: 'Audit di accessibilità',
        detail: 'Primo controllo gratuito con 5 problemi reali, poi audit completo sulle WCAG 2.1 AA.',
        price: '1.200 – 3.500 €',
      },
      {
        service: 'Assistenza e manutenzione',
        detail: 'Hosting, aggiornamenti, controlli periodici e piccole modifiche.',
        price: '50 – 300 € al mese',
      },
      {
        service: 'Monitoraggio dell’accessibilità',
        detail: 'Ogni mese e dopo ogni rilascio importante.',
        price: '150 – 400 € al mese',
      },
    ],
    note: 'Prezzi IVA esclusa. I costi di hosting e dei modelli AI sono a consumo: li stimiamo nella proposta. Ogni lavoro parte da una proposta scritta e accettata, a prezzo fisso dove il lavoro è definito.',
  },
  about: {
    title: 'Chi siamo',
    paragraphs: [
      'Dietro Trialfa ci sono anni di software costruito per aziende ed enti: gestionali, portali e piattaforme che devono rispettare le linee guida di accessibilità di AgID e, negli ultimi due anni, una piattaforma di gestione del personale con un assistente AI integrato. Integriamo l’AI dove fa davvero risparmiare tempo.',
      'Chi vi segue nella call è chi poi scrive la proposta e mette le mani nel codice: nessun passaggio di consegne.',
    ],
  },
  faq: {
    title: 'Domande frequenti',
    items: [
      {
        question: 'Quanto costa un software su misura?',
        answer:
          'Dipende dal processo. Dopo la call ricevete una proposta scritta con cosa facciamo, tempi e prezzo. Dove il lavoro è definito, il prezzo è fisso.',
      },
      {
        question: 'Dobbiamo cambiare i programmi che già usiamo?',
        answer:
          'Di solito no. Dove possibile ci colleghiamo a quelli che avete già: gestionale, posta, fogli Excel, calendario.',
      },
      {
        question: 'Cosa fa davvero l’AI, e cosa no?',
        answer:
          'Legge testi, messaggi e documenti, li riassume e li trasforma in dati ordinati. Non prende decisioni al vostro posto: quando non è sicura, chiede o lascia la scelta a voi.',
      },
      {
        question: 'I dati e il codice restano nostri?',
        answer:
          'Sì. Codice e account restano intestati a voi, e i vostri dati non vengono usati per altro.',
      },
      {
        question: 'Lavorate con aziende piccole?',
        answer:
          'Sì, soprattutto: aziende che non hanno un reparto informatico interno e vogliono togliersi di dosso un lavoro ripetitivo.',
      },
    ],
  },
  contact: {
    title: 'Raccontateci cosa vi fa perdere tempo',
    text: 'Prenotate una call gratuita di 30 minuti: ci raccontate il processo o il sito e vi diciamo come lo affronteremmo.',
    bookingLabel: 'Prenota una call di 30 minuti',
    infoLabels: { email: 'Email', address: 'Sede' },
    form: {
      title: 'Oppure scriveteci',
      text: 'Rispondiamo entro un giorno lavorativo.',
      needLegend: 'Di cosa avete bisogno?',
      needOptions: [
        { value: 'automazione', label: 'Un’automazione' },
        { value: 'gestionale', label: 'Un gestionale o un portale' },
        { value: 'ai', label: 'Un assistente AI' },
        { value: 'sito', label: 'Un sito o un restyling' },
        { value: 'accessibilita', label: 'Accessibilità del sito' },
        { value: 'non-so', label: 'Non lo so ancora' },
      ],
      name: 'Nome',
      email: 'Email',
      company: 'Azienda o sito (facoltativo)',
      phone: 'Telefono (facoltativo)',
      message: 'Cosa vorreste fare?',
      messageHint: 'Bastano due righe: il processo o il sito, i programmi che usate, il problema.',
      source: 'Come ci avete trovato? (facoltativo)',
      honeypot: 'Lasciate vuoto questo campo',
      privacyBefore: 'Usiamo questi dati solo per rispondervi.',
      privacyLink: 'Informativa privacy',
      submit: 'Invia il messaggio',
      sending: 'Invio in corso…',
      sent: 'Grazie, abbiamo ricevuto il messaggio. Vi rispondiamo entro un giorno lavorativo.',
      failed: 'Non siamo riusciti a inviare il messaggio. Riprovate tra poco oppure scriveteci a',
      summaryTitle: 'Controllate questi campi:',
      errors: {
        nameRequired: 'Inserite il vostro nome.',
        emailRequired: 'Inserite un indirizzo email.',
        emailInvalid: 'L’indirizzo email non sembra corretto, ad esempio nome@azienda.it.',
        messageRequired: 'Scrivete in due righe cosa vorreste fare.',
      },
    },
  },
  accessibility: {
    eyebrow: 'Audit di accessibilità',
    title: 'Il vostro sito funziona per tutti i vostri clienti?',
    lead: 'Verifichiamo l’accessibilità del vostro sito o e-commerce, vi diciamo cosa correggere e in che ordine, e se volete lo correggiamo noi, anche insieme alla vostra agenzia.',
    cta: 'Chiedete un controllo gratuito',
    whyTitle: 'Un cliente che non riesce a usare il sito non compra',
    whyParagraphs: [
      'Un menu che lo screen reader non legge. Un campo del carrello senza etichetta. Un testo grigio su grigio. Per chi naviga con la tastiera, con uno screen reader o semplicemente con la vista affaticata, sono porte chiuse.',
      'Dal 28 giugno 2025 l’accessibilità dei servizi digitali rivolti ai consumatori è anche un obbligo di legge per le aziende private, non più solo per la pubblica amministrazione. Sono escluse le microimprese: meno di 10 dipendenti e fatturato o bilancio entro i 2 milioni di euro. In Italia vigila AgID, e chiunque può segnalare un sito che non rispetta i requisiti.',
    ],
    sample: {
      title: 'Controllo di esempio · 5 punti',
      items: [
        { text: 'Il menu principale non ha un nome leggibile', tag: 'WCAG 4.1.2' },
        { text: 'Il campo email non ha un’etichetta', tag: 'WCAG 3.3.2' },
        { text: 'Le frecce del carosello sono solo icone', tag: 'WCAG 4.1.2' },
        { text: 'Una foto prodotto non ha testo alternativo', tag: 'WCAG 1.1.1' },
        { text: 'Testo legale con contrasto 4,16:1', tag: 'WCAG 1.4.3' },
      ],
    },
    includedTitle: 'Cosa comprende',
    included: [
      {
        title: 'Audit',
        text: 'Verifichiamo il sito rispetto alle WCAG 2.1 livello AA: home, catalogo, scheda prodotto, carrello e pagamento. Ricevete i problemi in ordine di priorità, con dove si trovano e come si correggono, e la bozza della dichiarazione di accessibilità.',
      },
      {
        title: 'Correzioni',
        text: 'Sistemiamo il codice, in autonomia o insieme alla vostra agenzia, e ricontrolliamo ogni punto.',
      },
      {
        title: 'Monitoraggio',
        text: 'Ogni mese, e dopo ogni rilascio importante, verifichiamo che il sito sia rimasto accessibile.',
      },
    ],
    pricesTitle: 'Prezzi',
    prices: [
      { service: 'Primo controllo', detail: '5 problemi reali del vostro sito in una pagina, con il modo per correggerli.', price: 'Gratuito' },
      { service: 'Audit completo', detail: 'Il prezzo dipende dal numero di pagine e di flussi da verificare.', price: '1.200 – 3.500 €' },
      { service: 'Correzioni', price: 'a preventivo, dopo l’audit' },
      { service: 'Monitoraggio', detail: 'Senza vincolo di durata.', price: '150 – 400 € al mese' },
    ],
    pricesNote: 'Prezzi IVA esclusa.',
    faq: {
      title: 'Domande sull’accessibilità',
      items: [
        {
          question: 'Il mio sito è obbligato a essere accessibile?',
          answer:
            'Dipende da due cose: se vendete o erogate servizi online a consumatori, e dalle dimensioni dell’azienda. Le microimprese sono escluse. Nella call lo verifichiamo insieme.',
        },
        {
          question: 'Abbiamo già installato un widget di accessibilità. Non basta?',
          answer:
            'No. Un widget aggiunge comandi sopra la pagina, ma non corregge il codice: un pulsante senza nome resta senza nome per chi usa uno screen reader.',
        },
        {
          question: 'Vi serve l’accesso al codice?',
          answer:
            'Per l’audit no: lavoriamo sul sito pubblico. Per le correzioni sì, oppure passiamo le indicazioni alla vostra agenzia.',
        },
        {
          question: 'Lavorate insieme alla nostra agenzia web?',
          answer:
            'Sì. Possiamo consegnare l’elenco delle correzioni a chi gestisce già il sito e verificare il risultato.',
        },
        {
          question: 'Quanto dura un audit?',
          answer: 'Di solito da 3 a 10 giorni lavorativi, a seconda di quante pagine e quanti percorsi d’acquisto ci sono. I tempi precisi sono scritti nella proposta.',
        },
      ],
    },
    closingTitle: 'Volete sapere come sta il vostro sito?',
    closingText: 'Scriveteci l’indirizzo del sito: vi mandiamo gratis i primi 5 problemi reali che troviamo, con il modo per correggerli.',
  },
  websites: {
    eyebrow: 'Siti web e restyling',
    title: 'Siti per aziende che si fanno trovare e contattare',
    lead: 'Progettiamo siti chiari, veloci da telefono e accessibili a tutti, pronti per Google e per le ricerche fatte con l’AI. Se il vostro sito ha qualche anno, lo rifacciamo senza perdere quello che Google ha già indicizzato.',
    cta: 'Parliamo del vostro sito',
    facts: [
      { label: 'Landing page', value: '700 – 1.500 €' },
      { label: 'Sito aziendale', value: '1.500 – 4.000 €' },
      { label: 'Online in', value: '2–4 settimane' },
      { label: 'Proprietà', value: 'Dominio e codice vostri' },
    ],
    kindsTitle: 'Cosa realizziamo',
    kinds: [
      {
        title: 'Landing page',
        text: 'Una pagina per un servizio, un prodotto o una campagna: un solo obiettivo e un modulo di contatto sempre a portata di mano.',
      },
      {
        title: 'Sito aziendale',
        text: 'Le pagine che i vostri clienti cercano davvero: servizi, lavori, chi siete, dove siete e come contattarvi.',
      },
      {
        title: 'Restyling',
        text: 'Rifacciamo grafica e struttura di un sito datato. Teniamo gli indirizzi già indicizzati e reindirizziamo quelli che cambiano, così non perdete posizioni.',
      },
      {
        title: 'Sito collegato al gestionale',
        text: 'Le richieste dal modulo di contatto arrivano direttamente nel vostro gestionale o CRM, senza ricopiarle.',
      },
    ],
    includedTitle: 'In ogni sito',
    included: [
      'Veloce da telefono: misuriamo il punteggio PageSpeed e non consegniamo sotto 90',
      'Accessibile secondo le WCAG 2.1 AA, come chiede la legge a chi vende ai consumatori',
      'Una pagina per ogni servizio, titoli e descrizioni curati, dati strutturati e sitemap',
      'Search Console configurata e sito leggibile dagli assistenti AI che cercano risposte',
      'Modulo di contatto che arriva davvero, con conferma a chi scrive',
      'Due giri di revisione inclusi',
      'Nessun plugin da aggiornare: il sito non si rompe da solo',
      'Dominio, codice e account intestati a voi',
    ],
    includedNote: 'Non promettiamo posizioni su Google: nessuno può farlo onestamente. Costruiamo un sito che Google e gli assistenti AI capiscono bene.',
    restyling: {
      title: 'Il vostro sito ha qualche anno?',
      paragraphs: [
        'Si capisce da pochi segnali: dal telefono si legge male, si apre lentamente, il copyright in fondo è fermo a qualche anno fa, il modulo di contatto non sapete se funziona.',
        'Ogni giorno che resta così, chi lo apre si fa un’idea dell’azienda. Vi mandiamo un breve controllo gratuito del sito attuale, con cosa tenere e cosa rifare.',
      ],
      cta: 'Chiedete il controllo del vostro sito',
      card: {
        title: 'Segnali di un sito da rifare',
        items: [
          { text: 'Non si adatta allo schermo del telefono', tag: 'Mobile' },
          { text: 'Da rete mobile si apre in più di 4 secondi', tag: 'Velocità' },
          { text: 'Il copyright è fermo a cinque o più anni fa', tag: 'Aggiornamento' },
          { text: 'Le pagine non hanno titolo e descrizione per Google', tag: 'Google' },
          { text: 'L’indirizzo non è protetto da https', tag: 'Sicurezza' },
        ],
      },
    },
    processTitle: 'Come lavoriamo',
    process: [
      { title: 'Call di 30 minuti', text: 'Guardiamo insieme il sito attuale, o l’idea, e cosa deve ottenere.' },
      { title: 'Proposta scritta', text: 'Entro 24 ore: pagine, tempi e prezzo fisso.' },
      { title: 'Bozza della home', text: 'Prima di costruire tutto, vedete e approvate la direzione grafica.' },
      { title: 'Sviluppo e revisioni', text: 'Costruiamo le pagine, con due giri di revisione inclusi.' },
      { title: 'Pubblicazione', text: 'Mettiamo online, colleghiamo Search Console e controlliamo velocità e accessibilità.' },
    ],
    pricesTitle: 'Prezzi',
    prices: [
      { service: 'Landing page', detail: 'Una pagina, un obiettivo, modulo di contatto.', price: '700 – 1.500 €' },
      { service: 'Sito aziendale', detail: 'Dipende dal numero di pagine, dai contenuti e dalle funzioni extra.', price: '1.500 – 4.000 €' },
      { service: 'Restyling di un sito esistente', detail: 'Nuova grafica e struttura, con gli indirizzi già indicizzati mantenuti.', price: '1.500 – 4.000 €' },
      { service: 'Collegamento al gestionale o CRM', price: 'a preventivo' },
      { service: 'Assistenza e manutenzione', detail: 'Facoltativa: aggiornamenti, controlli e piccole modifiche.', price: '50 – 150 € al mese' },
    ],
    pricesNote: 'Prezzi IVA esclusa. Dominio e hosting sono intestati a voi e di solito costano pochi euro al mese.',
    faq: {
      title: 'Domande sui siti',
      items: [
        {
          question: 'Quanto costa un sito?',
          answer:
            'Dipende da quante pagine servono, da chi prepara testi e immagini e dalle funzioni extra. Dopo la call ricevete una proposta a prezzo fisso.',
        },
        {
          question: 'In quanto tempo è online?',
          answer:
            'Di solito 2–4 settimane dalla conferma, se testi e immagini sono pronti. Se servono, vi aiutiamo a scriverli.',
        },
        {
          question: 'Potremo modificarlo da soli?',
          answer:
            'Sì, per le parti che cambiano spesso, come novità, lavori e orari, prevediamo un pannello semplice.',
        },
        {
          question: 'Serve un canone?',
          answer: 'No. La manutenzione è facoltativa: il sito resta vostro e funziona anche senza.',
        },
        {
          question: 'Con il restyling perdiamo le posizioni su Google?',
          answer:
            'Manteniamo gli indirizzi già indicizzati e reindirizziamo quelli che cambiano, così Google non perde le pagine che conosce.',
        },
      ],
    },
    closingTitle: 'Parliamo del vostro sito',
    closingText: 'In 30 minuti guardiamo insieme il sito attuale e vi diciamo cosa cambieremmo, in quanto tempo e a che prezzo.',
  },
  works: {
    title: 'Siti online',
    intro: 'Alcuni siti che abbiamo realizzato e che potete visitare.',
    items: [
      {
        name: 'Mariana Barros',
        sector: 'Fotografia d’arte, Roma',
        text: 'Il portfolio di una fotografa di fine art e street photography: sei collezioni, lo shop delle stampe in edizione limitata, mostre e stampa, e una guida gratuita per i collezionisti che raccoglie i contatti interessati.',
        url: 'https://marianabarros.art/',
        host: 'marianabarros.art',
      },
    ],
  },
};
