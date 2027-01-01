import type { Messages } from './en';

export const fr: Messages = {
  ui: {
    lead: 'Choisis un nom. Regarde d’abord, lis ensuite, puis sors et essaie à ton tour.',
    all: 'Tous les photographes',
    today: 'La photo du jour',
    'group.street': 'Rue, mise en scène et temps',
    'group.everyday': 'Lumière et vie quotidienne',
    'group.color': 'Couleur et savoir-faire',
    footer: 'Les dessins sont de nous. Les photos appartiennent à leurs photographes et sont affichées par les sites qui les hébergent.',
    rights: '© 2026 The Photograph, Closely. Tous droits réservés.',
    damaged: 'Impossible de lire tes données enregistrées. Elles ont été mises de côté sur cet appareil, et l’application est repartie de zéro.',
    saveFailed: 'Tes modifications ne sont pas enregistrées. Le stockage de ce navigateur est plein ou désactivé.',
    close: 'Fermer',
    cancel: 'Annuler',

    look: 'Regarder',
    choose: 'Que regarder',
    looked: 'J’ai regardé. Que faut-il remarquer ?',
    lookFor: 'À observer',
    try: 'Essaie : {title}',
    offline: 'Tu es hors ligne. Le guide fonctionne toujours, mais il faut une connexion pour les photos.',
    show: 'Afficher depuis {site}',
    visit: '{site} verra ta visite.',
    loading: 'Chargement depuis {site}. Cela peut prendre quelques secondes.',
    nothing: 'Rien ne s’affiche ?',
    openOn: 'Ouvrir sur {site}',
    see: 'Voir {title}',
    seeSite: 'Voir le site',
    opens: 'Ouvre {site}. Reviens ici ensuite.',
    nude: 'Contient des photos de nu.',

    'quiet.look': 'Regarder',
    'quiet.looked': 'J’ai regardé',
    'quiet.tell': 'Dis-moi',
    'quiet.add': 'Ajouter ta photo',
    'quiet.stays': 'Elle reste sur cet appareil.',
    'quiet.beside': 'Voir la tienne à côté',
    'quiet.eye': 'Où va ton regard en premier dans chacune ?',
    'quiet.another': 'Essayer une autre photo',
    'quiet.remove': 'Retirer la tienne',
    'quiet.you': 'Toi',
    'quiet.yours': 'Ta photo',
    'quiet.bad': 'Ce fichier n’a pas pu être ouvert comme photo. Essaies-en un autre.',
    'quiet.notSaved': 'Ta photo n’a pas pu être enregistrée. Le stockage de ce navigateur est plein ou désactivé.',
    'quiet.notRemoved': 'Ta photo n’a pas pu être retirée. Réessaie.',
    'quiet.more': 'Plus d’images et le guide',

    settings: 'Réglages',
    language: 'Langue',
    auto: 'Comme l’appareil',
    colors: 'Couleurs',
    light: 'Clair',
    dark: 'Sombre',
    backup: 'Sauvegarde',
    backupHint: 'Tes photos ne sont conservées que sur cet appareil. Enregistre une sauvegarde pour les transférer ou les garder en lieu sûr.',
    backupSave: 'Enregistrer une sauvegarde',
    backupRestore: 'Restaurer une sauvegarde',
    backupBad: 'Ce fichier n’est pas une sauvegarde de cette application. Rien n’a été modifié.',
    backupAsk: 'Cela remplace tout ce qui est enregistré sur cet appareil, y compris tes photos.',
    replace: 'Remplacer',
    restored: 'Sauvegarde restaurée.',
    privacy: 'Confidentialité',
    privacyText:
      'Ni compte, ni publicité, ni pistage. Rien ne se charge depuis un autre site tant que tu n’as pas touché le bouton pour l’afficher. Ensuite, le site peut voir ta visite, comme si tu l’avais ouvert toi-même.',
  },
  guides: {
    moriyama: {
      line: 'La rue dans un noir et blanc dur, saisie en marchant',
      quiet: [
        {
          start: 'Une rue la nuit. Prends ton temps.',
          question: 'Que se passe-t-il ici ?',
          answer: 'Difficile à dire, et c’est voulu. Nous sommes à Tokyo le 21 octobre 1969, une nuit de manifestations massives. Une petite silhouette est sur la chaussée ; l’éblouissement, le grain et l’inclinaison portent une alarme qu’une image nette ferait disparaître.',
          shoot: 'À la nuit tombée, trouve une rue avec une lumière très vive. Incline l’appareil, n’attends pas qu’il soit stable, et garde l’image qui donne l’impression d’y être.',
        },
        {
          start: 'Un chien errant. Prends ton temps.',
          question: 'Passerais-tu à côté de ce chien ?',
          answer: 'L’appareil est bas, presque à la hauteur du chien : vous voilà face à face. Le pelage est presque entièrement noir, et ton esprit complète le reste.',
          shoot: 'Accroupis-toi jusqu’à la hauteur de ton sujet. Photographie-le dans une lumière dure, passe l’image en noir et blanc et monte le contraste jusqu’à boucher les ombres.',
        },
      ],
      about:
        'Moriyama parcourt la ville avec un appareil compact et photographie vite, une image après l’autre. À la fin des années 1960, la revue Provoke a rendu célèbre son style brut, bougé et flou : « are, bure, boke ».',
      works: [
        {
          title: 'Chien errant',
          notice: 'Passerais-tu à côté de ce chien ? L’appareil est bas, presque à la hauteur du chien : vous voilà face à face. Le pelage est presque entièrement noir, et ton esprit complète le reste.',
        },
        {
          title: 'Dernières publications',
          notice:
            'La fondation mêle des photos à des livres et à des actualités d’expositions. Choisis une photo et trouve sa zone la plus noire. Que cache ce noir, et l’image serait-elle meilleure si tu pouvais le voir ?',
        },
        {
          title: 'Galerie de photos',
          notice: 'Parcours dix images rapidement, sans t’arrêter. De laquelle te souviens-tu encore ? Reviens-y et cherche pourquoi.',
        },
      ],
      lookFor: [
        'Le noir qui avale les détails. Que reste-t-il quand les gris moyens ont disparu ?',
        'Cadre penché, bougé et grain. Est-ce que cela ressemble à des erreurs, ou à la marche ?',
        'Affiches, enseignes et vitrines. Combien de fois le sujet est-il déjà une image ?',
      ],
      exercise: {
        title: 'Une marche, trente photos',
        steps: [
          'Règle l’appareil sur noir et blanc, ISO 3200, avec son objectif le plus large.',
          'Marche vingt minutes dans une rue que tu connais. Tiens l’appareil contre ta poitrine et ne regarde pas l’écran.',
          'Prends trente photos sans en vérifier aucune.',
          'Attends un jour, puis gardes-en trois. Note ce que ces trois-là ont et que les autres n’ont pas.',
        ],
      },
    },
    araki: {
      line: 'La vie tenue comme un journal photographique : Tokyo, les fleurs, les proches',
      quiet: [
        {
          start: 'Un petit diable. Prends ton temps.',
          question: 'Quelle taille fait-il ?',
          answer: 'C’est un jouet, un parmi tant d’autres chez Araki, au milieu de fleurs artificielles. Vu de près, à sa hauteur et entouré de noir, il a la présence d’un portrait.',
          shoot: 'Choisis un jouet ou un bibelot chez toi. Mets-toi à la hauteur de ses yeux, éclaire-le d’un côté et photographie-le comme une personne.',
        },
        {
          start: 'Un passage piéton. Prends ton temps.',
          question: 'Pourquoi le poteau est-il dans l’image ?',
          answer: 'La plupart des gens feraient un pas de côté pour l’éviter. Ici, il est au premier plan et coupe la rue en deux petites scènes : une à gauche, une à droite. Un obstacle peut faire tenir une image.',
          shoot: 'Trouve quelque chose qui gêne : un poteau, un arbre, un montant de fenêtre. Ne le contourne pas. Sers-t’en pour couper l’image en deux, avec une scène de chaque côté.',
        },
      ],
      about:
        'En 1971, Araki a publié Sentimental Journey, un petit livre de photos de voyage de noces, et traite depuis la photographie comme un journal intime. Une grande partie de l’œuvre est sexuellement explicite, et la façon dont Araki a travaillé avec ses modèles a été publiquement critiquée. Ce guide s’en tient aux fleurs et au journal.',
      works: [
        {
          title: 'Flower Rondeau',
          notice: 'La fleur est si proche qu’elle cesse d’être décorative. Est-elle en train de s’ouvrir, ou déjà de faner ? Remarque ce que la couleur et le flash font à quelque chose d’aussi doux.',
        },
        {
          title: 'Sentimental Journey',
          notice: 'Ce sont des images privées, rendues publiques. Lesquelles pourraient venir du voyage de n’importe qui ? Qu’est-ce qui les fait tenir ensemble ?',
        },
        { title: 'Page de la galerie' },
      ],
      lookFor: [
        'La proximité. L’image semble-t-elle offerte, ou prise ?',
        'La vie et le déclin réunis. Où vois-tu les deux dans un même cadre ?',
        'L’ordre. Que gagne une image simple grâce à celle qui la précède ?',
      ],
      exercise: {
        title: 'Sept jours, une fleur',
        steps: [
          'Achète ou cueille une fleur et pose-la près d’une fenêtre.',
          'Photographie-la une fois par jour pendant sept jours, d’aussi près que ton objectif peut faire la mise au point.',
          'Ne l’arrange pas quand elle commence à faner.',
          'Mets les sept photos dans l’ordre. Sous chacune, ajoute une ligne sur ta propre journée.',
        ],
      },
    },
    hosoe: {
      line: 'Des photos mises en scène comme au théâtre, avec des gens de danse et de lettres',
      quiet: [
        {
          start: 'Une silhouette qui court. Prends ton temps.',
          question: 'Est-ce une personne ou une créature ?',
          answer: 'C’est le danseur Tatsumi Hijikata. Devant le ciel clair, il n’y a pas de visage, seulement une forme, et ton esprit décide de ce qu’elle est.',
          shoot: 'Demande à quelqu’un de bouger devant un ciel clair. Accroupis-toi et assombris l’image jusqu’à ne garder que sa forme.',
        },
        {
          start: 'Quelques visages dans le noir. Prends ton temps.',
          question: 'Combien y a-t-il de visages ?',
          answer: 'Trois. La vieille femme a la lumière. Un visage se penche depuis la gauche, et un autre, à droite, se perd presque dans le noir. La lumière décide qui tu rencontres en premier.',
          shoot: 'Demande à deux personnes de s’asseoir tout près l’une de l’autre dans une pièce sombre, avec une seule lampe. Déplace la lampe jusqu’à ce qu’un visage soit net et que l’autre disparaisse presque.',
        },
      ],
      about:
        'Hosoe a participé à la fondation du groupe de photographes VIVO en 1959 et a créé des images avec des interprètes. Ordeal by Roses a été réalisé avec l’écrivain Yukio Mishima. Kamaitachi a été réalisé à la campagne avec le danseur Tatsumi Hijikata.',
      works: [
        {
          title: 'Kamaitachi',
          notice: 'Une performance dans un vrai paysage. Qu’est-ce qui est joué ici, et qu’est-ce qui était là de toute façon ? Demande-toi comment l’image changerait sans le ciel, ou sans le sol.',
        },
        {
          title: 'Ordeal by Roses',
          notice: 'Un visage célèbre sert d’objet dans une histoire. Que sais-tu par l’image seule, et que ne fais-tu que deviner ?',
        },
        { title: 'Autres œuvres' },
      ],
      lookFor: [
        'Le geste. Que dit le corps qu’un visage ne pourrait pas dire ?',
        'Lumière dure et ombre profonde. Quelles formes n’existent que grâce à elles ?',
        'Qui a fait l’image : la personne derrière l’appareil, celle qui joue, ou les deux ?',
      ],
      exercise: {
        title: 'Dirige un geste',
        steps: [
          'Demande à quelqu’un de ton entourage de jouer un mot, comme « vent » ou « attente », sans se servir de son visage.',
          'Utilise une seule lampe, placée sur le côté, et éteins tout le reste.',
          'Photographie en noir et blanc. Tourne autour de la personne au lieu de lui demander de se tourner.',
          'Montre la meilleure photo à quelqu’un d’autre et demande quel mot s’y lit.',
        ],
      },
    },
    sugimoto: {
      line: 'La mer, le cinéma et le temps, sur film grand format',
      quiet: [
        {
          start: 'Trois photos de la mer. Commence par la première.',
          question: 'Qu’y a-t-il à voir quand il n’y a presque rien ?',
          answer: 'Une ligne au milieu. Le reste est lumière et air. Les deux autres ont le même cadrage : tu ne vois donc que ce qui a changé.',
          shoot: 'Choisis une vue. Place l’horizon exactement au milieu et photographie-la de la même façon à trois heures différentes.',
        },
        {
          start: 'Un cinéma vide. Prends ton temps.',
          question: 'Quel film passe-t-on ?',
          answer: 'Le film entier. L’obturateur est resté ouvert pendant toute la projection : chaque scène est tombée au même endroit, et l’ensemble a donné du blanc. C’est aussi cette lumière qui te montre la salle.',
          shoot: 'Pose ton téléphone sur quelque chose de stable et fais la pose la plus longue possible, devant un écran ou la circulation. Regarde ce que le temps additionne.',
        },
      ],
      about:
        'Sugimoto travaille par longues séries, chacune construite sur une règle simple. Dans les Seascapes, l’horizon est à mi-hauteur du cadre, à chaque fois. Dans Theaters, la pose dure aussi longtemps que le film projeté.',
      works: [
        {
          title: 'Seascapes',
          notice: 'Le cadrage ne change jamais, alors tout le reste devient visible : l’air, l’eau, la lumière. Mets deux images côte à côte et note seulement ce qui diffère.',
        },
        {
          title: 'Theaters',
          notice: 'Un film entier est devenu un rectangle blanc. C’est aussi la lampe qui éclaire la salle. Que peux-tu voir uniquement grâce à lui ?',
        },
        {
          title: 'Dioramas',
          notice: 'Ce sont des vitrines de musée, pas des scènes vivantes. Qu’est-ce qui t’y a fait croire, même un instant ? Qu’est-ce qui les trahit ?',
        },
      ],
      lookFor: [
        'La règle derrière chaque série. Peux-tu la dire en une phrase ?',
        'Ce qui a été laissé de côté : les gens, les dates, la couleur, les événements.',
        'Le temps. Est-ce un instant, une heure, ou pas de temps du tout ?',
      ],
      exercise: {
        title: 'Dix horizons',
        steps: [
          'Trouve une vue avec un horizon net : mer, champ ou toits.',
          'Place l’horizon exactement au milieu. Note où tu te tiens et quel objectif tu utilises.',
          'Reviens à dix moments différents, par tous les temps, et prends la même photo.',
          'Regarde les dix ensemble. Quelles différences n’avais-tu jamais remarquées ?',
        ],
      },
    },
    kawauchi: {
      line: 'De petites choses dans une lumière claire et pâle',
      quiet: [
        {
          start: 'Une feuille. Prends ton temps.',
          question: 'Quelle part de cette image est nette ?',
          answer: 'La goutte, et un peu de la feuille autour. Tout le reste est doux, et une chose minuscule devient le monde entier.',
          shoot: 'Trouve quelque chose de plus petit qu’une pièce de monnaie. Approche-toi autant que ton appareil peut faire la mise au point et laisse le reste flou.',
        },
        {
          start: 'Une colline après le coucher du soleil. Prends ton temps.',
          question: 'Que sont ces petites lumières ?',
          answer: 'Des lucioles, en bas, dans le noir. Certaines sont des points, d’autres des traits, car l’obturateur est resté ouvert pendant leur vol. Le noir occupe presque toute l’image et les laisse briller.',
          shoot: 'Au crépuscule, pose l’appareil sur quelque chose de stable et choisis une pose longue. Attends de petites lumières en mouvement, des vélos ou quelqu’un avec une lampe de poche, et laisse l’image presque entièrement sombre.',
        },
      ],
      about:
        'Kawauchi s’est fait connaître en 2001 avec des livres comme Utatane, composés surtout d’images carrées prises au Rolleiflex. Illuminance, paru en 2011, réunit quinze ans de travail. Des choses ordinaires se côtoient et se transforment l’une l’autre.',
      works: [
        {
          title: 'Utatane',
          notice: 'Des lumières, de l’eau, une bulle de savon, un filet. Choisis deux voisines sur la page : qu’ont-elles en commun ? Cherche la forme et la lumière avant le sens.',
        },
        {
          title: 'Illuminance',
          notice: 'Une goutte d’eau sur une feuille peut être aussi éclatante que le soleil. Dans chaque image, trouve le point le plus lumineux. Est-ce le sujet, ou est-ce qu’il t’y conduit seulement ?',
        },
        { title: 'Dernières publications' },
      ],
      lookFor: [
        'La lumière comme sujet. Que touche-t-elle, et cette chose est-elle importante ?',
        'Bleu pâle et ombre douce. Quel minimum de contraste suffit ?',
        'Les paires. Que disent deux images ensemble qu’aucune ne dit seule ?',
      ],
      exercise: {
        title: 'Trois paires à la maison',
        steps: [
          'Reste une heure chez toi et suis la lumière du jour de pièce en pièce.',
          'Prends vingt photos carrées de petites choses, chacune un peu plus claire que ce que propose l’appareil.',
          'Forme trois paires qui partagent une forme, une couleur ou un type de lumière.',
          'Écris un mot pour chaque paire, mais pas le nom d’une chose qui s’y trouve.',
        ],
      },
    },
    hamada: {
      line: 'La vie de tous les jours dans une lumière douce, avec de l’espace autour',
      quiet: [
        {
          start: 'Un parc au printemps. Prends ton temps.',
          question: 'Les enfants sont minuscules. Pourquoi les as-tu trouvés si vite ?',
          answer: 'Rien ne les touche. Avec de l’herbe dégagée tout autour, impossible de manquer deux petites silhouettes.',
          shoot: 'Demande à quelqu’un si tu peux le photographier. Recule jusqu’à ce que la personne paraisse petite et attends que rien ne touche son contour.',
        },
        {
          start: 'Un enfant sur une balançoire. Prends ton temps.',
          question: 'Le visage te manque-t-il ?',
          answer: 'Sans doute pas. Le dos, le maillot rayé et les chaînes en disent assez, et comme l’enfant est tourné vers les fleurs, tu les regardes aussi.',
          shoot: 'Photographie de dos quelqu’un que tu connais pendant qu’il regarde quelque chose. Laisse le dos dire qui c’est.',
        },
      ],
      about:
        'Hamada s’est fait connaître par des photos de deux enfants qui grandissent, publiées en 2012 dans le livre Haru and Mina. Beaucoup des images sur Flickr portent le tag Pentax 67II, un appareil argentique moyen format.',
      works: [
        {
          title: 'Deux enfants dans un parc',
          notice: 'Les enfants occupent très peu de place dans le cadre, et pourtant tu les trouves tout de suite. Ils sont sur une pelouse dégagée, sans rien qui les serre. Cache-les avec un doigt : est-ce encore une image ?',
        },
        {
          title: 'Chemin le long d’une clôture',
          notice: 'Combien de temps t’a-t-il fallu pour voir l’enfant ? Les branches, la clôture et les fleurs mènent toutes à la même petite ouverture. La couleur la plus vive n’est pas le sujet.',
        },
        {
          title: 'Balançoire, de dos',
          notice: 'Tu ne vois pas le visage. Qu’est-ce qui te dit ce que l’on ressent ? Remarque comment les deux chaînes encadrent la silhouette et comment les fleurs pâles font ressortir la chemise plus sombre.',
        },
        {
          title: 'Fleurs et balançoire vide',
          notice: 'Quelque chose de grand et de flou couvre une bonne partie du cadre. Cela te place derrière la branche, à regarder au travers. À ton avis, qui vient de partir ?',
        },
        { title: 'Dernières publications' },
        { title: 'Site officiel' },
      ],
      lookFor: [
        'La distance. D’où aurais-tu pris la photo, et de combien est-ce plus près ?',
        'Des tons pâles et lumineux. Quelles parties sont presque blanches, et est-ce gênant ?',
        'Les visages détournés. Que disent à leur place la posture et l’espace ?',
      ],
      exercise: {
        title: 'Dix pas en arrière',
        steps: [
          'Choisis une personne occupée à quelque chose d’ordinaire, et demande-lui si tu peux la photographier.',
          'Prends la photo que tu prendrais d’habitude.',
          'Recule de dix pas. Attends que rien ne touche sa silhouette, puis reprends la photo.',
          'Fais la seconde un peu plus claire que ce que propose l’appareil. Compare les deux.',
        ],
      },
    },
    kawashima: {
      line: 'Des portraits proches et chaleureux, qui ne demandent jamais la pose',
      quiet: [
        {
          start: 'Un portrait. Prends ton temps.',
          question: 'Que fait la lumière au visage ?',
          answer: 'La moitié est dans l’ombre, et une ligne sombre traverse une joue. Cette lumière inégale évoque un vrai après-midi, pas un studio.',
          shoot: 'Demande à un proche de s’asseoir près d’une fenêtre ensoleillée. Attends qu’une ombre traverse son visage, puis déclenche.',
        },
        {
          start: 'Une personne dans une entrée. Prends ton temps.',
          question: 'L’image marcherait-elle avec les bras baissés ?',
          answer: 'Essaie de l’imaginer. Les bras levés font d’une entrée ordinaire une scène. Les murs sombres retiennent ton regard à l’intérieur, et le soleil, derrière, envoie l’ombre vers toi.',
          shoot: 'Place-toi dans un endroit sombre et regarde dehors par une porte lumineuse. Demande à quelqu’un de s’y tenir et de faire un grand geste des bras.',
        },
      ],
      about:
        'Kawashima a passé un an à photographier une petite fille sur l’île de Sado, au fil des quatre saisons. Le livre, Mirai-chan, est sorti en 2011 et est devenu un best-seller au Japon.',
      works: [
        {
          title: 'Œuvres',
          notice: 'Ouvre le livre avec la petite fille en rouge à table. Des larmes, un repas, un nez qui coule : rien n’est enjolivé. À quelle distance était l’appareil, et à quel point l’enfant y était-elle habituée ?',
        },
        { title: 'Dernières publications' },
      ],
      lookFor: [
        'Une couleur forte et simple, souvent le rouge. Que fait-elle à l’ambiance ?',
        'La hauteur de l’appareil. Regardes-tu la personne d’en haut, ou à hauteur de ses yeux ?',
        'Les instants juste avant ou juste après la « bonne » photo.',
      ],
      exercise: {
        title: 'Une personne, une heure',
        steps: [
          'Demande une heure à quelqu’un que tu connais bien. Pour un enfant, demande aussi à un parent.',
          'Faites quelque chose ensemble, comme cuisiner ou marcher, et garde l’appareil à portée de main.',
          'Reste à hauteur de ses yeux, à un ou deux pas. Ne demande jamais de sourire.',
          'Garde cinq photos. Choisis-en au moins une qui ne ressemble en rien à un portrait.',
        ],
      },
    },
    okuyama: {
      line: 'Fuites de lumière, flou et émotion, entre art et cinéma',
      quiet: [
        {
          start: 'Trouve l’image qui contient le plus de lumière. Reste avec elle.',
          question: 'Qu’est-ce que la lumière a fait disparaître ?',
          answer: 'Ce qui manque, tu commences à l’imaginer. L’image ressemble alors plus à un souvenir qu’à un document.',
          shoot: 'Photographie quelqu’un devant une fenêtre lumineuse ou une lampe. Laisse la lumière déborder au lieu de la corriger.',
        },
        {
          start: 'Une lampe sur un trottoir. Prends ton temps.',
          question: 'Quelle lumière est allumée ?',
          answer: 'Pas le tube. Ici, c’est le soleil qui fait tout : il coupe le trottoir en une moitié claire et une moitié bleue. Une lampe éteinte, qui n’a rien à faire là, devient ce que tu regardes.',
          shoot: 'Trouve, en plein soleil, un objet jeté ou qui n’est pas à sa place. Approche-toi et laisse le bord d’une ombre traverser l’image.',
        },
      ],
      about:
        'Okuyama a vu le jour à Tokyo en 1991 et pratique à la fois la photographie et la réalisation de films. Le livre Bacon Ice Cream a remporté le Kodansha Publishing Culture Award de la photographie en 2016.',
      works: [
        {
          title: 'Photos',
          notice: 'Regarde la page une image à la fois. Quand la lumière brûle une partie du cadre, que sais-tu encore avec certitude ? Remarque l’ambiance avant de nommer le sujet.',
        },
        {
          title: 'Dernières publications',
          notice: 'Des images de films et des affiches côtoient des photos. Lesquelles te donnent envie de savoir ce qui se passe ensuite ?',
        },
      ],
      lookFor: [
        'Surexposition et flare. Que cachent-ils, et qu’ajoutent-ils ?',
        'Quelque chose entre toi et le sujet : du verre, de la brume, du mouvement.',
        'Le récit. L’image donne-t-elle l’impression d’être au milieu d’une scène ?',
      ],
      exercise: {
        title: 'Face à la lumière',
        steps: [
          'Sors pendant la dernière heure de soleil, et mets-toi face à lui. Ne regarde jamais le soleil à travers un viseur optique.',
          'Prends dix photos en surexposant de deux diaphs par rapport à ce que propose l’appareil.',
          'Prends-en dix autres à travers quelque chose : une fenêtre, un rideau, un sac en plastique.',
          'Garde les trois qui dégagent le plus d’émotion, même si rien n’y est net.',
        ],
      },
    },
    ninagawa: {
      line: 'Des fleurs et du rêve, la couleur poussée à fond',
      quiet: [
        {
          start: 'Un champ de fleurs. Prends ton temps.',
          question: 'Où te trouves-tu ?',
          answer: 'Parmi les fleurs. Les premières sont si proches qu’elles fondent en taches rouges et roses, et tu regardes à travers elles vers celles qui sont nettes, derrière.',
          shoot: 'Colle l’appareil contre des fleurs ou des feuilles et fais la mise au point plus loin. Laisse le premier plan devenir pure couleur.',
        },
        {
          start: 'Un chemin entre les fleurs. Prends ton temps.',
          question: 'Où s’arrête le jardin ?',
          answer: 'Difficile de trouver un bord. Les fleurs remplissent les côtés et le haut, et le sol brillant répète leurs couleurs. Ninagawa crée ce genre de lieux avec l’équipe créative EiM : ici, la couleur est d’abord construite, puis photographiée.',
          shoot: 'Pose des fleurs ou des objets colorés près de quelque chose qui reflète : un miroir, un sol mouillé, un téléphone éteint. Remplis le cadre jusqu’à ne plus voir où s’arrêtent les vrais.',
        },
      ],
      about:
        'Ninagawa fait de la photographie, réalise des films et a reçu le prix Kimura Ihei. Ses images ont rempli plus de 120 livres, ainsi que des salles entières de couleur et de lumière.',
      works: [
        {
          title: 'Photographie',
          notice: 'La page est un mur de petits carrés. Éloigne-toi de l’écran : lesquels t’appellent encore ? Ouvres-en un et compte ses couleurs. Il y en a sans doute moins que tu ne le pensais.',
        },
        {
          title: 'Dernières publications',
          notice: 'Beaucoup montrent des salles où l’on peut entrer. Où finit la photo, et où commence l’espace ?',
        },
      ],
      lookFor: [
        'Une couleur qui règne sur le cadre, et celle qui lui résiste.',
        'Vrai ou artificiel ? Cherche des fleurs qui pourraient être l’un ou l’autre.',
        'Des cadres remplis jusqu’au bord. Où tes yeux peuvent-ils se reposer ?',
      ],
      exercise: {
        title: 'Tout d’une seule couleur',
        steps: [
          'Choisis une couleur forte avant de partir de chez toi.',
          'Va au marché ou chez un fleuriste et demande si tu peux prendre des photos.',
          'Remplis tout le cadre de ta couleur, puis laisse entrer un petit morceau de sa couleur opposée.',
          'Monte la saturation jusqu’à ce que ce soit trop, puis reviens d’un cran.',
        ],
      },
    },
    yamamoto: {
      line: 'De minuscules tirages, virés et usés, faits pour être tenus en main',
      quiet: [
        {
          start: 'Des singes dans la neige. Prends ton temps.',
          question: 'Où finit le sol et où commence le ciel ?',
          answer: 'Nulle part : il n’y a que de la neige. Sans horizon, les singes deviennent des signes sur du papier, presque une écriture.',
          shoot: 'Regarde d’en haut quelque chose de clair : neige, sable, dessus de table. Laisse de petites choses sombres s’y disperser et ne montre pas les bords.',
        },
        {
          start: 'Un animal. Prends ton temps.',
          question: 'De quoi une image peut-elle se contenter ?',
          answer: 'D’une petite forme sombre, et de presque rien d’autre. Le vide n’est pas un reste : il te dit combien le lieu est vaste, et combien l’animal y est seul.',
          shoot: 'Trouve une petite chose sur une grande surface unie : neige, sable, mur, table. Recule jusqu’à ce qu’elle disparaisse presque, et arrête-toi juste avant.',
        },
      ],
      about:
        'Yamamoto a étudié la peinture avant la photographie. Les tirages sont souvent plus petits qu’une main, virés au thé, peints, froissés ou déchirés, et présentés en groupes sur un mur. Parmi les travaux plus récents figurent des ambrotypes, des images uniques sur verre.',
      works: [
        {
          title: 'Page de la galerie',
          notice: 'Lis les dimensions à côté des images, puis lève la main pour comparer. Comment une image change-t-elle quand tu dois t’approcher pour la voir ?',
        },
        {
          title: 'Dernières publications',
          notice: 'Cherche des vues d’exposition. Le mur vide entre les tirages fait partie de l’œuvre. Que produit cet espace ?',
        },
      ],
      lookFor: [
        'Le vide. Quelle part de l’image n’est presque rien ?',
        'Le tirage comme objet : bords, taches, plis.',
        'Les groupes. Comment les lirais-tu : comme une ligne, un nuage ou un chemin ?',
      ],
      exercise: {
        title: 'La taille de ta paume',
        steps: [
          'Choisis dix images calmes que tu as déjà : un oiseau, une pierre, une main, le ciel.',
          'Imprime-les pas plus grandes que ta paume, sur du papier ordinaire si tu veux.',
          'Garde-les une semaine dans une poche et laisse-les s’user.',
          'Dispose-les sur une table ou un mur, avec de l’espace entre elles. Déplace-les jusqu’à ce que tu n’aies plus envie d’y toucher.',
        ],
      },
    },
    ueda: {
      line: 'Des gens posés sur le sable comme les pièces d’un jeu',
      quiet: [
        {
          start: 'Une famille sur le sable. Prends ton temps.',
          question: 'Est-ce que quelqu’un en cache un autre ?',
          answer: 'Non. Chacun a son propre morceau de ciel vide : tu les lis donc un par un, comme les mots d’une ligne. C’est la famille d’Ueda, qui joue son propre rôle.',
          shoot: 'Trouve un lieu simple : une plage, un champ, un parking vide. Donne à chaque personne quelque chose à faire et de l’espace des deux côtés, et recule assez pour qu’elles restent séparées.',
        },
        {
          start: 'Une personne et un nuage. Prends ton temps.',
          question: 'Que fait ce nuage ici ?',
          answer: 'Il flotte juste au-dessus de la tête, comme un chapeau envolé. Personne ne peut déplacer un nuage, mais on peut bouger, s’accroupir et attendre que deux choses très éloignées aillent ensemble.',
          shoot: 'Sors un jour où il y a quelques petits nuages. Accroupis-toi et place l’un d’eux exactement au-dessus d’une personne, d’un arbre ou d’une cheminée.',
        },
      ],
      about:
        'Ueda (1913-2000) a vécu à Tottori, près des dunes les plus connues du Japon, devenues un studio en plein air. Les images sont mises en scène et pleines de jeu, et leur style porte un nom : « Ueda-cho », le ton Ueda.',
      works: [
        {
          title: 'Papa, maman et les enfants',
          notice: 'Parcours la ligne de gauche à droite. Que tient ou que fait chaque personne ? Imagine-les maintenant immobiles, les mains vides. Qu’est-ce qui se perd ?',
        },
        {
          title: 'Les enfants au fil de l’année',
          notice: 'Le sol est une mince bande, et le reste est du ciel. Cache le poteau de droite avec un doigt. Que retenait-il ?',
        },
        {
          title: 'Filles sur le sable',
          notice: 'Une fille est proche, et les autres rapetissent derrière. Jouent-elles ensemble, ou chacune est-elle seule ? Remarque que personne ne se touche.',
        },
      ],
      lookFor: [
        'Les intervalles. Qu’est-ce qui changerait si deux personnes se rapprochaient ?',
        'L’horizon. Est-ce un lieu, ou seulement une ligne où se tenir ?',
        'Les accessoires : un chapeau, un parapluie, un vélo. Qu’apportent-ils à la forme ?',
      ],
      exercise: {
        title: 'Des pièces sur un plateau',
        steps: [
          'Demande une demi-heure à trois personnes, et allez dans un lieu au fond tout simple.',
          'Place-les en ligne, avec de larges intervalles, et donne à chacune un objet simple.',
          'Recule beaucoup, tiens l’appareil droit et laisse plus de ciel que de sol.',
          'Déplace une personne et recommence. Quel intervalle fonctionne le mieux ?',
        ],
      },
    },
    domon: {
      line: 'La vraie vie, jamais posée : enfants et rues de l’après-guerre',
      quiet: [
        {
          start: 'Des enfants en tas. Prends ton temps.',
          question: 'Que font-ils tous ?',
          answer: 'Ils jouent à oshikura manju, un jeu où l’on se pousse pour se réchauffer. Certains rient, l’un regarde hors de l’image, et personne ne prend la pose. Le jeu est venu d’abord, la photo ensuite.',
          shoot: 'Trouve des gens occupés à un jeu ou à un travail, et demande si tu peux photographier. Reste jusqu’à ce qu’ils t’oublient, puis attends que chacun fasse quelque chose de différent.',
        },
        {
          start: 'Quelques garçons dans une rue. Prends ton temps.',
          question: 'Où le combat est-il le plus féroce : chez les garçons ou dans leurs ombres ?',
          answer: 'Ils jouent aux sabreurs, et le titre nomme deux héros : Kondo Isami et Kurama Tengu. Sous le soleil bas, les ombres s’étirent sur la route et livrent une seconde bataille, plus grande.',
          shoot: 'Sors quand le soleil est bas et que des gens bougent. Photographie-les de façon que leurs ombres prennent plus de place qu’eux.',
        },
      ],
      about:
        'Domon (1909-1990) défendait un réalisme « absolument sans mise en scène ». Au début des années 1950, ce furent les enfants de Koto, dans le Tokyo ouvrier. Vinrent ensuite des personnes vivant à Hiroshima avec les effets de la bombe, et une longue série sur les temples anciens.',
      works: [
        {
          title: 'Le cerf-volant',
          notice: 'La rue est large et presque vide. Suis le visage de l’enfant jusqu’au cerf-volant. Quelle partie de l’image te fait sentir le vent ?',
        },
        {
          title: 'Graffitis',
          notice: 'Le mur est couvert de dessins, et deux têtes sombres s’y perdent presque. Qu’as-tu vu d’abord : les dessins ou les enfants ?',
        },
      ],
      lookFor: [
        'Les visages occupés. Qui a remarqué l’appareil, et qui ne l’a pas vu ?',
        'Le sol et les murs. Que te disent-ils du lieu et de l’époque ?',
        'Le sommet de l’action. Que perdrait l’image une seconde plus tôt ?',
      ],
      exercise: {
        title: 'Savoir attendre',
        steps: [
          'Choisis un endroit où il se passe quelque chose : un étal de marché, une aire de jeux, un atelier. S’il y a des enfants, demande d’abord à un parent.',
          'Reste trente minutes, sans bouger de plus de quelques pas.',
          'Ne demande rien et n’arrange rien. Ne photographie que lorsque quelque chose change.',
          'Garde une seule image. Note ce qui s’est passé juste avant.',
        ],
      },
    },
    tomatsu: {
      line: 'Le Japon d’après-guerre, vu dans les objets, la peau et la rue',
      quiet: [
        {
          start: 'Une montre. Prends ton temps.',
          question: 'Quelle heure indique-t-elle ?',
          answer: 'Onze heures deux. Elle s’est arrêtée quand la bombe atomique est tombée sur Nagasaki, le 9 août 1945. Tomatsu l’a photographiée seize ans plus tard, seule sur un fond clair, sans rien pour adoucir ce qu’elle dit.',
          shoot: 'Trouve un objet qui a traversé quelque chose. Pose-le sur une surface unie, éclaire-le d’un seul côté et laisse de côté tout ce qui l’explique.',
        },
        {
          start: 'Une silhouette en mouvement. Prends ton temps.',
          question: 'Qu’est-ce qui est net ici ?',
          answer: 'Presque rien, et c’est ainsi que tu sens la vitesse. Le sol est devenu des traînées, et la silhouette est seule dans tout cet espace, en déséquilibre. C’est Tokyo en 1969, une année de manifestations.',
          shoot: 'Demande à quelqu’un de passer en courant. Choisis une vitesse lente, suis la personne avec l’appareil en déclenchant et laisse l’arrière-plan filer.',
        },
      ],
      about:
        'Tomatsu (1930-2012), originaire de Nagoya, a participé à la fondation du groupe de photographes VIVO en 1959 et a influencé beaucoup de ceux qui ont suivi, dont Moriyama. L’œuvre va de Nagasaki et des bases américaines aux manifestations étudiantes de Shinjuku, puis à Okinawa.',
      works: [
        {
          title: 'Manifestation 1',
          notice: 'Une silhouette court, et tout est flou autour d’elle. Court-elle vers quelque chose, ou fuit-elle ? Qu’est-ce qui te le dit dans l’image ?',
        },
        {
          title: 'Manifestation 2',
          notice: 'Presque tout le cadre est noir ou d’un blanc brûlé. De combien peu as-tu besoin pour sentir que le moment est tendu ?',
        },
      ],
      lookFor: [
        'Des objets à la place des gens. À qui était-ce ?',
        'Les surfaces : peau, verre, asphalte, métal. Laquelle pourrais-tu presque toucher ?',
        'Ce que l’image ne dit pas. Où as-tu eu besoin du titre ?',
      ],
      exercise: {
        title: 'Pièces à conviction',
        steps: [
          'Choisis un lieu qui a un passé : une gare, une vieille boutique, la cuisine de ta famille.',
          'Photographies-y dix objets ou traces, et personne.',
          'Remplis le cadre avec chacun. Laisse une lumière de côté révéler la surface.',
          'Aligne cinq images et montre-les à quelqu’un. Demande ce qui s’est passé là.',
        ],
      },
    },
    fukase: {
      line: 'Des corbeaux, une famille et une longue solitude',
      quiet: [
        {
          start: 'Un corbeau. Prends ton temps.',
          question: 'Vole-t-il, ou est-il tombé ?',
          answer: 'L’image ne le dit pas. L’aile est déployée, mais les plumes sont mouchetées de blanc, et aucun horizon n’indique où est le haut. Ce que tu décides dit peut-être quelque chose de toi.',
          shoot: 'Photographie quelque chose de sombre sur de la neige, un mur blanc ou un ciel pâle. Laisse hors du cadre tout ce qui l’expliquerait.',
        },
        {
          start: 'Un corbeau. Prends ton temps.',
          question: 'Que vois-tu vraiment de l’oiseau ?',
          answer: 'Guère plus que son contour et une patte levée. Le reste est noir, et tu le remplis de ce que tu ressens. Fukase a commencé à photographier des corbeaux vers la fin d’un mariage.',
          shoot: 'Trouve un oiseau, un arbre ou une personne devant un ciel clair. Expose pour le ciel, afin qu’ils deviennent noirs, et attends un contour qui paraît étrange.',
        },
      ],
      about:
        'Fukase (1934-2012) venait d’une famille qui tenait un studio photo à Hokkaido. Le livre Ravens, paru en 1986, est souvent cité parmi les meilleurs livres de photographie. D’autres séries suivent la famille, un chat et Yoko, à qui Fukase a été uni par le mariage.',
      works: [
        {
          title: 'Corbeau',
          notice: 'Que vois-tu vraiment de l’oiseau ? Guère plus que son contour et une patte levée. Le reste est noir, et tu le remplis de ce que tu ressens. Fukase a commencé à photographier des corbeaux vers la fin d’un mariage.',
        },
        {
          title: 'Des corbeaux dans une revue',
          notice: 'Ces pages ont paru dans Camera Mainichi en 1979. Des vols, des fils, des ombres au sol : quelle image te met mal à l’aise, et par quoi exactement ?',
        },
        {
          title: 'Kanazawa',
          notice: 'Yoko, en noir, se tient devant la mer, le vent dans les manches. Ne regarde que le contour. À quoi te fait-il penser ?',
        },
      ],
      lookFor: [
        'Le contour. Que peux-tu savoir par la seule forme ?',
        'Le grain et l’obscurité. Qu’est-ce que la lumière du jour enlèverait ?',
        'Un seul sujet, encore et encore. Quand cesse-t-il de s’agir d’oiseaux ?',
      ],
      exercise: {
        title: 'Un sujet, un sentiment',
        steps: [
          'Choisis un sentiment, et une chose ordinaire qui pourrait le porter : des corneilles, des vélos, des lampes.',
          'Photographie cette chose cinq jours différents : au crépuscule, sous la pluie, à travers une vitre.',
          'Laisse de côté tout ce qui explique le sentiment, comme les visages tristes.',
          'Mets huit images dans un ordre, puis demande à quelqu’un ce qu’il ressent.',
        ],
      },
    },
    ishiuchi: {
      line: 'Des vêtements, des peaux et des pièces qui se souviennent',
      quiet: [
        {
          start: 'Une robe. Prends ton temps.',
          question: 'Qui l’a portée ?',
          answer: 'L’image ne le dit pas, mais elle te laisse y penser : la taille, les petites fleurs, les taches. La robe vient d’Hiroshima et a survécu à la bombe atomique. Elle est éclairée comme une chose précieuse, pas comme une preuve.',
          shoot: 'Emprunte un vêtement à quelqu’un que tu aimes. Étends-le sur un drap blanc près d’une fenêtre et photographie-le juste au-dessus, comme si la personne était là.',
        },
        {
          start: 'Une paire de sandales. Prends ton temps.',
          question: 'Forment-elles une paire ?',
          answer: 'Elles sont posées comme une paire, mais un couvre-orteils est rouge et l’autre pâle. L’image ne l’explique pas. Elles viennent d’Hiroshima, et le titre ne donne qu’un numéro et le nom de la personne qui les a données.',
          shoot: 'Photographie une paire de chaussures que quelqu’un a portée des années. Pose-la sur un fond uni, dans une lumière douce, et cherche ce qui distingue la gauche de la droite.',
        },
      ],
      about:
        'Ishiuchi, qui a vu le jour en 1947, a grandi à Yokosuka, un port doté d’une grande base américaine, et a commencé par ses rues et par de vieux appartements. Sont venus ensuite des cicatrices, les affaires d’une mère et, à partir de 2007, des vêtements laissés par des personnes présentes à Hiroshima quand la bombe est tombée. Le prix Hasselblad a suivi en 2014.',
      works: [
        {
          title: 'mother’s',
          notice: 'Un rouge à lèvres usagé, plus grand que nature. Regarde la pointe usée. Que te dit-elle qu’un portrait ne pourrait pas dire ?',
        },
        {
          title: 'Apartment',
          notice: 'Un couloir sombre avec de la lumière au bout. Qu’est-ce qui te dit que des gens vivent ici ? Qu’entendrais-tu ?',
        },
      ],
      lookFor: [
        'Les traces : plis, taches, reprises. Lesquelles viennent d’une personne ?',
        'L’échelle. Que se passe-t-il quand une petite chose remplit le cadre ?',
        'La lumière et le tissu. Où l’étoffe semble-t-elle luire ?',
      ],
      exercise: {
        title: 'Un portrait sans visage',
        steps: [
          'Demande à un proche de te prêter cinq choses dont il se sert tous les jours.',
          'Pose chacune près d’une fenêtre, sur un fond uni. Sans flash.',
          'Remplis le cadre, et cherche l’usure plutôt que la beauté.',
          'Montre-lui les cinq images. Demande laquelle lui ressemble le plus.',
        ],
      },
    },
    hatakeyama: {
      line: 'Comment nous façonnons la terre, et comment elle répond',
      quiet: [
        {
          start: 'Une baie. Prends ton temps.',
          question: 'Quand as-tu remarqué le toit ?',
          answer: 'L’eau est immobile et la lumière douce : l’image paraît d’abord calme. Puis les planches deviennent des maisons. C’est Rikuzentakata, la ville natale de Hatakeyama, sept semaines après le tsunami de mars 2011.',
          shoot: 'Photographie une chose cassée comme tu photographierais un paysage : de loin, bien droit, dans une lumière douce. Laisse les autres découvrir peu à peu ce que c’est.',
        },
        {
          start: 'Un rivage en hiver. Prends ton temps.',
          question: 'Qu’y avait-il ici autrefois ?',
          answer: 'Une forêt de pins, environ soixante-dix mille arbres. Le tsunami de 2011 n’en a laissé qu’un debout. C’est la ville natale de Hatakeyama, un an après. La neige et l’eau calme n’en montrent rien : l’image a besoin de son titre et de ta mémoire.',
          shoot: 'Va là où il y avait autrefois quelque chose : une boutique, un arbre, une maison. Photographie ce qui s’y trouve maintenant, calmement et de face, et donne la date pour titre.',
        },
      ],
      about:
        'Hatakeyama, qui a vu le jour en 1958, a photographié les carrières de calcaire et les cimenteries du Japon pour Lime Works, et les explosions dans les carrières pour Blast. Depuis le tsunami de 2011, une série sur Rikuzentakata suit la ville dans la perte et la reconstruction.',
      works: [
        {
          title: '5 août 2012',
          notice: 'Des fondations en béton au premier plan, et derrière, une file de lumières et de gens. Qu’y avait-il ici avant ? Qu’apporte l’heure bleue ?',
        },
        {
          title: 'Page de la galerie',
          notice: 'Une carrière, une colline sombre, une tour derrière des gouttes de pluie, un arbre. Lesquels sont l’œuvre des humains ? Regarde encore l’arbre : pourquoi une moitié est-elle nue ?',
        },
      ],
      lookFor: [
        'La main humaine. Quelles lignes la nature ne tracerait-elle jamais ?',
        'La distance. Pourquoi personne n’est-il proche ?',
        'Des dates pour titres. Qu’ajoute une date à un paysage ?',
      ],
      exercise: {
        title: 'Avant que ça change',
        steps: [
          'Trouve un lieu qui sera différent dans un an : un chantier, un champ, une berge.',
          'Place-toi là où tu pourras revenir. Note l’endroit et l’objectif.',
          'Tiens l’appareil droit et choisis une lumière douce. Que la date soit le seul titre.',
          'Reviens une fois par mois. Après trois visites, note ce qui a changé.',
        ],
      },
    },
    shiga: {
      line: 'Des scènes de nuit, créées avec les gens du lieu',
      quiet: [
        {
          start: 'Une cabane au bord de l’eau, la nuit. Prends ton temps.',
          question: 'As-tu vu le visage ?',
          answer: 'Quelqu’un est dans l’eau jusqu’au menton et te regarde. L’éblouissement et la forme blanche attirent d’abord l’œil : le visage arrive tard, et toute la scène change alors.',
          shoot: 'À la nuit tombée, demande à quelqu’un de se placer là où on le remarque à peine. Éclaire vivement autre chose, et regarde combien de temps il faut pour le trouver.',
        },
        {
          start: 'Deux personnes dans la nuit. Prends ton temps.',
          question: 'Qu’est-ce qui pousse derrière elles ?',
          answer: 'Un arbre déraciné, les racines en l’air. Le flash le montre dur et net, et le noir cache tout ce qui pourrait l’expliquer. Une chose réelle ressemble alors à un rêve.',
          shoot: 'À la nuit tombée, demande à quelqu’un de se tenir dehors avec quelque chose de grand : une branche, un drap, une échelle. Utilise le flash, et laisse le reste du monde devenir noir.',
        },
      ],
      about:
        'Shiga, qui a vu le jour en 1980, a choisi de vivre à Kitakama, un petit village sur la côte de Miyagi, pour en photographier les fêtes et créer des images étranges avec le voisinage. Le tsunami de 2011 a frappé le village. La série Rasen Kaigan, « côte en spirale », réunit les deux époques, avant et après.',
      works: [
        {
          title: 'Deux personnes et un arbre',
          notice: 'Qu’est-ce qui pousse derrière elles ? Un arbre déraciné, les racines en l’air. Le flash le montre dur et net, et le noir cache tout ce qui pourrait l’expliquer. Une chose réelle ressemble alors à un rêve.',
        },
        {
          title: 'Rita',
          notice: 'Une petite silhouette est assise dans le coin, et une chose immense et sombre est étendue au sol. Quelle histoire as-tu inventée, et quel détail l’a fait naître ?',
        },
        {
          title: 'Œuvres',
          notice: 'Choisis une image de la liste et devine comment elle a été faite avant de l’ouvrir. Quelle partie était vraiment là ?',
        },
        { title: 'Dernières publications' },
      ],
      lookFor: [
        'Le flash. Que montre-t-il que la lumière du jour ne montrerait pas ?',
        'Des choses impossibles qui étaient vraiment là. Comment est-ce fait ?',
        'Les gens dans l’image. Qu’ont-ils dû accepter ?',
      ],
      exercise: {
        title: 'Fabriquer un rêve',
        steps: [
          'Écris un rêve ou une histoire de famille en deux phrases.',
          'Choisis-en une image, et construis-la avec ce que tu as chez toi. Sans retouche ensuite.',
          'Demande à quelqu’un d’y figurer, et décidez ensemble de sa pose.',
          'Photographie-la de nuit au flash. Montre-la sans l’histoire, et demande ce que les gens voient.',
        ],
      },
    },
  },
};
