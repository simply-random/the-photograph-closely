import type { Messages } from './en';

export const fr: Messages = {
  ui: {
    lead: 'Choisis un nom. Regarde d’abord, lis ensuite, puis sors et essaie à ton tour.',
    all: 'Tous les photographes',
    'group.street': 'Rue, mise en scène et temps',
    'group.everyday': 'Lumière et vie quotidienne',
    'group.color': 'Couleur et savoir-faire',
    'group.own': 'Tes ajouts',
    add: 'Ajouter un photographe',
    done: 'Exercice fait',
    hasNotes: 'Avec notes',
    footer: 'Les dessins sont de nous. Les photos appartiennent à leurs photographes et sont affichées par les sites qui les hébergent.',
    rights: '© 2026 The Photograph, Closely. Tous droits réservés.',
    damaged: 'Impossible de lire tes notes enregistrées. Elles ont été mises de côté sur cet appareil, et l’application est repartie de zéro.',
    saveFailed: 'Tes modifications ne sont pas enregistrées. Le stockage de ce navigateur est plein ou désactivé.',
    removed: 'Fiche supprimée : {name}',
    undo: 'Annuler',
    close: 'Fermer',
    cancel: 'Annuler',

    look: 'Regarder',
    choose: 'Que regarder',
    looked: 'J’ai regardé. Que faut-il remarquer ?',
    noLinks: 'Pas encore de liens. Modifie cette fiche pour en ajouter.',
    lookFor: 'À observer',
    ask: 'À demander à chaque photo',
    try: 'Essaie : {title}',
    tried: 'Je l’ai fait',
    notes: 'Tes notes',
    notesHint: 'Qu’as-tu vu que tu aimerais essayer ?',
    notesSaved: 'Enregistrées sur cet appareil pendant que tu écris.',
    offline: 'Tu es hors ligne. Le guide et tes notes fonctionnent toujours, mais il faut une connexion pour les photos.',
    show: 'Afficher depuis {site}',
    visit: '{site} verra ta visite.',
    loading: 'Chargement depuis {site}. Cela peut prendre quelques secondes.',
    nothing: 'Rien ne s’affiche ?',
    openOn: 'Ouvrir sur {site}',
    see: 'Voir {title}',
    seeSite: 'Voir le site',
    opens: 'Ouvre {site}. Reviens ici ensuite.',
    nude: 'Contient des photos de nu.',
    'kind.feed': 'Publications Instagram',
    'kind.post': 'Publication Instagram',
    'kind.photo': 'Photo Flickr',

    edit: 'Modifier',
    editTitle: 'Modifier le photographe',
    name: 'Nom',
    links: 'Liens, un par ligne',
    linksHint: 'Les profils et publications Instagram, ainsi que les photos Flickr individuelles, peuvent s’afficher ici. Les autres liens s’ouvrent dans le navigateur.',
    noName: 'Saisis un nom.',
    badLink: '« {link} » n’est pas un lien web. Mets un lien par ligne.',
    save: 'Enregistrer',
    remove: 'Supprimer le photographe',

    settings: 'Réglages',
    language: 'Langue',
    auto: 'Comme l’appareil',
    colors: 'Couleurs',
    light: 'Clair',
    dark: 'Sombre',
    backup: 'Sauvegarde',
    backupHint: 'Tes notes et les fiches que tu as ajoutées ne sont conservées que sur cet appareil. Enregistre une sauvegarde pour les transférer ou les garder en lieu sûr.',
    backupSave: 'Enregistrer une sauvegarde',
    backupRestore: 'Restaurer une sauvegarde',
    backupBad: 'Ce fichier n’est pas une sauvegarde de cette application. Rien n’a été modifié.',
    backupAsk: 'Cela remplace toutes les notes et toutes les fiches ajoutées sur cet appareil.',
    replace: 'Remplacer',
    restored: 'Sauvegarde restaurée.',
    privacy: 'Confidentialité',
    privacyText:
      'Ni compte, ni publicité, ni pistage. Rien ne se charge depuis Instagram ou Flickr tant que tu n’as pas touché le bouton pour l’afficher. Ensuite, le site peut voir ta visite, comme si tu l’avais ouvert toi-même.',
  },
  questions: [
    'D’où vient la lumière, et à quel point est-elle dure ?',
    'De quelle distance la photo a-t-elle été prise, et à quelle hauteur était l’appareil ?',
    'Qu’est-ce qui est net, qu’est-ce qui ne l’est pas, et où ton regard va-t-il en premier ?',
    'Qu’est-ce qui a été laissé hors du cadre ?',
    'Pourquoi cet instant, et pas une seconde plus tard ?',
  ],
  guides: {
    moriyama: {
      line: 'La rue dans un noir et blanc dur, saisie en marchant',
      about:
        'Moriyama parcourt la ville avec un appareil compact et photographie vite, une image après l’autre. À la fin des années 1960, la revue Provoke a rendu célèbre son style brut, bougé et flou : « are, bure, boke ».',
      works: [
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
  },
};
