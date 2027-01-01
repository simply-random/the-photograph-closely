import type { Messages } from './en';

export const es: Messages = {
  ui: {
    lead: 'Elige un nombre. Primero mira, después lee y luego sal a probarlo.',
    all: 'Todos los fotógrafos',
    'group.street': 'Calle, puesta en escena y tiempo',
    'group.everyday': 'Luz y vida cotidiana',
    'group.color': 'Color y oficio',
    'group.own': 'Añadidos por ti',
    add: 'Añadir fotógrafo',
    done: 'Ejercicio hecho',
    hasNotes: 'Con notas',
    footer: 'Los dibujos son nuestros. Las fotografías pertenecen a sus autores y las muestran los sitios que las alojan.',
    rights: '© 2026 The Photograph, Closely. Todos los derechos reservados.',
    damaged: 'No se pudieron leer tus notas guardadas. Se han apartado en este dispositivo y la aplicación ha empezado de cero.',
    saveFailed: 'Tus cambios no se están guardando. El almacenamiento de este navegador está lleno o desactivado.',
    removed: 'Has quitado a {name}',
    undo: 'Deshacer',
    close: 'Cerrar',
    cancel: 'Cancelar',

    look: 'Mira',
    choose: 'Qué mirar',
    looked: 'Ya he mirado. ¿En qué debería fijarme?',
    noLinks: 'Todavía no hay enlaces. Edita esta ficha para añadir alguno.',
    lookFor: 'Fíjate en',
    ask: 'Pregúntale a cada foto',
    try: 'Pruébalo: {title}',
    tried: 'Ya lo he hecho',
    notes: 'Tus notas',
    notesHint: '¿Qué has visto que te gustaría probar?',
    notesSaved: 'Se guardan en este dispositivo mientras escribes.',
    offline: 'No tienes conexión. La guía y tus notas siguen funcionando, pero las fotos necesitan conexión.',
    show: 'Mostrar desde {site}',
    visit: '{site} verá tu visita.',
    loading: 'Cargando desde {site}. Puede tardar unos segundos.',
    nothing: '¿No aparece nada?',
    openOn: 'Abrir en {site}',
    see: 'Ver {title}',
    seeSite: 'Ver el sitio',
    opens: 'Se abre {site}. Después, vuelve aquí.',
    nude: 'Incluye desnudos.',
    'kind.feed': 'Publicaciones de Instagram',
    'kind.post': 'Publicación de Instagram',
    'kind.photo': 'Foto de Flickr',

    edit: 'Editar',
    editTitle: 'Editar fotógrafo',
    name: 'Nombre',
    links: 'Enlaces, uno por línea',
    linksHint: 'Aquí se pueden mostrar perfiles y publicaciones de Instagram, y fotos sueltas de Flickr. Los demás enlaces se abren en el navegador.',
    noName: 'Escribe un nombre.',
    badLink: '«{link}» no es un enlace web. Pon un enlace en cada línea.',
    save: 'Guardar',
    remove: 'Quitar fotógrafo',

    settings: 'Ajustes',
    language: 'Idioma',
    auto: 'Igual que el dispositivo',
    colors: 'Colores',
    light: 'Claro',
    dark: 'Oscuro',
    backup: 'Copia de seguridad',
    backupHint: 'Tus notas y los fotógrafos que añades se guardan solo en este dispositivo. Guarda una copia de seguridad para trasladarlos o conservarlos a salvo.',
    backupSave: 'Guardar una copia',
    backupRestore: 'Restaurar una copia',
    backupBad: 'Ese archivo no es una copia de seguridad de esta aplicación. No se ha cambiado nada.',
    backupAsk: 'Esto reemplaza todas las notas y los fotógrafos añadidos en este dispositivo.',
    replace: 'Reemplazar',
    restored: 'Copia de seguridad restaurada.',
    privacy: 'Privacidad',
    privacyText:
      'Sin cuenta, anuncios ni rastreo. No se carga nada de Instagram ni de Flickr hasta que tocas para mostrarlo. A partir de ahí, el sitio puede ver tu visita, como si lo hubieras abierto tú.',
  },
  questions: [
    '¿De dónde viene la luz y qué tan dura es?',
    '¿A qué distancia se tomó la foto y a qué altura estaba la cámara?',
    '¿Qué está nítido, qué no, y adónde van primero tus ojos?',
    '¿Qué se quedó fuera del encuadre?',
    '¿Por qué este momento y no un segundo después?',
  ],
  guides: {
    moriyama: {
      line: 'Calles en un blanco y negro duro, fotografiadas sobre la marcha',
      about:
        'Moriyama recorre la ciudad con una cámara compacta y fotografía deprisa, una imagen tras otra. A finales de los años sesenta, la revista Provoke hizo famoso su aspecto áspero, movido y desenfocado: «are, bure, boke».',
      works: [
        {
          title: 'Últimas publicaciones',
          notice:
            'La fundación mezcla fotografías con libros y noticias de exposiciones. Elige una fotografía y busca su zona más negra. ¿Qué esconde el negro? ¿Sería mejor la imagen si pudieras verlo?',
        },
        {
          title: 'Galería de fotos',
          notice: 'Pasa diez imágenes rápido, sin detenerte. ¿Cuál recuerdas todavía? Vuelve a ella y averigua por qué.',
        },
      ],
      lookFor: [
        'Negros que se tragan el detalle. ¿Qué queda cuando desaparecen los grises medios?',
        'Inclinación, movimiento y grano. ¿Parecen errores, o se parecen a caminar?',
        'Carteles, letreros y escaparates. ¿Cuántas veces el motivo ya es una imagen?',
      ],
      exercise: {
        title: 'Un paseo, treinta fotos',
        steps: [
          'Pon la cámara en blanco y negro, a ISO 3200 y con su objetivo más angular.',
          'Camina veinte minutos por una calle que conozcas. Lleva la cámara a la altura del pecho y no mires la pantalla.',
          'Toma treinta fotos sin revisar ninguna.',
          'Espera un día y quédate con tres. Escribe qué tienen esas tres que no tengan las demás.',
        ],
      },
    },
    araki: {
      line: 'La vida como diario fotográfico: Tokio, flores, personas cercanas',
      about:
        'En 1971 Araki publicó Sentimental Journey, un pequeño libro con fotos de su luna de miel, y desde entonces trata la fotografía como un diario. Gran parte de la obra es explícita, y la forma en que Araki trabajaba con modelos ha recibido críticas públicas. Esta guía se queda con las flores y el diario.',
      works: [
        {
          title: 'Flower Rondeau',
          notice: 'La flor está tan cerca que deja de ser un adorno. ¿Se está abriendo o ya se marchita? Fíjate en lo que el color y el flash le hacen a algo tan suave.',
        },
        {
          title: 'Sentimental Journey',
          notice: 'Son fotos privadas que se hicieron públicas. ¿Cuáles podrían ser del viaje de cualquiera? ¿Qué hace que formen un conjunto?',
        },
        { title: 'Página de la galería' },
      ],
      lookFor: [
        'Cercanía. ¿La foto parece consentida o arrebatada?',
        'Vida y decadencia juntas. ¿Dónde ves las dos en un mismo encuadre?',
        'Orden. ¿Qué gana una foto sencilla gracias a la anterior?',
      ],
      exercise: {
        title: 'Siete días, una flor',
        steps: [
          'Compra o corta una flor y ponla cerca de una ventana.',
          'Fotografíala una vez al día durante siete días, tan cerca como tu objetivo pueda enfocar.',
          'No la arregles cuando empiece a marchitarse.',
          'Pon las siete fotos en orden. Debajo de cada una, añade una línea sobre tu propio día.',
        ],
      },
    },
    hosoe: {
      line: 'Fotografías puestas en escena como teatro, con bailarines y escritores',
      about:
        'Hosoe participó en la fundación del grupo de fotógrafos VIVO en 1959 y creó imágenes junto con artistas escénicos. Ordeal by Roses se hizo con el escritor Yukio Mishima. Kamaitachi se hizo en el campo con el bailarín Tatsumi Hijikata.',
      works: [
        {
          title: 'Kamaitachi',
          notice: 'Una actuación en un paisaje real. ¿Qué es actuado y qué estaba allí de todos modos? Pregúntate cómo cambiaría la imagen sin el cielo, o sin el suelo.',
        },
        {
          title: 'Ordeal by Roses',
          notice: 'Un rostro famoso se usa como un objeto dentro de una historia. ¿Qué sabes solo por la imagen y qué es pura suposición?',
        },
        { title: 'Más obras' },
      ],
      lookFor: [
        'Gesto. ¿Qué dice el cuerpo que un rostro no podría decir?',
        'Luz dura y sombra profunda. ¿Qué formas existen solo gracias a ellas?',
        '¿Quién hizo la imagen: quien estaba tras la cámara, quien actuaba o ambas partes?',
      ],
      exercise: {
        title: 'Dirige un gesto',
        steps: [
          'Pide a un amigo o a una amiga que represente una palabra, como «viento» o «espera», sin usar la cara.',
          'Usa una sola lámpara desde un lado y apaga todo lo demás.',
          'Fotografía en blanco y negro. Muévete tú alrededor en lugar de pedirle que gire.',
          'Enseña la mejor foto a otra persona y pregúntale qué palabra ve.',
        ],
      },
    },
    sugimoto: {
      line: 'Mar, cine y tiempo, en película de gran formato',
      about:
        'Sugimoto trabaja en series largas, cada una construida sobre una regla sencilla. Seascapes coloca el horizonte a media altura del encuadre, siempre. En Theaters, la exposición dura lo mismo que la película que se proyecta.',
      works: [
        {
          title: 'Seascapes',
          notice: 'El encuadre nunca cambia, y por eso todo lo demás se hace visible: aire, agua, luz. Pon dos juntas y anota solo lo que las diferencia.',
        },
        {
          title: 'Theaters',
          notice: 'Una película entera se ha convertido en un rectángulo blanco. También es la lámpara que ilumina la sala. ¿Qué puedes ver solo gracias a él?',
        },
        {
          title: 'Dioramas',
          notice: 'Son vitrinas de museo, no escenas vivas. ¿Qué te hizo creértelas, aunque fuera un momento? ¿Qué las delata?',
        },
      ],
      lookFor: [
        'La regla que hay detrás de cada serie. ¿Puedes decirla en una frase?',
        'Lo que se ha dejado fuera: personas, fechas, color, sucesos.',
        'Tiempo. ¿Es un instante, una hora o ningún tiempo en absoluto?',
      ],
      exercise: {
        title: 'Diez horizontes',
        steps: [
          'Busca una vista con un horizonte claro: mar, campo o tejados.',
          'Pon el horizonte exactamente en el centro. Anota dónde te colocas y qué objetivo usas.',
          'Vuelve en diez momentos distintos, con cualquier tiempo, y toma la misma foto.',
          'Mira las diez juntas. ¿Qué diferencias no habías notado nunca?',
        ],
      },
    },
    kawauchi: {
      line: 'Cosas pequeñas en una luz clara y pálida',
      about:
        'Kawauchi se dio a conocer en 2001 con libros como Utatane, en su mayoría fotos cuadradas hechas con una Rolleiflex. Illuminance, de 2011, reúne quince años de trabajo. Las cosas corrientes se sitúan una al lado de otra y se transforman entre sí.',
      works: [
        {
          title: 'Utatane',
          notice: 'Luces, agua, una pompa de jabón, una red. Elige dos imágenes vecinas en la página: ¿qué comparten? Busca la forma y la luz antes que el significado.',
        },
        {
          title: 'Illuminance',
          notice: 'Una gota de agua en una hoja puede brillar tanto como el sol. En cada foto, busca el punto más luminoso. ¿Es el motivo, o solo te lleva hasta él?',
        },
        { title: 'Últimas publicaciones' },
      ],
      lookFor: [
        'La luz como motivo. ¿Qué está tocando? ¿Es importante esa cosa?',
        'Azul pálido y sombra suave. ¿Con qué poco contraste basta?',
        'Parejas. ¿Qué dicen dos fotos juntas que ninguna dice por separado?',
      ],
      exercise: {
        title: 'Tres parejas en casa',
        steps: [
          'Quédate en casa una hora y sigue la luz del día de una habitación a otra.',
          'Toma veinte fotos cuadradas de cosas pequeñas, cada una un poco más clara de lo que sugiere la cámara.',
          'Forma tres parejas que compartan una forma, un color o un tipo de luz.',
          'Escribe una palabra para cada pareja, pero que no sea el nombre de nada que aparezca en ella.',
        ],
      },
    },
    hamada: {
      line: 'Vida cotidiana en luz suave, con espacio alrededor',
      about:
        'Hamada se dio a conocer por sus fotografías de dos niños que van creciendo, publicadas en 2012 en el libro Haru and Mina. Muchas de las fotos de Flickr llevan la etiqueta Pentax 67II, una cámara de película de medio formato.',
      works: [
        {
          title: 'Dos niños en un parque',
          notice: 'Los niños ocupan muy poco del encuadre y, aun así, los encuentras enseguida. Están sobre un césped despejado, sin nada que los agobie. Tápalos con un dedo: ¿sigue habiendo una foto?',
        },
        {
          title: 'Camino junto a una valla',
          notice: '¿Cuánto tardaste en ver al niño? Ramas, valla y flores llevan al mismo hueco pequeño. El color más vivo no es el motivo.',
        },
        {
          title: 'Columpio, desde atrás',
          notice: 'No se ve la cara. ¿Qué te dice cómo se siente? Fíjate en cómo las dos cadenas enmarcan la figura y en cómo las flores pálidas hacen resaltar la camisa, más oscura.',
        },
        {
          title: 'Flores y un columpio vacío',
          notice: 'Algo grande y desenfocado cubre buena parte del encuadre. Te sitúa detrás de la rama, mirando a través de ella. ¿Quién crees que acaba de irse?',
        },
        { title: 'Últimas publicaciones' },
        { title: 'Sitio oficial' },
      ],
      lookFor: [
        'Distancia. ¿Dónde te habrías puesto tú y cuánto más cerca queda eso?',
        'Tonos pálidos y luminosos. ¿Qué partes son casi blancas? ¿Importa?',
        'Rostros que miran a otro lado. ¿Qué dicen en su lugar la postura y el espacio?',
      ],
      exercise: {
        title: 'Diez pasos atrás',
        steps: [
          'Elige a alguien que esté haciendo algo corriente y pregúntale si puedes hacerle fotos.',
          'Toma la foto que tomarías normalmente.',
          'Retrocede diez pasos. Espera hasta que nada toque su silueta y vuelve a tomarla.',
          'Haz la segunda un poco más clara de lo que sugiere la cámara. Compara las dos.',
        ],
      },
    },
    kawashima: {
      line: 'Retratos cercanos y cálidos que nunca piden una pose',
      about:
        'Kawashima pasó un año fotografiando a una niña pequeña en la isla de Sado, a lo largo de las cuatro estaciones. El libro, Mirai-chan, salió en 2011 y se convirtió en un superventas en Japón.',
      works: [
        {
          title: 'Obras',
          notice: 'Abre el libro de la niña de rojo en la mesa. Llanto, comida, mocos: nada está embellecido. ¿Qué tan cerca estaba la cámara y qué tan acostumbrada a ella estaba la niña?',
        },
        { title: 'Últimas publicaciones' },
      ],
      lookFor: [
        'Color fuerte y sencillo, a menudo rojo. ¿Qué le hace al ambiente?',
        'Altura de la cámara. ¿Miras a la persona desde arriba o a los ojos?',
        'Momentos justo antes o justo después de la foto «buena».',
      ],
      exercise: {
        title: 'Una persona, una hora',
        steps: [
          'Pide una hora a alguien que conozcas bien. Si es menor, pide permiso también a su madre o a su padre.',
          'Comparte con esa persona una actividad, como cocinar o pasear, y ten la cámara a mano.',
          'Quédate a la altura de sus ojos, a uno o dos pasos. Nunca pidas una sonrisa.',
          'Quédate con cinco fotos. Elige al menos una que no se parezca en nada a un retrato.',
        ],
      },
    },
    okuyama: {
      line: 'Filtraciones de luz, desenfoque y emoción, entre el arte y el cine',
      about:
        'Okuyama nació en Tokio en 1991 y se dedica tanto a la fotografía como a la dirección de cine. El libro Bacon Ice Cream ganó el Kodansha Publishing Culture Award de fotografía en 2016.',
      works: [
        {
          title: 'Fotografías',
          notice: 'Mira la página foto a foto. Cuando la luz quema parte del encuadre, ¿de qué sigues teniendo certeza? Percibe el ambiente antes de ponerle nombre al motivo.',
        },
        {
          title: 'Últimas publicaciones',
          notice: 'Fotogramas y carteles de cine conviven con fotografías. ¿Qué imágenes te dan ganas de saber qué pasa después?',
        },
      ],
      lookFor: [
        'Sobreexposición y destellos. ¿Qué esconden y qué añaden?',
        'Algo entre el motivo y tú: cristal, bruma, movimiento.',
        'Historia. ¿Parece que la foto está en medio de una escena?',
      ],
      exercise: {
        title: 'Hacia la luz',
        steps: [
          'Sal en la última hora de sol y ponte de cara a él. Nunca mires al sol a través de un visor óptico.',
          'Toma diez fotos dos pasos más claras de lo que sugiere la cámara.',
          'Toma otras diez a través de algo: una ventana, una cortina, una bolsa de plástico.',
          'Quédate con las tres que transmitan más, aunque no haya nada nítido en ellas.',
        ],
      },
    },
    ninagawa: {
      line: 'Flores y fantasía con el color al máximo',
      about:
        'Ninagawa se dedica a la fotografía y a la dirección de cine, y ha ganado el Premio Kimura Ihei. Sus imágenes han llenado más de 120 libros, además de salas enteras de color y luz.',
      works: [
        {
          title: 'Fotografía',
          notice: 'La página es un muro de cuadraditos. Aléjate de la pantalla: ¿cuáles te siguen llamando? Abre uno y cuenta sus colores. Seguramente son menos de los que creías.',
        },
        {
          title: 'Últimas publicaciones',
          notice: 'Muchas muestran salas en las que se puede entrar. ¿Dónde acaba la fotografía y dónde empieza el espacio?',
        },
      ],
      lookFor: [
        'Un color que domina el encuadre y otro que le planta cara.',
        '¿Real o artificial? Busca flores que podrían ser cualquiera de las dos cosas.',
        'Encuadres llenos hasta el borde. ¿Dónde pueden descansar tus ojos?',
      ],
      exercise: {
        title: 'Llénalo de un solo color',
        steps: [
          'Elige un color intenso antes de salir de casa.',
          'Ve a un mercado o a una floristería y pregunta si puedes tomar fotos.',
          'Llena todo el encuadre con tu color y luego deja entrar un trocito de su opuesto.',
          'Sube la saturación hasta que sea demasiada y luego baja un punto.',
        ],
      },
    },
    yamamoto: {
      line: 'Copias diminutas, viradas y gastadas, hechas para tenerlas en la mano',
      about:
        'Yamamoto estudió pintura antes que fotografía. Las copias suelen ser más pequeñas que una mano, estar viradas con té, pintadas, arrugadas o rasgadas, y mostrarse en grupos por la pared. Entre la obra más reciente hay ambrotipos, imágenes únicas sobre vidrio.',
      works: [
        {
          title: 'Página de la galería',
          notice: 'Lee las medidas junto a las imágenes y levanta la mano para comparar. ¿Cómo cambia una foto cuando tienes que acercarte para verla?',
        },
        {
          title: 'Últimas publicaciones',
          notice: 'Busca vistas de una exposición. La pared vacía entre las copias es parte de la obra. ¿Qué hace ese espacio?',
        },
      ],
      lookFor: [
        'Vacío. ¿Qué parte de la imagen es casi nada?',
        'La copia como objeto: bordes, manchas, pliegues.',
        'Grupos. ¿Cómo los leerías: como una línea, una nube o un camino?',
      ],
      exercise: {
        title: 'Del tamaño de tu palma',
        steps: [
          'Elige diez fotos tranquilas que ya tengas: un pájaro, una piedra, una mano, el cielo.',
          'Imprímelas a un tamaño no mayor que tu palma, en papel corriente si quieres.',
          'Llévalas en el bolsillo una semana y deja que se gasten.',
          'Colócalas en una mesa o en la pared, con espacio entre ellas. Muévelas hasta que ya no quieras moverlas más.',
        ],
      },
    },
  },
};
