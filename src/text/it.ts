import type { Messages } from './en';

export const it: Messages = {
  ui: {
    lead: 'Scegli un nome. Prima guarda, poi leggi, infine esci e prova.',
    all: 'Tutti i fotografi',
    today: 'La fotografia di oggi',
    'group.street': 'Strada, messa in scena e tempo',
    'group.everyday': 'Luce e vita quotidiana',
    'group.color': 'Colore e mestiere',
    footer: 'I disegni sono nostri. Le fotografie appartengono ai loro autori e sono mostrate dai siti che le ospitano.',
    rights: '© 2026 The Photograph, Closely. Tutti i diritti riservati.',
    damaged: 'Non è stato possibile leggere i dati salvati. Sono stati messi da parte su questo dispositivo e l’app è ripartita da zero.',
    saveFailed: 'Le tue modifiche non vengono salvate. Lo spazio di archiviazione di questo browser è pieno o disattivato.',
    close: 'Chiudi',
    cancel: 'Annulla',

    look: 'Guarda',
    choose: 'Che cosa guardare',
    looked: 'Ho guardato. Che cosa dovrei notare?',
    lookFor: 'Fai caso a',
    try: 'Prova: {title}',
    offline: 'Sei offline. La guida funziona ancora, ma per le foto serve una connessione.',
    show: 'Mostra da {site}',
    visit: '{site} vedrà la tua visita.',
    loading: 'Caricamento da {site}. Può richiedere qualche secondo.',
    nothing: 'Non appare nulla?',
    openOn: 'Apri su {site}',
    see: 'Vedi {title}',
    seeSite: 'Vedi il sito',
    opens: 'Si apre {site}. Poi torna qui.',
    nude: 'Contiene immagini di nudo.',

    'quiet.look': 'Guarda',
    'quiet.looked': 'Ho guardato',
    'quiet.tell': 'Dimmelo',
    'quiet.add': 'Aggiungi la tua foto',
    'quiet.stays': 'Resta su questo dispositivo.',
    'quiet.beside': 'Vedi la tua accanto',
    'quiet.eye': 'Dove va per primo il tuo sguardo in ciascuna?',
    'quiet.another': 'Prova un’altra foto',
    'quiet.remove': 'Rimuovi la tua',
    'quiet.you': 'Tu',
    'quiet.yours': 'La tua fotografia',
    'quiet.bad': 'Non è stato possibile aprire il file come foto. Provane un altro.',
    'quiet.notSaved': 'Non è stato possibile salvare la tua foto. La memoria di questo browser è piena o disattivata.',
    'quiet.notRemoved': 'Non è stato possibile rimuovere la tua foto. Riprova.',
    'quiet.more': 'Altre immagini e la guida',

    settings: 'Impostazioni',
    language: 'Lingua',
    auto: 'Come il dispositivo',
    colors: 'Colori',
    light: 'Chiaro',
    dark: 'Scuro',
    backup: 'Backup',
    backupHint: 'Le tue foto restano solo su questo dispositivo. Salva un backup per trasferirle o tenerle al sicuro.',
    backupSave: 'Salva un backup',
    backupRestore: 'Ripristina un backup',
    backupBad: 'Quel file non è un backup di questa app. Non è stato modificato nulla.',
    backupAsk: 'Questa operazione sostituisce tutto ciò che è salvato su questo dispositivo, comprese le tue foto.',
    replace: 'Sostituisci',
    restored: 'Backup ripristinato.',
    privacy: 'Privacy',
    privacyText:
      'Nessun account, pubblicità o tracciamento. Da altri siti non si carica nulla finché non tocchi per mostrarlo. Da quel momento il sito può vedere la tua visita, come se l’avessi aperto tu.',
  },
  guides: {
    moriyama: {
      line: 'Strade in un bianco e nero duro, riprese in movimento',
      quiet: [
        {
          start: 'Una strada di notte. Prenditi il tuo tempo.',
          question: 'Che cosa sta succedendo qui?',
          answer: 'È difficile dirlo, e deve esserlo. È Tokyo, il 21 ottobre 1969, una notte di proteste di massa. C’è una piccola figura sulla strada, e il bagliore, la grana e l’inclinazione trasmettono l’allarme che un’immagine nitida farebbe svanire.',
          shoot: 'Quando fa buio, trova una strada con una luce molto forte. Inclina la fotocamera, non aspettare che sia ferma e tieni l’immagine che dà la sensazione di essere lì.',
        },
        {
          start: 'Un cane randagio. Prenditi il tuo tempo.',
          question: 'Passeresti accanto a questo cane?',
          answer: 'La fotocamera è bassa, quasi all’altezza del cane, e così vi trovate faccia a faccia. Il pelo è quasi nero pieno, e la mente completa il resto.',
          shoot: 'Accovacciati finché non sei all’altezza del soggetto. Fotografalo con una luce dura, passa al bianco e nero e alza il contrasto finché le ombre si chiudono.',
        },
      ],
      about:
        'Moriyama gira per la città con una compatta e fotografa in fretta, un’immagine dopo l’altra. Alla fine degli anni Sessanta la rivista Provoke ne rese famoso lo stile ruvido, mosso e sfocato: «are, bure, boke».',
      works: [
        {
          title: 'Cane randagio',
          notice: 'Passeresti accanto a questo cane? La fotocamera è bassa, quasi all’altezza del cane, e così vi trovate faccia a faccia. Il pelo è quasi nero pieno, e la mente completa il resto.',
        },
        {
          title: 'Ultimi post',
          notice:
            'La fondazione alterna fotografie, libri e notizie di mostre. Scegli una fotografia e trova la zona più nera. Che cosa nasconde il nero? L’immagine sarebbe migliore se potessi vederlo?',
        },
        {
          title: 'Galleria fotografica',
          notice: 'Scorri dieci immagini in fretta, senza fermarti. Quale ricordi ancora? Torna a guardarla e cerca di capire perché.',
        },
      ],
      lookFor: [
        'Neri che inghiottono i dettagli. Che cosa resta quando spariscono i grigi medi?',
        'Inclinazione, mosso e grana. Sembrano errori, o somigliano al camminare?',
        'Manifesti, insegne e vetrine. Quante volte il soggetto è già un’immagine?',
      ],
      exercise: {
        title: 'Una passeggiata, trenta scatti',
        steps: [
          'Imposta la fotocamera su bianco e nero, ISO 3200 e l’obiettivo più grandangolare che ha.',
          'Cammina per venti minuti in una strada che conosci. Tieni la fotocamera all’altezza del petto e non guardare lo schermo.',
          'Scatta trenta foto senza controllarne nessuna.',
          'Aspetta un giorno, poi tienine tre. Scrivi che cosa hanno quelle tre che le altre non hanno.',
        ],
      },
    },
    araki: {
      line: 'La vita come diario fotografico: Tokyo, fiori, persone vicine',
      quiet: [
        {
          start: 'Un piccolo diavolo. Prenditi il tuo tempo.',
          question: 'Quanto è grande?',
          answer: 'È un giocattolo, uno dei tanti in casa di Araki, tra fiori artificiali. Da vicino, alla sua altezza e circondato dal buio, ha la presenza di un ritratto.',
          shoot: 'Scegli un giocattolo o un soprammobile di casa. Mettiti all’altezza dei suoi occhi, illuminalo da un lato e fotografalo come se fosse una persona.',
        },
        {
          start: 'Un attraversamento pedonale. Prenditi il tuo tempo.',
          question: 'Perché il palo è nell’immagine?',
          answer: 'Quasi tutti si sposterebbero per evitarlo. Qui sta proprio davanti e divide la strada in due piccole scene: una a sinistra, una a destra. Un ostacolo può tenere insieme un’immagine.',
          shoot: 'Trova qualcosa che dà fastidio: un palo, un albero, il telaio di una finestra. Non evitarlo. Usalo per dividere l’immagine in due, con qualcosa che accade da ogni lato.',
        },
      ],
      about:
        'Nel 1971 Araki pubblicò Sentimental Journey, un piccolo libro di foto della luna di miele, e da allora tratta la fotografia come un diario. Gran parte dell’opera è esplicita, e il modo in cui Araki lavorava con le persone in posa è stato criticato pubblicamente. Questa guida si ferma ai fiori e al diario.',
      works: [
        {
          title: 'Flower Rondeau',
          notice: 'Il fiore è così vicino che smette di essere una decorazione. Si sta aprendo o sta già appassendo? Nota che cosa fanno il colore e il flash a qualcosa di così delicato.',
        },
        {
          title: 'Sentimental Journey',
          notice: 'Sono immagini private, rese pubbliche. Quali potrebbero venire dal viaggio di chiunque? Che cosa le tiene insieme?',
        },
        { title: 'Pagina della galleria' },
      ],
      lookFor: [
        'Vicinanza. L’immagine sembra concessa o rubata?',
        'Vita e decadimento insieme. Dove li vedi entrambi in una sola inquadratura?',
        'Ordine. Che cosa guadagna un’immagine semplice da quella che la precede?',
      ],
      exercise: {
        title: 'Sette giorni, un fiore',
        steps: [
          'Compra o raccogli un fiore e mettilo vicino a una finestra.',
          'Fotografalo una volta al giorno per sette giorni, alla distanza minima di messa a fuoco del tuo obiettivo.',
          'Non sistemarlo quando comincia ad appassire.',
          'Metti le sette foto in ordine. Sotto ognuna aggiungi una riga sulla tua giornata.',
        ],
      },
    },
    hosoe: {
      line: 'Fotografie messe in scena come a teatro, con danzatori e scrittori',
      quiet: [
        {
          start: 'Una figura che corre. Prenditi il tuo tempo.',
          question: 'È una persona o una creatura?',
          answer: 'È il danzatore Tatsumi Hijikata. Contro il cielo chiaro non c’è un volto, solo una forma, e la mente decide che cos’è.',
          shoot: 'Chiedi a qualcuno di muoversi con il cielo chiaro alle spalle. Accovacciati e scurisci l’immagine finché resta solo la forma.',
        },
        {
          start: 'Alcuni volti nel buio. Prenditi il tuo tempo.',
          question: 'Quanti volti ci sono?',
          answer: 'Tre. La donna anziana ha la luce. Un volto si sporge da sinistra, e un altro, a destra, quasi si perde nel nero. È la luce a decidere chi incontri per primo.',
          shoot: 'Chiedi a due persone di sedersi vicine in una stanza buia con una sola lampada. Sposta la lampada finché un volto è chiaro e l’altro quasi scompare.',
        },
      ],
      about:
        'Hosoe contribuì a fondare il gruppo di fotografi VIVO nel 1959 e creò immagini insieme a chi si esibiva davanti all’obiettivo. Ordeal by Roses nacque con lo scrittore Yukio Mishima. Kamaitachi fu realizzato in campagna con il danzatore Tatsumi Hijikata.',
      works: [
        {
          title: 'Kamaitachi',
          notice: 'Una performance in un paesaggio reale. Che cosa è recitato, e che cosa c’era comunque? Chiediti come cambierebbe l’immagine senza il cielo, o senza la terra.',
        },
        {
          title: 'Ordeal by Roses',
          notice: 'Un volto famoso è usato come un oggetto dentro una storia. Che cosa sai dalla sola immagine, e che cosa stai solo immaginando?',
        },
        { title: 'Altre opere' },
      ],
      lookFor: [
        'Gesto. Che cosa dice il corpo che un volto non potrebbe dire?',
        'Luce dura e ombra profonda. Quali forme esistono solo grazie a loro?',
        'Chi ha fatto l’immagine: chi fotografava, chi si esibiva o entrambi?',
      ],
      exercise: {
        title: 'Dirigi un gesto',
        steps: [
          'Chiedi a un amico o a un’amica di interpretare una parola, come «vento» o «attesa», senza usare il viso.',
          'Usa una sola lampada di lato e spegni tutto il resto.',
          'Fotografa in bianco e nero. Spostati tu intorno, invece di chiedere di girarsi.',
          'Mostra la foto migliore a un’altra persona e chiedile quale parola vede.',
        ],
      },
    },
    sugimoto: {
      line: 'Mare, cinema e tempo, su pellicola di grande formato',
      quiet: [
        {
          start: 'Tre fotografie del mare. Comincia dalla prima.',
          question: 'Che cosa c’è da vedere quando non c’è quasi nulla?',
          answer: 'Una linea nel mezzo. Il resto è luce e aria. Le altre due hanno la stessa inquadratura, quindi vedi solo ciò che è cambiato.',
          shoot: 'Scegli una veduta. Metti l’orizzonte esattamente a metà e fotografala allo stesso modo in tre ore diverse.',
        },
        {
          start: 'Un cinema vuoto. Prenditi il tuo tempo.',
          question: 'Quale film stanno proiettando?',
          answer: 'Tutto quanto. L’otturatore è rimasto aperto per l’intero film: ogni scena è caduta nello stesso punto e insieme sono diventate bianco. È anche quella luce a mostrarti la sala.',
          shoot: 'Appoggia il telefono su qualcosa di stabile e fai l’esposizione più lunga che permette, di uno schermo o del traffico. Guarda che cosa somma il tempo.',
        },
      ],
      about:
        'Sugimoto lavora per lunghe serie, ognuna costruita su una regola semplice. Seascapes mette l’orizzonte a metà altezza dell’inquadratura, ogni volta. In Theaters l’esposizione dura quanto il film proiettato.',
      works: [
        {
          title: 'Seascapes',
          notice: 'L’inquadratura non cambia mai, e così tutto il resto diventa visibile: aria, acqua, luce. Mettine due fianco a fianco ed elenca solo ciò che cambia.',
        },
        {
          title: 'Theaters',
          notice: 'Un film intero è diventato un rettangolo bianco. È anche la lampada che illumina la sala. Che cosa riesci a vedere solo grazie a lui?',
        },
        {
          title: 'Dioramas',
          notice: 'Sono allestimenti da museo, non scene dal vivo. Che cosa ti ha fatto credere che fossero vere, anche solo per un momento? Che cosa le tradisce?',
        },
      ],
      lookFor: [
        'La regola dietro ogni serie. Sai dirla in una frase?',
        'Ciò che è stato lasciato fuori: persone, date, colore, avvenimenti.',
        'Tempo. È un istante, un’ora o nessun tempo?',
      ],
      exercise: {
        title: 'Dieci orizzonti',
        steps: [
          'Trova una vista con un orizzonte netto: mare, campi o tetti.',
          'Metti l’orizzonte esattamente al centro. Annota dove ti trovi e quale obiettivo usi.',
          'Torna in dieci momenti diversi, con qualsiasi tempo, e scatta la stessa foto.',
          'Guarda tutte e dieci insieme. Quali differenze non avevi mai notato prima?',
        ],
      },
    },
    kawauchi: {
      line: 'Piccole cose in una luce limpida e pallida',
      quiet: [
        {
          start: 'Una foglia. Prenditi il tuo tempo.',
          question: 'Quanto di questa immagine è nitido?',
          answer: 'La goccia e un po’ della foglia intorno. Tutto il resto è morbido, e così una cosa minuscola diventa il mondo intero.',
          shoot: 'Trova qualcosa di più piccolo di una moneta. Avvicinati finché la fotocamera riesce a mettere a fuoco e lascia morbido il resto.',
        },
        {
          start: 'Una collina dopo il tramonto. Prenditi il tuo tempo.',
          question: 'Che cosa sono le piccole luci?',
          answer: 'Lucciole, in basso, nel buio. Alcune sono punti e altre strisce, perché l’otturatore è rimasto aperto mentre volavano. Il buio occupa quasi tutta l’immagine e le lascia brillare.',
          shoot: 'Al crepuscolo appoggia la fotocamera su qualcosa di stabile e usa un’esposizione lunga. Aspetta piccole luci in movimento, come biciclette o qualcuno con una torcia, e lascia scura gran parte dell’immagine.',
        },
      ],
      about:
        'Kawauchi raggiunse la notorietà nel 2001 con libri come Utatane, per lo più foto quadrate scattate con una Rolleiflex. Illuminance, del 2011, raccoglie quindici anni di lavoro. Le cose comuni stanno una accanto all’altra e si trasformano a vicenda.',
      works: [
        {
          title: 'Utatane',
          notice: 'Luci, acqua, una bolla di sapone, una rete. Scegli due immagini vicine nella pagina: che cosa hanno in comune? Cerca la forma e la luce prima del significato.',
        },
        {
          title: 'Illuminance',
          notice: 'Una goccia d’acqua su una foglia può brillare quanto il sole. In ogni immagine trova il punto più luminoso. È il soggetto, o ti ci accompagna soltanto?',
        },
        { title: 'Ultimi post' },
      ],
      lookFor: [
        'La luce come soggetto. Che cosa sta toccando? È una cosa importante?',
        'Azzurro pallido e ombre morbide. Quanto poco contrasto basta?',
        'Coppie. Che cosa dicono due immagini insieme che nessuna dice da sola?',
      ],
      exercise: {
        title: 'Tre coppie in casa',
        steps: [
          'Resta in casa per un’ora e segui la luce del giorno di stanza in stanza.',
          'Scatta venti foto quadrate di piccole cose, ognuna un po’ più chiara di quanto suggerisce la fotocamera.',
          'Forma tre coppie che abbiano in comune una forma, un colore o un tipo di luce.',
          'Scrivi una parola per ogni coppia, ma non il nome di qualcosa che vi compare.',
        ],
      },
    },
    hamada: {
      line: 'Vita quotidiana in una luce morbida, con spazio intorno',
      quiet: [
        {
          start: 'Un parco in primavera. Prenditi il tuo tempo.',
          question: 'I bambini sono minuscoli. Perché li hai trovati così in fretta?',
          answer: 'Nulla li tocca. Con l’erba libera tutt’intorno, due piccole figure sono impossibili da non vedere.',
          shoot: 'Chiedi a qualcuno se puoi fotografarlo. Allontanati finché la persona sembra piccola e aspetta che nulla tocchi il suo contorno.',
        },
        {
          start: 'Un bambino su un’altalena. Prenditi il tuo tempo.',
          question: 'Ti manca il volto?',
          answer: 'Probabilmente no. La schiena, la maglietta a righe e le catene dicono abbastanza, e poiché lo sguardo va ai fiori, li guardi anche tu.',
          shoot: 'Fotografa di spalle qualcuno che conosci mentre guarda qualcosa. Lascia che sia la schiena a dire chi è.',
        },
      ],
      about:
        'Hamada deve la sua notorietà alle fotografie di due bambini che crescono, pubblicate nel 2012 nel libro Haru and Mina. Molte delle foto su Flickr hanno il tag Pentax 67II, una fotocamera a pellicola di medio formato.',
      works: [
        {
          title: 'Due bambini in un parco',
          notice: 'I bambini occupano pochissimo spazio nell’inquadratura, eppure li trovi subito. Sono su un prato aperto, senza nulla che li stringa. Coprili con un dito: è ancora una fotografia?',
        },
        {
          title: 'Sentiero lungo una recinzione',
          notice: 'Quanto ci hai messo a vedere il bambino? Rami, recinzione e fiori portano tutti allo stesso piccolo varco. Il colore più acceso non è il soggetto.',
        },
        {
          title: 'Altalena, da dietro',
          notice: 'Il viso non si vede. Che cosa ti fa capire come ci si sente? Nota come le due catene incorniciano la figura e come i fiori pallidi fanno risaltare la maglia più scura.',
        },
        {
          title: 'Fiori e un’altalena vuota',
          notice: 'Qualcosa di grande e sfocato copre buona parte dell’inquadratura. Ti mette dietro il ramo, a guardarci attraverso. Secondo te, chi se n’è appena andato?',
        },
        { title: 'Ultimi post' },
        { title: 'Sito ufficiale' },
      ],
      lookFor: [
        'Distanza. Tu da dove avresti scattato, e quanto più vicino sarebbe?',
        'Toni pallidi e luminosi. Quali parti sono quasi bianche, e ha importanza?',
        'Volti girati altrove. Che cosa dicono, al loro posto, la postura e lo spazio?',
      ],
      exercise: {
        title: 'Dieci passi indietro',
        steps: [
          'Scegli una persona impegnata in qualcosa di ordinario e chiedile se puoi fotografarla.',
          'Scatta la foto che faresti di solito.',
          'Fai dieci passi indietro. Aspetta che nulla tocchi la sua sagoma, poi scatta di nuovo.',
          'Fai la seconda un po’ più chiara di quanto suggerisce la fotocamera. Confronta le due.',
        ],
      },
    },
    kawashima: {
      line: 'Ritratti vicini e caldi che non chiedono mai una posa',
      quiet: [
        {
          start: 'Un ritratto. Prenditi il tuo tempo.',
          question: 'Che cosa fa la luce al volto?',
          answer: 'Metà è in ombra, e una linea scura attraversa una guancia. La luce irregolare fa pensare a un vero pomeriggio, non a uno studio.',
          shoot: 'Chiedi a una persona amica di sedersi vicino a una finestra soleggiata. Aspetta che un’ombra le attraversi il viso, poi scatta.',
        },
        {
          start: 'Una persona su una soglia. Prenditi il tuo tempo.',
          question: 'Funzionerebbe con le braccia abbassate?',
          answer: 'Prova a immaginarlo. Le braccia alzate trasformano un ingresso qualunque in un palcoscenico. Le pareti in penombra trattengono lo sguardo all’interno, e il sole da dietro manda l’ombra verso di te.',
          shoot: 'Mettiti in un luogo buio e guarda fuori da una porta luminosa. Chiedi a qualcuno di starci dentro e di fare un gesto ampio con le braccia.',
        },
      ],
      about:
        'Kawashima ha passato un anno a fotografare una bambina piccola sull’isola di Sado, attraverso tutte e quattro le stagioni. Il libro, Mirai-chan, è uscito nel 2011 ed è diventato un bestseller in Giappone.',
      works: [
        {
          title: 'Opere',
          notice: 'Apri il libro con la bambina in rosso a tavola. Pianto, cibo, naso che cola: nulla è abbellito. Quanto era vicina la fotocamera, e quanto ci era abituata la bambina?',
        },
        { title: 'Ultimi post' },
      ],
      lookFor: [
        'Colore forte e semplice, spesso rosso. Che effetto ha sull’atmosfera?',
        'Altezza della fotocamera. Guardi la persona dall’alto o negli occhi?',
        'Momenti appena prima o appena dopo la foto «buona».',
      ],
      exercise: {
        title: 'Una persona, un’ora',
        steps: [
          'Chiedi un’ora a una persona che conosci bene. Se è un bambino o una bambina, chiedi anche a un genitore.',
          'Fate qualcosa insieme, come cucinare o camminare, e tieni la fotocamera a portata di mano.',
          'Resta all’altezza dei suoi occhi, a uno o due passi. Non chiedere mai un sorriso.',
          'Tieni cinque foto. Scegline almeno una che non somigli per niente a un ritratto.',
        ],
      },
    },
    okuyama: {
      line: 'Infiltrazioni di luce, sfocature ed emozione, tra arte e cinema',
      quiet: [
        {
          start: 'Trova l’immagine con più luce. Resta con quella.',
          question: 'Che cosa ha portato via la luce?',
          answer: 'Quello che manca, cominci a immaginarlo. Così l’immagine sembra più un ricordo che un documento.',
          shoot: 'Fotografa qualcuno davanti a una finestra luminosa o a una lampada. Lascia che la luce trabocchi invece di correggerla.',
        },
        {
          start: 'Una lampada su un marciapiede. Prenditi il tuo tempo.',
          question: 'Quale luce è accesa?',
          answer: 'Non il tubo. Qui fa tutto il sole, che taglia il marciapiede in una metà chiara e una blu. Una lampada spenta e fuori posto diventa la cosa che guardi.',
          shoot: 'Trova qualcosa di buttato via o fuori posto sotto un sole duro. Avvicinati e lascia che il bordo di un’ombra attraversi l’immagine.',
        },
      ],
      about:
        'Okuyama nasce a Tokyo nel 1991 e si dedica sia alla fotografia sia alla regia cinematografica. Il libro Bacon Ice Cream ha vinto il Kodansha Publishing Culture Award per la fotografia nel 2016.',
      works: [
        {
          title: 'Fotografie',
          notice: 'Guarda la pagina un’immagine alla volta. Quando la luce brucia una parte dell’inquadratura, di che cosa hai ancora la certezza? Nota l’atmosfera prima di dare un nome al soggetto.',
        },
        {
          title: 'Ultimi post',
          notice: 'Fotogrammi e locandine di film stanno accanto alle fotografie. Quali immagini ti fanno venire voglia di sapere che cosa succede dopo?',
        },
      ],
      lookFor: [
        'Sovraesposizione e flare. Che cosa nascondono, e che cosa aggiungono?',
        'Qualcosa tra te e il soggetto: vetro, foschia, movimento.',
        'Storia. L’immagine sembra colta nel mezzo di una scena?',
      ],
      exercise: {
        title: 'Verso la luce',
        steps: [
          'Esci nell’ultima ora di sole e mettiti di fronte al sole. Non guardarlo mai attraverso un mirino ottico.',
          'Scatta dieci foto più chiare di due stop rispetto a quanto suggerisce la fotocamera.',
          'Scattane altre dieci attraverso qualcosa: una finestra, una tenda, un sacchetto di plastica.',
          'Tieni le tre che trasmettono l’emozione più forte, anche se non c’è nulla di nitido.',
        ],
      },
    },
    ninagawa: {
      line: 'Fiori e fantasia con il colore al massimo',
      quiet: [
        {
          start: 'Un campo di fiori. Prenditi il tuo tempo.',
          question: 'Dove ti trovi?',
          answer: 'In mezzo ai fiori. I primi sono così vicini che si sciolgono in macchie rosse e rosa, e attraverso di loro guardi quelli nitidi più indietro.',
          shoot: 'Avvicina la fotocamera fin quasi a toccare fiori o foglie e metti a fuoco qualcosa di più lontano. Lascia che il primo piano diventi puro colore.',
        },
        {
          start: 'Un sentiero tra i fiori. Prenditi il tuo tempo.',
          question: 'Dove finisce il giardino?',
          answer: 'È difficile trovare un bordo. I fiori riempiono i lati e la parte alta, e il pavimento lucido ripete i loro colori. Ninagawa crea luoghi così con il team creativo EiM: qui il colore prima si costruisce e poi si fotografa.',
          shoot: 'Metti dei fiori o oggetti colorati accanto a qualcosa che riflette: uno specchio, un pavimento bagnato, un telefono spento. Riempi l’inquadratura finché non vedi dove finiscono quelli veri.',
        },
      ],
      about:
        'Ninagawa si dedica alla fotografia e alla regia cinematografica, e ha vinto il Premio Kimura Ihei. Le sue immagini hanno riempito più di 120 libri, oltre a intere stanze di colore e luce.',
      works: [
        {
          title: 'Fotografia',
          notice: 'La pagina è un muro di piccoli quadrati. Allontanati dallo schermo: quali ti chiamano ancora? Aprine uno e conta i colori. Probabilmente sono meno di quanti pensavi.',
        },
        {
          title: 'Ultimi post',
          notice: 'Molti mostrano stanze in cui si può entrare. Dove finisce la fotografia e dove comincia lo spazio?',
        },
      ],
      lookFor: [
        'Un colore che domina l’inquadratura, e quello che gli si oppone.',
        'Vero o artificiale? Cerca fiori che potrebbero essere l’uno o l’altro.',
        'Inquadrature piene fino al bordo. Dove può riposare lo sguardo?',
      ],
      exercise: {
        title: 'Riempila di un solo colore',
        steps: [
          'Scegli un colore forte prima di uscire di casa.',
          'Vai in un mercato o da un fioraio e chiedi se puoi fare foto.',
          'Riempi tutta l’inquadratura con il tuo colore, poi lascia entrare un pezzetto del suo opposto.',
          'Alza la saturazione finché è troppa, poi torna indietro di un passo.',
        ],
      },
    },
    yamamoto: {
      line: 'Stampe minuscole, virate e consumate, fatte per essere tenute in mano',
      quiet: [
        {
          start: 'Scimmie nella neve. Prenditi il tuo tempo.',
          question: 'Dove finisce la terra e dove comincia il cielo?',
          answer: 'Da nessuna parte: c’è solo neve. Senza orizzonte, le scimmie diventano segni sulla carta, quasi una scrittura a mano.',
          shoot: 'Guarda dall’alto qualcosa di chiaro: neve, sabbia, il piano di un tavolo. Lascia che piccole cose scure vi si spargano e non mostrare i bordi.',
        },
        {
          start: 'Un animale. Prenditi il tuo tempo.',
          question: 'Di quanto poco ha bisogno un’immagine?',
          answer: 'Di una piccola forma scura e di quasi nient’altro. Il vuoto non è ciò che avanza: ti dice quanto è vasto il luogo e quanto è solo l’animale.',
          shoot: 'Trova una cosa piccola su una grande superficie uniforme: neve, sabbia, un muro, un tavolo. Allontanati finché quasi scompare, e fermati un attimo prima.',
        },
      ],
      about:
        'Yamamoto ha studiato pittura prima della fotografia. Le stampe sono spesso più piccole di una mano, virate con il tè, dipinte, sgualcite o strappate, ed esposte a gruppi lungo una parete. Tra i lavori più recenti ci sono ambrotipi, immagini uniche su vetro.',
      works: [
        {
          title: 'Pagina della galleria',
          notice: 'Leggi le misure accanto alle immagini, poi alza la mano per confrontare. Come cambia un’immagine quando devi avvicinarti per vederla?',
        },
        {
          title: 'Ultimi post',
          notice: 'Cerca le vedute di una mostra. La parete vuota tra le stampe fa parte dell’opera. Che cosa fa quello spazio?',
        },
      ],
      lookFor: [
        'Vuoto. Quanta parte dell’immagine è quasi nulla?',
        'La stampa come oggetto: bordi, macchie, pieghe.',
        'Gruppi. Come li leggeresti: come una linea, una nuvola o un sentiero?',
      ],
      exercise: {
        title: 'Grande come il tuo palmo',
        steps: [
          'Scegli dieci immagini silenziose che hai già: un uccello, un sasso, una mano, il cielo.',
          'Stampale non più grandi del tuo palmo, anche su carta comune se vuoi.',
          'Portale in tasca per una settimana e lascia che si consumino.',
          'Disponile su un tavolo o su una parete, con dello spazio tra l’una e l’altra. Spostale finché non vorrai più spostarle.',
        ],
      },
    },
    ueda: {
      line: 'Persone disposte sulla sabbia come pezzi di un gioco',
      quiet: [
        {
          start: 'Una famiglia sulla sabbia. Prenditi il tuo tempo.',
          question: 'Qualcuno copre qualcun altro?',
          answer: 'No. Ognuno ha il suo pezzo di cielo vuoto, e così li leggi uno alla volta, come parole in una riga. È la famiglia di Ueda, che interpreta sé stessa.',
          shoot: 'Trova un luogo semplice: una spiaggia, un campo, un parcheggio vuoto. Dai a ogni persona qualcosa da fare e spazio su entrambi i lati, e allontanati abbastanza da tenerle separate.',
        },
        {
          start: 'Una persona e una nuvola. Prenditi il tuo tempo.',
          question: 'Che cosa ci fa lì la nuvola?',
          answer: 'Galleggia proprio sopra la testa, come un cappello volato via. Nessuno può spostare una nuvola, ma chi fotografa può muoversi, accovacciarsi e aspettare che due cose lontanissime stiano insieme.',
          shoot: 'Esci in un giorno con poche nuvole piccole. Accovacciati e mettine una esattamente sopra una persona, un albero o un camino.',
        },
      ],
      about:
        'Ueda (1913-2000) visse a Tottori, vicino alle dune più note del Giappone, che diventarono uno studio all’aperto. Le immagini sono messe in scena e giocose, e lo stile ha un nome tutto suo: «Ueda-cho», il tono Ueda.',
      works: [
        {
          title: 'Papà, mamma e i bambini',
          notice: 'Percorri la fila da sinistra a destra. Che cosa tiene in mano o che cosa fa ogni persona? Ora immaginale tutte ferme, a mani vuote. Che cosa si perde?',
        },
        {
          title: 'I bambini lungo l’anno',
          notice: 'Il suolo è una striscia sottile e il resto è cielo. Copri con un dito il palo a destra. Che cosa teneva fermo?',
        },
        {
          title: 'Bambine sulla sabbia',
          notice: 'Una bambina è vicina, le altre diventano sempre più piccole alle sue spalle. Giocano insieme, o ognuna è sola? Nota che nessuno si tocca.',
        },
      ],
      lookFor: [
        'Gli spazi. Che cosa cambierebbe se due persone fossero più vicine?',
        'L’orizzonte. È un luogo, o solo una linea su cui stare?',
        'Gli oggetti: un cappello, un ombrello, una bicicletta. Che cosa danno alla forma?',
      ],
      exercise: {
        title: 'Pezzi su una scacchiera',
        steps: [
          'Chiedi mezz’ora a tre persone e andate in un luogo con uno sfondo semplice.',
          'Mettile in fila, con ampi spazi, e dai a ognuna un oggetto semplice.',
          'Allontanati parecchio, tieni la fotocamera dritta e lascia più cielo che terra.',
          'Sposta una persona e scatta di nuovo. Quale spazio funziona meglio?',
        ],
      },
    },
    domon: {
      line: 'La vita vera, mai in posa: bambini e strade del dopoguerra',
      quiet: [
        {
          start: 'Bambini in un mucchio. Prenditi il tuo tempo.',
          question: 'Che cosa stanno facendo tutti?',
          answer: 'Giocano a oshikura manju, un gioco di spinte che tiene caldo. Alcuni ridono, uno guarda fuori dall’immagine e nessuno si mette in fila per la fotocamera. Prima è venuto il gioco, poi la fotografia.',
          shoot: 'Trova persone impegnate in un gioco o in un lavoro e chiedi se puoi fotografare. Resta finché si dimenticano di te, poi aspetta che ognuna faccia qualcosa di diverso.',
        },
        {
          start: 'Alcuni ragazzi in una strada. Prenditi il tuo tempo.',
          question: 'Dove la lotta è più feroce, nei ragazzi o nelle loro ombre?',
          answer: 'Giocano agli spadaccini, e il titolo nomina due eroi: Kondo Isami e Kurama Tengu. Con il sole basso le ombre si allungano sulla strada e combattono una seconda battaglia, più grande.',
          shoot: 'Esci quando il sole è basso e la gente si muove. Fotografala in modo che le ombre occupino più spazio delle persone.',
        },
      ],
      about:
        'Domon (1909-1990) sosteneva un realismo «assolutamente non messo in scena». All’inizio degli anni Cinquanta furono i bambini di Koto, nella Tokyo operaia. Poi vennero le persone che a Hiroshima vivevano con gli effetti della bomba, e una lunga serie sui templi antichi.',
      works: [
        {
          title: 'L’aquilone',
          notice: 'La strada è larga e quasi vuota. Segui il viso del bambino fino all’aquilone. Quale parte dell’immagine ti fa sentire il vento?',
        },
        {
          title: 'Graffiti',
          notice: 'Il muro è pieno di disegni, e due teste scure quasi si perdono lì davanti. Che cosa hai visto prima: i disegni o i bambini?',
        },
      ],
      lookFor: [
        'Visi occupati. Chi ha notato la fotocamera e chi no?',
        'Suolo e muri. Che cosa ti dicono del luogo e dell’epoca?',
        'Il culmine. Che cosa perderebbe l’immagine un secondo prima?',
      ],
      exercise: {
        title: 'Saper aspettare',
        steps: [
          'Scegli un punto dove succede qualcosa: un banco del mercato, un parco giochi, un laboratorio. Se ci sono bambini, chiedi prima a un genitore.',
          'Resta trenta minuti e spostati solo di pochi passi.',
          'Non chiedere nulla e non sistemare nulla. Scatta solo quando qualcosa cambia.',
          'Tieni una sola immagine. Scrivi che cosa è successo un attimo prima.',
        ],
      },
    },
    tomatsu: {
      line: 'Il Giappone del dopoguerra negli oggetti, nella pelle e nelle strade',
      quiet: [
        {
          start: 'Un orologio. Prenditi il tuo tempo.',
          question: 'Che ora segna?',
          answer: 'Le undici e due minuti. Si fermò quando la bomba atomica cadde su Nagasaki, il 9 agosto 1945. Tomatsu lo fotografò sedici anni dopo, solo su uno sfondo chiaro, senza nulla che addolcisca ciò che dice.',
          shoot: 'Trova un oggetto che ne ha passate. Mettilo su una superficie liscia, illuminalo da un lato e lascia fuori tutto ciò che lo spiega.',
        },
        {
          start: 'Una figura in movimento. Prenditi il tuo tempo.',
          question: 'Che cosa è nitido qui?',
          answer: 'Quasi niente, ed è così che senti la velocità. Il suolo è diventato una serie di scie, e la figura è sola in tutto quello spazio, in pieno squilibrio. È Tokyo nel 1969, un anno di proteste.',
          shoot: 'Chiedi a qualcuno di passare di corsa. Usa un tempo lento, segui la persona con la fotocamera mentre scatti e lascia che lo sfondo si sfumi.',
        },
      ],
      about:
        'Tomatsu (1930-2012), di Nagoya, contribuì a fondare il gruppo di fotografi VIVO nel 1959 e influenzò molti di quelli venuti dopo, tra cui Moriyama. Il lavoro va da Nagasaki e dalle basi americane alle proteste studentesche di Shinjuku e, più tardi, a Okinawa.',
      works: [
        {
          title: 'Protesta 1',
          notice: 'Una figura corre, e tutto intorno è mosso. Corre verso qualcosa o ne fugge? Che cosa te lo dice nell’immagine?',
        },
        {
          title: 'Protesta 2',
          notice: 'Quasi tutta l’inquadratura è nera o di un bianco bruciato. Quanto poco ti basta vedere per sapere che il momento è teso?',
        },
      ],
      lookFor: [
        'Oggetti al posto delle persone. Di chi era?',
        'Superfici: pelle, vetro, asfalto, metallo. Quale potresti quasi toccare?',
        'Ciò che l’immagine non dice. Dove ti è servito il titolo?',
      ],
      exercise: {
        title: 'Prove',
        steps: [
          'Scegli un luogo con un passato: una stazione, un vecchio negozio, la cucina della tua famiglia.',
          'Fotografa lì dieci oggetti o segni, e nessuna persona.',
          'Riempi l’inquadratura con ciascuno. Lascia che la luce laterale faccia emergere la superficie.',
          'Mettine cinque in fila e mostrali a qualcuno. Chiedi che cosa è successo lì.',
        ],
      },
    },
    fukase: {
      line: 'Corvi, famiglia e una lunga solitudine',
      quiet: [
        {
          start: 'Un corvo. Prenditi il tuo tempo.',
          question: 'Sta volando o è caduto?',
          answer: 'L’immagine non lo dice. L’ala è aperta, ma le piume sono macchiettate di bianco e nessun orizzonte mostra dov’è l’alto. Quello che decidi forse dice qualcosa di te.',
          shoot: 'Fotografa qualcosa di scuro contro la neve, un muro bianco o un cielo chiaro. Lascia fuori tutto ciò che potrebbe spiegarlo.',
        },
        {
          start: 'Un corvo. Prenditi il tuo tempo.',
          question: 'Quanto dell’uccello vedi davvero?',
          answer: 'Poco più del contorno e di una zampa sollevata. Il resto è nero, e lo riempi con quello che provi. Fukase cominciò a fotografare i corvi intorno alla fine di un matrimonio.',
          shoot: 'Trova un uccello, un albero o una persona contro un cielo chiaro. Esponi per il cielo, così che diventino neri, e aspetta un contorno che sembri strano.',
        },
      ],
      about:
        'Fukase (1934-2012) veniva da una famiglia con uno studio fotografico nell’Hokkaido. Il libro Ravens uscì nel 1986 ed è spesso citato tra i migliori libri fotografici di sempre. Altre serie seguono la famiglia, un gatto e Yoko, a cui Fukase fu legato in matrimonio.',
      works: [
        {
          title: 'Corvo',
          notice: 'Quanto dell’uccello vedi davvero? Poco più del contorno e di una zampa sollevata. Il resto è nero, e lo riempi con quello che provi. Fukase cominciò a fotografare i corvi intorno alla fine di un matrimonio.',
        },
        {
          title: 'Corvi su una rivista',
          notice: 'Queste pagine uscirono su Camera Mainichi nel 1979. Stormi, fili, ombre a terra: quale immagine ti inquieta, e che cosa lo provoca esattamente?',
        },
        {
          title: 'Kanazawa',
          notice: 'Yoko, in nero, sta davanti al mare con il vento nelle maniche. Guarda solo il contorno. Che cosa ti ricorda?',
        },
      ],
      lookFor: [
        'Il contorno. Che cosa capisci dalla sola forma?',
        'Grana e buio. Che cosa porterebbe via la luce del giorno?',
        'Un solo soggetto, ancora e ancora. Quando smette di parlare di uccelli?',
      ],
      exercise: {
        title: 'Un soggetto, un sentimento',
        steps: [
          'Scegli un sentimento e una cosa comune che possa portarlo: cornacchie, biciclette, lampade.',
          'Fotografa quella cosa in cinque giorni diversi: al crepuscolo, sotto la pioggia, attraverso un vetro.',
          'Lascia fuori tutto ciò che spiega il sentimento, come i volti tristi.',
          'Metti otto immagini in ordine, poi chiedi a qualcuno che cosa prova.',
        ],
      },
    },
    ishiuchi: {
      line: 'Abiti, pelle e stanze che ricordano le persone',
      quiet: [
        {
          start: 'Un vestito. Prenditi il tuo tempo.',
          question: 'Chi lo ha indossato?',
          answer: 'L’immagine non lo dice, ma te lo lascia chiedere: la taglia, i fiorellini, le macchie. Il vestito viene da Hiroshima ed è sopravvissuto alla bomba atomica. È illuminato come una cosa preziosa, non come una prova.',
          shoot: 'Fatti prestare un capo da una persona a cui vuoi bene. Stendilo su un lenzuolo bianco vicino a una finestra e fotografalo esattamente dall’alto, come se la persona fosse lì.',
        },
        {
          start: 'Un paio di sandali. Prenditi il tuo tempo.',
          question: 'Sono un paio?',
          answer: 'Stanno insieme come se lo fossero, ma una punta è rossa e l’altra pallida. L’immagine non lo spiega. Vengono da Hiroshima, e il titolo dà solo un numero e il nome di chi li ha donati.',
          shoot: 'Fotografa un paio di scarpe che qualcuno ha portato per anni. Mettile su qualcosa di semplice, in una luce morbida, e cerca che cosa distingue la sinistra dalla destra.',
        },
      ],
      about:
        'Ishiuchi, classe 1947, passò l’infanzia a Yokosuka, un porto con una grande base americana, e cominciò dalle sue strade e da vecchi appartamenti. Poi vennero le cicatrici, gli oggetti di una madre e, dal 2007, gli abiti lasciati da persone che si trovavano a Hiroshima quando cadde la bomba. Nel 2014 arrivò il Premio Hasselblad.',
      works: [
        {
          title: 'mother’s',
          notice: 'Un rossetto usato, più grande del vero. Guarda la punta consumata. Che cosa ti dice che un ritratto non potrebbe dire?',
        },
        {
          title: 'Apartment',
          notice: 'Un corridoio buio con la luce in fondo. Che cosa ti dice che qui vivono delle persone? Che cosa sentiresti?',
        },
      ],
      lookFor: [
        'Tracce: pieghe, macchie, rammendi. Quali vengono da una persona?',
        'Scala. Che cosa succede quando una cosa piccola riempie l’inquadratura?',
        'Luce e stoffa. Dove sembra brillare il tessuto?',
      ],
      exercise: {
        title: 'Un ritratto senza volto',
        steps: [
          'Chiedi a un parente o a un amico di prestarti cinque cose che usa ogni giorno.',
          'Metti ognuna vicino a una finestra, su qualcosa di semplice. Niente flash.',
          'Riempi l’inquadratura e cerca l’usura invece della bellezza.',
          'Mostragli le cinque immagini. Chiedi quale gli somiglia di più.',
        ],
      },
    },
    hatakeyama: {
      line: 'Come modelliamo la terra, e come lei risponde',
      quiet: [
        {
          start: 'Una baia. Prenditi il tuo tempo.',
          question: 'Quando hai notato il tetto?',
          answer: 'L’acqua è ferma e la luce è morbida, così all’inizio l’immagine sembra calma. Poi le assi diventano case. È Rikuzentakata, la città natale di Hatakeyama, sette settimane dopo lo tsunami del marzo 2011.',
          shoot: 'Fotografa una cosa rotta come fotograferesti un panorama: da lontano, con la fotocamera dritta e una luce morbida. Lascia che gli altri scoprano piano piano che cos’è.',
        },
        {
          start: 'Una riva d’inverno. Prenditi il tuo tempo.',
          question: 'Che cosa c’era qui una volta?',
          answer: 'Una pineta, circa settantamila alberi. Lo tsunami del 2011 ne lasciò in piedi uno. È la città natale di Hatakeyama, un anno dopo. La neve e l’acqua ferma non ne mostrano nulla: l’immagine ha bisogno del titolo e della tua memoria.',
          shoot: 'Vai in un posto dove una volta c’era qualcosa: un negozio, un albero, una casa. Fotografa quello che c’è adesso, con calma e di fronte, e usa la data come titolo.',
        },
      ],
      about:
        'Hatakeyama, classe 1958, ha fotografato le cave di calcare e i cementifici del Giappone per Lime Works, e le esplosioni nelle cave per Blast. Dopo lo tsunami del 2011, una serie su Rikuzentakata segue la città nella perdita e nella ricostruzione.',
      works: [
        {
          title: '5 agosto 2012',
          notice: 'Davanti ci sono fondamenta di cemento, e dietro passa una fila di luci e di persone. Che cosa c’era qui prima? Che cosa aggiunge l’ora blu?',
        },
        {
          title: 'Pagina della galleria',
          notice: 'Una cava, una collina scura, una torre dietro gocce di pioggia, un albero. Quali sono opera delle persone? Guarda di nuovo l’albero: perché una metà è spoglia?',
        },
      ],
      lookFor: [
        'La mano umana. Quali linee la natura non traccerebbe mai?',
        'Distanza. Perché nessuno è vicino?',
        'Date come titoli. Che cosa aggiunge una data a un panorama?',
      ],
      exercise: {
        title: 'Prima che cambi',
        steps: [
          'Trova un luogo che tra un anno sarà diverso: un cantiere, un campo, la riva di un fiume.',
          'Mettiti dove potrai tornare. Annota il punto e l’obiettivo.',
          'Tieni la fotocamera dritta e scegli una luce morbida. La data sia l’unico titolo.',
          'Torna una volta al mese. Dopo tre visite, elenca che cosa è cambiato.',
        ],
      },
    },
    shiga: {
      line: 'Scene notturne create con la gente del posto',
      quiet: [
        {
          start: 'Una capanna sull’acqua, di notte. Prenditi il tuo tempo.',
          question: 'Hai visto il volto?',
          answer: 'Qualcuno è nell’acqua fino al mento e ti guarda. Il bagliore e la forma bianca attirano lo sguardo per primi: il volto arriva tardi, e allora tutta la scena cambia.',
          shoot: 'Quando fa buio, chiedi a qualcuno di mettersi dove è facile non notarlo. Illumina con forza qualcos’altro e guarda quanto tempo serve per trovarlo.',
        },
        {
          start: 'Due persone di notte. Prenditi il tuo tempo.',
          question: 'Che cosa sta crescendo da loro?',
          answer: 'Un albero sradicato, con le radici per aria. Il flash lo mostra duro e nitido, e il buio nasconde tutto ciò che potrebbe spiegarlo. Così una cosa vera sembra un sogno.',
          shoot: 'Quando fa buio, chiedi a qualcuno di stare all’aperto con qualcosa di grande: un ramo, un lenzuolo, una scala. Usa il flash e lascia che il resto del mondo diventi nero.',
        },
      ],
      about:
        'Shiga, classe 1980, scelse di vivere a Kitakama, un piccolo villaggio sulla costa di Miyagi, per fotografarne le feste e creare immagini strane insieme al vicinato. Lo tsunami del 2011 colpì il villaggio. La serie Rasen Kaigan, «costa a spirale», contiene entrambi i tempi, prima e dopo.',
      works: [
        {
          title: 'Due persone e un albero',
          notice: 'Che cosa sta crescendo da loro? Un albero sradicato, con le radici per aria. Il flash lo mostra duro e nitido, e il buio nasconde tutto ciò che potrebbe spiegarlo. Così una cosa vera sembra un sogno.',
        },
        {
          title: 'Rita',
          notice: 'Una piccola figura siede nell’angolo, e qualcosa di enorme e scuro giace sul pavimento. Che storia hai inventato, e quale dettaglio l’ha fatta nascere?',
        },
        {
          title: 'Opere',
          notice: 'Scegli un’immagine dall’elenco e prova a indovinare com’è stata fatta prima di aprirla. Quale parte c’era davvero?',
        },
        { title: 'Ultimi post' },
      ],
      lookFor: [
        'Il flash. Che cosa mostra che la luce del giorno non mostrerebbe?',
        'Cose impossibili che erano davvero lì. Come è stato fatto?',
        'Le persone nell’immagine. Che cosa hanno dovuto accettare?',
      ],
      exercise: {
        title: 'Costruisci un sogno',
        steps: [
          'Scrivi un sogno o una storia di famiglia in due frasi.',
          'Scegline un’immagine e costruiscila con le cose che hai in casa. Nessun ritocco dopo.',
          'Chiedi a qualcuno di farne parte, e decidete insieme come si mette.',
          'Fotografala di notte con il flash. Mostrala senza la storia e chiedi che cosa vedono gli altri.',
        ],
      },
    },
  },
};
