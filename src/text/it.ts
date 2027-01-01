import type { Messages } from './en';

export const it: Messages = {
  ui: {
    lead: 'Scegli un nome. Prima guarda, poi leggi, infine esci e prova.',
    all: 'Tutti i fotografi',
    'group.street': 'Strada, messa in scena e tempo',
    'group.everyday': 'Luce e vita quotidiana',
    'group.color': 'Colore e mestiere',
    done: 'Esercizio fatto',
    hasNotes: 'Con note',
    footer: 'I disegni sono nostri. Le fotografie appartengono ai loro autori e sono mostrate dai siti che le ospitano.',
    rights: '© 2026 The Photograph, Closely. Tutti i diritti riservati.',
    damaged: 'Non è stato possibile leggere le note salvate. Sono state messe da parte su questo dispositivo e l’app è ripartita da zero.',
    saveFailed: 'Le tue modifiche non vengono salvate. Lo spazio di archiviazione di questo browser è pieno o disattivato.',
    close: 'Chiudi',
    cancel: 'Annulla',

    look: 'Guarda',
    choose: 'Che cosa guardare',
    looked: 'Ho guardato. Che cosa dovrei notare?',
    lookFor: 'Fai caso a',
    try: 'Prova: {title}',
    tried: 'L’ho fatto',
    notes: 'Le tue note',
    notesHint: 'Che cosa hai visto che ti piacerebbe provare?',
    notesSaved: 'Si salvano su questo dispositivo mentre scrivi.',
    offline: 'Sei offline. La guida e le tue note funzionano ancora, ma per le foto serve una connessione.',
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
    'quiet.again': 'Guarda di nuovo',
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
    'quiet.more': 'Altre immagini, guida e note',

    settings: 'Impostazioni',
    language: 'Lingua',
    auto: 'Come il dispositivo',
    colors: 'Colori',
    light: 'Chiaro',
    dark: 'Scuro',
    backup: 'Backup',
    backupHint: 'Le tue note e le tue foto restano solo su questo dispositivo. Salva un backup per trasferirle o tenerle al sicuro.',
    backupSave: 'Salva un backup',
    backupRestore: 'Ripristina un backup',
    backupBad: 'Quel file non è un backup di questa app. Non è stato modificato nulla.',
    backupAsk: 'Questa operazione sostituisce tutte le note e le foto su questo dispositivo.',
    replace: 'Sostituisci',
    restored: 'Backup ripristinato.',
    privacy: 'Privacy',
    privacyText:
      'Nessun account, pubblicità o tracciamento. Da Instagram o Flickr non si carica nulla finché non tocchi per mostrarlo. Da quel momento il sito può vedere la tua visita, come se l’avessi aperto tu.',
  },
  guides: {
    moriyama: {
      line: 'Strade in un bianco e nero duro, riprese in movimento',
      quiet: {
        start: 'Un cane randagio. Prenditi il tuo tempo.',
        question: 'Passeresti accanto a questo cane?',
        answer: 'La fotocamera è bassa, quasi all’altezza del cane, e così vi trovate faccia a faccia. Il pelo è quasi nero pieno, e la mente completa il resto.',
        shoot: 'Accovacciati finché non sei all’altezza del soggetto. Fotografalo con una luce dura, passa al bianco e nero e alza il contrasto finché le ombre si chiudono.',
      },
      about:
        'Moriyama gira per la città con una compatta e fotografa in fretta, un’immagine dopo l’altra. Alla fine degli anni Sessanta la rivista Provoke ne rese famoso lo stile ruvido, mosso e sfocato: «are, bure, boke».',
      works: [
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
      quiet: {
        start: 'Un mazzo di fiori. Prenditi il tuo tempo.',
        question: 'Quali di questi colori troveresti in un giardino?',
        answer: 'Alcuni sembrano vernice. Sul nero non c’è altro da guardare: il colore diventa il soggetto e i fiori lo portano soltanto.',
        shoot: 'Metti dei fiori davanti a qualcosa di nero. Illuminali da vicino e riempi l’inquadratura di colore.',
      },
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
      quiet: {
        start: 'Una figura che corre. Prenditi il tuo tempo.',
        question: 'È una persona o una creatura?',
        answer: 'È il danzatore Tatsumi Hijikata. Contro il cielo chiaro non c’è un volto, solo una forma, e la mente decide che cos’è.',
        shoot: 'Chiedi a qualcuno di muoversi con il cielo chiaro alle spalle. Accovacciati e scurisci l’immagine finché resta solo la forma.',
      },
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
      quiet: {
        start: 'Tre fotografie del mare. Comincia dalla prima.',
        question: 'Che cosa c’è da vedere quando non c’è quasi nulla?',
        answer: 'Una linea nel mezzo. Il resto è luce e aria. Le altre due hanno la stessa inquadratura, quindi vedi solo ciò che è cambiato.',
        shoot: 'Scegli una veduta. Metti l’orizzonte esattamente a metà e fotografala allo stesso modo in tre ore diverse.',
      },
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
      quiet: {
        start: 'Una foglia. Prenditi il tuo tempo.',
        question: 'Quanto di questa immagine è nitido?',
        answer: 'La goccia e un po’ della foglia intorno. Tutto il resto è morbido, e così una cosa minuscola diventa il mondo intero.',
        shoot: 'Trova qualcosa di più piccolo di una moneta. Avvicinati finché la fotocamera riesce a mettere a fuoco e lascia morbido il resto.',
      },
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
      quiet: {
        start: 'Un parco in primavera. Prenditi il tuo tempo.',
        question: 'I bambini sono minuscoli. Perché li hai trovati così in fretta?',
        answer: 'Nulla li tocca. Con l’erba libera tutt’intorno, due piccole figure sono impossibili da non vedere.',
        shoot: 'Chiedi a qualcuno se puoi fotografarlo. Allontanati finché la persona sembra piccola e aspetta che nulla tocchi il suo contorno.',
      },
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
      quiet: {
        start: 'Un ritratto. Prenditi il tuo tempo.',
        question: 'Che cosa fa la luce al volto?',
        answer: 'Metà è in ombra, e una linea scura attraversa una guancia. La luce irregolare fa pensare a un vero pomeriggio, non a uno studio.',
        shoot: 'Chiedi a una persona amica di sedersi vicino a una finestra soleggiata. Aspetta che un’ombra le attraversi il viso, poi scatta.',
      },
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
      quiet: {
        start: 'Trova l’immagine con più luce. Resta con quella.',
        question: 'Che cosa ha portato via la luce?',
        answer: 'Quello che manca, cominci a immaginarlo. Così l’immagine sembra più un ricordo che un documento.',
        shoot: 'Fotografa qualcuno davanti a una finestra luminosa o a una lampada. Lascia che la luce trabocchi invece di correggerla.',
      },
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
      quiet: {
        start: 'Una notte piena di fiori. Prenditi il tuo tempo.',
        question: 'Che cosa illumina i fiori?',
        answer: 'Qualcosa di vicino, molto più forte del piccolo cerchio freddo nel cielo. Sul nero, il rosa non ha rivali.',
        shoot: 'Quando fa buio, trova un albero o una pianta sotto un lampione. Riempi l’inquadratura e lascia che il cielo diventi nero.',
      },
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
      quiet: {
        start: 'Scimmie nella neve. Prenditi il tuo tempo.',
        question: 'Dove finisce la terra e dove comincia il cielo?',
        answer: 'Da nessuna parte: c’è solo neve. Senza orizzonte, le scimmie diventano segni sulla carta, quasi una scrittura a mano.',
        shoot: 'Guarda dall’alto qualcosa di chiaro: neve, sabbia, il piano di un tavolo. Lascia che piccole cose scure vi si spargano e non mostrare i bordi.',
      },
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
  },
};
