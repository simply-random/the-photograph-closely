import type { Messages } from './en';

export const es: Messages = {
  ui: {
    lead: 'Elige un nombre. Primero mira, después lee y luego sal a probarlo.',
    all: 'Todos los fotógrafos',
    today: 'La fotografía de hoy',
    'group.street': 'Calle, puesta en escena y tiempo',
    'group.everyday': 'Luz y vida cotidiana',
    'group.color': 'Color y oficio',
    footer: 'Los dibujos son nuestros. Las fotografías pertenecen a sus autores y las muestran los sitios que las alojan.',
    rights: '© 2027 The Photograph, Closely. Todos los derechos reservados.',
    damaged: 'No se pudieron leer tus datos guardados. Se han apartado en este dispositivo y la aplicación ha empezado de cero.',
    saveFailed: 'Tus cambios no se están guardando. El almacenamiento de este navegador está lleno o desactivado.',
    close: 'Cerrar',
    cancel: 'Cancelar',

    look: 'Mira',
    choose: 'Qué mirar',
    looked: 'Ya he mirado. ¿En qué debería fijarme?',
    lookFor: 'Fíjate en',
    try: 'Pruébalo: {title}',
    offline: 'No tienes conexión. La guía sigue funcionando, pero las fotos necesitan conexión.',
    show: 'Mostrar desde {site}',
    visit: '{site} verá tu visita.',
    loading: 'Cargando desde {site}. Puede tardar unos segundos.',
    nothing: '¿No aparece nada?',
    openOn: 'Abrir en {site}',
    see: 'Ver {title}',
    seeSite: 'Ver el sitio',
    opens: 'Se abre {site}. Después, vuelve aquí.',
    nude: 'Incluye desnudos.',

    'quiet.look': 'Mirar',
    'quiet.looked': 'Ya he mirado',
    'quiet.tell': 'Dímelo',
    'quiet.add': 'Añadir tu foto',
    'quiet.stays': 'Se queda en este dispositivo.',
    'quiet.beside': 'Ver la tuya al lado',
    'quiet.eye': '¿Adónde va primero tu mirada en cada una?',
    'quiet.another': 'Probar otra foto',
    'quiet.remove': 'Quitar la tuya',
    'quiet.you': 'Tú',
    'quiet.yours': 'Tu fotografía',
    'quiet.bad': 'Ese archivo no se pudo abrir como foto. Prueba con otro.',
    'quiet.notSaved': 'No se pudo guardar tu foto. El almacenamiento de este navegador está lleno o desactivado.',
    'quiet.notRemoved': 'No se pudo quitar tu foto. Inténtalo de nuevo.',
    'quiet.more': 'Más imágenes y la guía',

    settings: 'Ajustes',
    language: 'Idioma',
    auto: 'Igual que el dispositivo',
    colors: 'Colores',
    light: 'Claro',
    dark: 'Oscuro',
    backup: 'Copia de seguridad',
    backupHint: 'Tus fotos se guardan solo en este dispositivo. Guarda una copia de seguridad para trasladarlas o conservarlas a salvo.',
    backupSave: 'Guardar una copia',
    backupRestore: 'Restaurar una copia',
    backupBad: 'Ese archivo no es una copia de seguridad de esta aplicación. No se ha cambiado nada.',
    backupAsk: 'Esto reemplaza todo lo guardado en este dispositivo, incluidas tus fotos.',
    replace: 'Reemplazar',
    restored: 'Copia de seguridad restaurada.',
    privacy: 'Privacidad',
    privacyText:
      'Sin cuenta, anuncios ni rastreo. No se carga nada de otros sitios hasta que tocas para mostrarlo. A partir de ahí, el sitio puede ver tu visita, como si lo hubieras abierto tú.',
  },
  guides: {
    moriyama: {
      line: 'Calles en un blanco y negro duro, fotografiadas sobre la marcha',
      quiet: [
        {
          start: 'Una calle de noche. Tómate tu tiempo.',
          question: '¿Qué está pasando aquí?',
          answer: 'Cuesta decirlo, y así debe ser. Es Tokio, el 21 de octubre de 1969, una noche de protesta masiva. Hay una pequeña figura en la calzada, y el resplandor, el grano y la inclinación transmiten la alarma que una imagen nítida disiparía.',
          shoot: 'Cuando oscurezca, busca una calle con una luz muy intensa. Inclina la cámara, no esperes a que esté firme y quédate con la imagen que se parezca a estar allí.',
        },
        {
          start: 'Un perro callejero. Tómate tu tiempo.',
          question: '¿Pasarías al lado de este perro?',
          answer: 'La cámara está baja, casi a la altura del perro, así que os encontráis cara a cara. El pelaje es casi negro puro, y tu mente completa el resto.',
          shoot: 'Agáchate hasta estar tan abajo como tu motivo. Fotografíalo con luz dura, pásalo a blanco y negro y sube el contraste hasta que se cierren las sombras.',
        },
      ],
      about:
        'Moriyama recorre la ciudad con una cámara compacta y fotografía deprisa, una imagen tras otra. A finales de los años sesenta, la revista Provoke hizo famoso su aspecto áspero, movido y desenfocado: «are, bure, boke».',
      works: [
        {
          title: 'Perro callejero',
          notice: '¿Pasarías al lado de este perro? La cámara está baja, casi a la altura del perro, así que os encontráis cara a cara. El pelaje es casi negro puro, y tu mente completa el resto.',
        },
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
      quiet: [
        {
          start: 'Un pequeño diablo. Tómate tu tiempo.',
          question: '¿De qué tamaño es?',
          answer: 'Es un juguete, uno de los muchos que hay en casa de Araki, entre flores artificiales. De cerca, a su misma altura y rodeado de oscuridad, tiene la presencia de un retrato.',
          shoot: 'Elige un juguete o un adorno de casa. Ponte a la altura de sus ojos, ilumínalo desde un lado y fotografíalo como si fuera una persona.',
        },
        {
          start: 'Un paso de peatones. Tómate tu tiempo.',
          question: '¿Por qué está el poste en la imagen?',
          answer: 'Casi todo el mundo se apartaría para evitarlo. Aquí está justo delante y parte la calle en dos pequeñas escenas: una a la izquierda y otra a la derecha. Un obstáculo puede sostener una imagen.',
          shoot: 'Busca algo que estorbe: un poste, un árbol, el marco de una ventana. No lo esquives. Úsalo para dividir la imagen en dos, con algo que ocurra a cada lado.',
        },
      ],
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
      quiet: [
        {
          start: 'Una figura que corre. Tómate tu tiempo.',
          question: '¿Es una persona o una criatura?',
          answer: 'Es el bailarín Tatsumi Hijikata. Contra el cielo claro no hay rostro, solo una forma, y tu mente decide qué es.',
          shoot: 'Pide a alguien que se mueva con el cielo claro detrás. Agáchate y oscurece la imagen hasta que solo quede su forma.',
        },
        {
          start: 'Unos rostros en la oscuridad. Tómate tu tiempo.',
          question: '¿Cuántos rostros hay?',
          answer: 'Tres. La mujer mayor tiene la luz. Un rostro se asoma por la izquierda y otro, a la derecha, casi se pierde en el negro. La luz decide a quién encuentras primero.',
          shoot: 'Pide a dos personas que se sienten muy juntas en una habitación oscura con una sola lámpara. Mueve la lámpara hasta que un rostro se vea claro y el otro casi desaparezca.',
        },
      ],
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
      quiet: [
        {
          start: 'Tres fotografías del mar. Empieza por la primera.',
          question: '¿Qué hay que ver cuando no hay casi nada?',
          answer: 'Una línea en el centro. El resto es luz y aire. Las otras dos tienen el mismo encuadre, así que solo ves lo que ha cambiado.',
          shoot: 'Elige una vista. Pon el horizonte justo en el centro y fotografíala igual a tres horas distintas.',
        },
        {
          start: 'Un cine vacío. Tómate tu tiempo.',
          question: '¿Qué película están poniendo?',
          answer: 'Toda entera. El obturador estuvo abierto durante toda la película, así que cada escena cayó en el mismo sitio y juntas sumaron blanco. Esa luz es también la que te muestra la sala.',
          shoot: 'Apoya el móvil en algo firme y haz la exposición más larga que permita, de una pantalla o del tráfico. Mira qué suma el tiempo.',
        },
      ],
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
      quiet: [
        {
          start: 'Una hoja. Tómate tu tiempo.',
          question: '¿Qué parte de esta imagen está nítida?',
          answer: 'La gota y un poco de la hoja que la rodea. Todo lo demás es suave, y así algo diminuto se convierte en el mundo entero.',
          shoot: 'Busca algo más pequeño que una moneda. Acércate todo lo que tu cámara pueda enfocar y deja suave lo demás.',
        },
        {
          start: 'Una colina tras la puesta de sol. Tómate tu tiempo.',
          question: '¿Qué son las lucecitas?',
          answer: 'Luciérnagas, abajo, en la oscuridad. Unas son puntos y otras, trazos, porque el obturador siguió abierto mientras volaban. La oscuridad ocupa casi toda la imagen y las deja brillar.',
          shoot: 'Al anochecer, apoya la cámara en algo firme y usa una exposición larga. Espera luces pequeñas en movimiento, como bicicletas o alguien con una linterna, y deja oscura la mayor parte de la imagen.',
        },
      ],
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
      quiet: [
        {
          start: 'Un parque en primavera. Tómate tu tiempo.',
          question: 'Los niños son diminutos. ¿Por qué los encontraste tan rápido?',
          answer: 'Nada los toca. Con hierba despejada alrededor, es imposible no ver dos figuras pequeñas.',
          shoot: 'Pregunta a alguien si puedes fotografiarle. Aléjate hasta que se vea pequeño en la imagen y espera a que nada toque su contorno.',
        },
        {
          start: 'Un niño en un columpio. Tómate tu tiempo.',
          question: '¿Echas de menos la cara?',
          answer: 'Seguramente no. La espalda, la camiseta de rayas y las cadenas dicen bastante, y como mira hacia las flores, tú también las miras.',
          shoot: 'Fotografía de espaldas a alguien que conozcas mientras mira algo. Deja que la espalda cuente quién es.',
        },
      ],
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
      quiet: [
        {
          start: 'Un retrato. Tómate tu tiempo.',
          question: '¿Qué le hace la luz al rostro?',
          answer: 'La mitad está en sombra y una línea oscura cruza una mejilla. Esa luz desigual parece la de una tarde real, no la de un estudio.',
          shoot: 'Pide a alguien de confianza que se siente junto a una ventana con sol. Espera a que una sombra le cruce la cara y dispara.',
        },
        {
          start: 'Una persona en una puerta. Tómate tu tiempo.',
          question: '¿Funcionaría con los brazos bajados?',
          answer: 'Intenta imaginarlo. Los brazos en alto convierten una entrada corriente en un escenario. Las paredes en penumbra retienen la mirada dentro, y el sol de detrás lanza la sombra hacia ti.',
          shoot: 'Ponte en un lugar oscuro y mira hacia fuera por una puerta luminosa. Pide a alguien que se ponga en ella y haga algo grande con los brazos.',
        },
      ],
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
      quiet: [
        {
          start: 'Busca la imagen con más luz. Quédate con esa.',
          question: '¿Qué se ha llevado la luz?',
          answer: 'Lo que falta, empiezas a imaginarlo. Por eso la imagen parece más un recuerdo que un documento.',
          shoot: 'Fotografía a alguien delante de una ventana luminosa o una lámpara. Deja que la luz se desborde en lugar de corregirla.',
        },
        {
          start: 'Una lámpara en la acera. Tómate tu tiempo.',
          question: '¿Qué luz está encendida?',
          answer: 'El tubo no. Aquí todo el trabajo lo hace el sol, que corta el pavimento en una mitad clara y otra azul. Una lámpara apagada y fuera de lugar se convierte en lo que miras.',
          shoot: 'Busca algo tirado o fuera de lugar bajo un sol duro. Acércate y deja que el borde de una sombra cruce la imagen.',
        },
      ],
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
      quiet: [
        {
          start: 'Un campo de flores. Tómate tu tiempo.',
          question: '¿Dónde estás?',
          answer: 'Entre las flores. Las más cercanas están tan cerca que se deshacen en manchas rojas y rosas, y miras a través de ellas hacia las nítidas del fondo.',
          shoot: 'Pega la cámara a unas flores u hojas y enfoca algo más lejano. Deja que el primer plano se vuelva color puro.',
        },
        {
          start: 'Un camino entre flores. Tómate tu tiempo.',
          question: '¿Dónde termina el jardín?',
          answer: 'Cuesta encontrar un borde. Las flores llenan los lados y la parte de arriba, y el suelo brillante repite sus colores. Ninagawa crea lugares así con el equipo creativo EiM: aquí el color primero se construye y luego se fotografía.',
          shoot: 'Pon flores u objetos de colores junto a algo que refleje: un espejo, un suelo mojado, un móvil oscuro. Llena el encuadre hasta que no veas dónde acaban los de verdad.',
        },
      ],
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
      quiet: [
        {
          start: 'Monos en la nieve. Tómate tu tiempo.',
          question: '¿Dónde acaba el suelo y empieza el cielo?',
          answer: 'En ninguna parte: solo hay nieve. Sin horizonte, los monos se vuelven marcas sobre papel, casi como escritura a mano.',
          shoot: 'Mira desde arriba algo claro: nieve, arena, una mesa. Deja que pequeñas cosas oscuras se repartan por encima y no muestres los bordes.',
        },
        {
          start: 'Un animal. Tómate tu tiempo.',
          question: '¿Con qué poco basta para una imagen?',
          answer: 'Una pequeña forma oscura y casi nada más. El vacío no es lo que sobra: te dice lo amplio que es el lugar y lo solo que está el animal en él.',
          shoot: 'Busca algo pequeño sobre una superficie grande y lisa: nieve, arena, una pared, una mesa. Aléjate hasta que casi desaparezca y detente justo antes.',
        },
      ],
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
    ueda: {
      line: 'Personas colocadas en la arena como fichas de un juego',
      quiet: [
        {
          start: 'Una familia en la arena. Tómate tu tiempo.',
          question: '¿Alguien tapa a otra persona?',
          answer: 'No. Cada cual tiene su propio trozo de cielo vacío, así que los lees de uno en uno, como palabras en una línea. Es la propia familia de Ueda, haciendo de sí misma.',
          shoot: 'Busca un lugar sencillo: una playa, un campo, un aparcamiento vacío. Da a cada persona algo que hacer y espacio a ambos lados, y aléjate lo suficiente para que no se junten.',
        },
        {
          start: 'Una persona y una nube. Tómate tu tiempo.',
          question: '¿Qué hace ahí la nube?',
          answer: 'Flota justo encima de la cabeza, como un sombrero que se ha volado. Nadie puede mover una nube, pero quien fotografía puede moverse, agacharse y esperar hasta que dos cosas muy lejanas parezcan ir juntas.',
          shoot: 'Sal un día con pocas nubes pequeñas. Agáchate mucho y coloca una de ellas justo encima de una persona, un árbol o una chimenea.',
        },
      ],
      about:
        'Ueda nació en 1913 y vivió en Tottori, cerca de las dunas más conocidas de Japón, que usaba como estudio al aire libre. Las imágenes son escenificadas y juguetonas, y el estilo tiene nombre propio: «Ueda-cho», el tono Ueda.',
      works: [
        {
          title: 'Papá, mamá y los niños',
          notice: 'Recorre la fila de izquierda a derecha. ¿Qué sostiene o hace cada persona? Ahora imagina a todos quietos y con las manos vacías. ¿Qué se pierde?',
        },
        {
          title: 'Los niños a lo largo del año',
          notice: 'El suelo es una franja fina y el resto es cielo. Tapa con un dedo el poste de la derecha. ¿Qué sujetaba?',
        },
        {
          title: 'Niñas en la arena',
          notice: 'Una niña está cerca y las demás se hacen más pequeñas detrás. ¿Juegan juntas, o está cada una a solas? Fíjate en que nadie se toca.',
        },
      ],
      lookFor: [
        'Huecos. ¿Qué cambiaría si dos personas estuvieran más cerca?',
        'El horizonte. ¿Es un lugar, o solo una línea sobre la que estar de pie?',
        'Objetos: un sombrero, un paraguas, una bicicleta. ¿Qué aportan a la forma?',
      ],
      exercise: {
        title: 'Fichas en un tablero',
        steps: [
          'Pide media hora a tres personas e id a un lugar con un fondo sencillo.',
          'Colócalas en fila, con huecos amplios, y da a cada una un objeto simple.',
          'Aléjate bastante, mantén la cámara nivelada y deja más cielo que suelo.',
          'Mueve a una persona y repite la foto. ¿Qué hueco funciona mejor?',
        ],
      },
    },
    domon: {
      line: 'La vida real, sin poses: niños y calles de la posguerra',
      quiet: [
        {
          start: 'Niños amontonados. Tómate tu tiempo.',
          question: '¿Qué están haciendo todos?',
          answer: 'Juegan a oshikura manju, un juego de empujones que hace entrar en calor. Algunos ríen, uno mira fuera de la imagen y nadie se coloca para la cámara. Primero fue el juego y después la fotografía.',
          shoot: 'Busca a personas ocupadas en un juego o un trabajo y pregunta si puedes hacer fotos. Quédate hasta que se olviden de ti y espera a que cada una esté haciendo algo distinto.',
        },
        {
          start: 'Unos niños en una calle. Tómate tu tiempo.',
          question: '¿Dónde es más feroz la pelea, en los niños o en sus sombras?',
          answer: 'Juegan a ser espadachines, y el título nombra a dos héroes: Kondo Isami y Kurama Tengu. Con el sol bajo, las sombras se estiran por la calle y libran una segunda batalla, más grande.',
          shoot: 'Sal cuando el sol esté bajo y haya gente en movimiento. Fotografíala de modo que las sombras ocupen más espacio que las personas.',
        },
      ],
      about:
        'Domon nació en 1909 y defendió un realismo «absolutamente sin escenificar». A principios de los años cincuenta fueron los niños de Koto, en el Tokio obrero. Después vinieron las personas que en Hiroshima vivían con los efectos de la bomba, y una larga serie sobre templos antiguos.',
      works: [
        {
          title: 'Volando la cometa',
          notice: 'La calle es ancha y está casi vacía. Sigue la cara del niño hasta la cometa. ¿Qué parte de la imagen te hace sentir el viento?',
        },
        {
          title: 'Garabatos',
          notice: 'La pared está llena de dibujos, y dos cabezas oscuras casi se pierden delante. ¿Qué viste primero: los dibujos o los niños?',
        },
      ],
      lookFor: [
        'Caras ocupadas. ¿Quién ha notado la cámara y quién no?',
        'Suelo y paredes. ¿Qué te dicen del lugar y de la época?',
        'El punto álgido. ¿Qué perdería la imagen un segundo antes?',
      ],
      exercise: {
        title: 'Saber esperar',
        steps: [
          'Elige un sitio donde pase algo: un puesto de mercado, un parque infantil, un taller. Si hay niños, pregunta antes a sus padres.',
          'Quédate treinta minutos y no te muevas más que unos pasos.',
          'No pidas nada ni coloques nada. Haz una foto solo cuando algo cambie.',
          'Quédate con una. Escribe qué pasó justo antes.',
        ],
      },
    },
    tomatsu: {
      line: 'El Japón de la posguerra en objetos, piel y calles',
      quiet: [
        {
          start: 'Un reloj. Tómate tu tiempo.',
          question: '¿Qué hora marca?',
          answer: 'Las once y dos minutos. Se paró cuando la bomba atómica cayó sobre Nagasaki el 9 de agosto de 1945. Tomatsu lo fotografió dieciséis años después, solo sobre un fondo claro, sin nada que suavice lo que dice.',
          shoot: 'Busca un objeto que haya pasado por algo. Ponlo sobre una superficie lisa, ilumínalo desde un lado y deja fuera todo lo que lo explica.',
        },
        {
          start: 'Una figura en movimiento. Tómate tu tiempo.',
          question: '¿Qué está nítido aquí?',
          answer: 'Casi nada, y por eso sientes la velocidad. El suelo se ha vuelto estelas y la figura está sola en todo ese espacio, en pleno desequilibrio. Es Tokio en 1969, un año de protestas.',
          shoot: 'Pide a alguien que pase corriendo. Usa una velocidad lenta, síguelo con la cámara mientras disparas y deja que el fondo se emborrone.',
        },
      ],
      about:
        'Tomatsu nació en Nagoya en 1930, participó en la fundación del grupo de fotógrafos VIVO en 1959 e influyó en muchos de los que vinieron después, Moriyama entre ellos. Su obra va de Nagasaki y las bases estadounidenses a las protestas estudiantiles de Shinjuku y, más tarde, a Okinawa.',
      works: [
        {
          title: 'Protesta 1',
          notice: 'Una figura corre y todo lo que la rodea está movido. ¿Corre hacia algo o huye de algo? ¿Qué te lo dice en la imagen?',
        },
        {
          title: 'Protesta 2',
          notice: 'Casi todo el encuadre es negro o blanco quemado. ¿Con qué poco te basta para saber que el momento es tenso?',
        },
      ],
      lookFor: [
        'Objetos que representan a personas. ¿De quién era?',
        'Superficies: piel, cristal, asfalto, metal. ¿Cuál podrías casi tocar?',
        'Lo que la imagen no dice. ¿Dónde necesitaste el título?',
      ],
      exercise: {
        title: 'Pruebas',
        steps: [
          'Elige un lugar con pasado: una estación, una tienda antigua, la cocina de tu familia.',
          'Fotografía allí diez objetos o huellas, y ninguna persona.',
          'Llena el encuadre con cada uno. Deja que la luz lateral resalte la superficie.',
          'Pon cinco en fila y enséñaselos a alguien. Pregunta qué pasó allí.',
        ],
      },
    },
    fukase: {
      line: 'Cuervos, familia y una larga soledad',
      quiet: [
        {
          start: 'Un cuervo. Tómate tu tiempo.',
          question: '¿Está volando o ha caído?',
          answer: 'La imagen no lo dice. El ala está abierta, pero las plumas están salpicadas de blanco y no hay horizonte que indique dónde es arriba. Lo que decidas quizá diga algo de ti.',
          shoot: 'Fotografía algo oscuro contra la nieve, una pared blanca o un cielo claro. Deja fuera todo lo que pudiera explicarlo.',
        },
        {
          start: 'Un cuervo. Tómate tu tiempo.',
          question: '¿Cuánto del pájaro ves de verdad?',
          answer: 'Poco más que su borde y una garra levantada. El resto es negro, y lo llenas con lo que sientes. Fukase empezó a fotografiar cuervos en torno al final de un matrimonio.',
          shoot: 'Busca un pájaro, un árbol o una persona contra un cielo claro. Expón para el cielo, de modo que queden en negro, y espera un contorno que resulte extraño.',
        },
      ],
      about:
        'Fukase nació en 1934 en una familia con un estudio fotográfico en Hokkaido. El libro Ravens se publicó en 1986 y suele figurar entre los mejores fotolibros de la historia. Otras series siguen a la familia, a un gato y a Yoko, con quien Fukase compartió matrimonio.',
      works: [
        {
          title: 'Cuervo',
          notice: '¿Cuánto del pájaro ves de verdad? Poco más que su borde y una garra levantada. El resto es negro, y lo llenas con lo que sientes. Fukase empezó a fotografiar cuervos en torno al final de un matrimonio.',
        },
        {
          title: 'Cuervos en una revista',
          notice: 'Estas páginas aparecieron en Camera Mainichi en 1979. Bandadas, cables, sombras en el suelo: ¿qué imagen te inquieta, y qué es exactamente lo que lo consigue?',
        },
        {
          title: 'Kanazawa',
          notice: 'Yoko, de negro, está ante el mar con el viento en las mangas. Mira solo el contorno. ¿A qué te recuerda?',
        },
      ],
      lookFor: [
        'Contorno. ¿Qué puedes saber solo por la forma?',
        'Grano y oscuridad. ¿Qué se llevaría la luz del día?',
        'Un motivo, una y otra vez. ¿Cuándo deja de tratar de pájaros?',
      ],
      exercise: {
        title: 'Un motivo, un sentimiento',
        steps: [
          'Elige un sentimiento y algo corriente que pueda llevarlo: cuervos, bicicletas, lámparas.',
          'Fotografía eso en cinco días distintos: al anochecer, con lluvia, a través de un cristal.',
          'Deja fuera todo lo que explique el sentimiento, como las caras tristes.',
          'Ordena ocho imágenes y pregunta a alguien qué siente.',
        ],
      },
    },
    ishiuchi: {
      line: 'Ropa, piel y habitaciones que recuerdan a las personas',
      quiet: [
        {
          start: 'Un vestido. Tómate tu tiempo.',
          question: '¿Quién lo llevó?',
          answer: 'La imagen no lo dice, pero te deja preguntártelo: la talla, las florecitas, las manchas. El vestido viene de Hiroshima y sobrevivió a la bomba atómica. Está iluminado como algo precioso, no como una prueba.',
          shoot: 'Pide prestada una prenda a alguien a quien quieras. Extiéndela sobre una sábana blanca junto a una ventana y fotografíala justo desde arriba, como si la persona estuviera ahí.',
        },
        {
          start: 'Un par de sandalias. Tómate tu tiempo.',
          question: '¿Son pareja?',
          answer: 'Están juntas como si lo fueran, pero una puntera es roja y la otra, pálida. La imagen no lo explica. Vienen de Hiroshima, y el título solo da un número y el nombre de quien las donó.',
          shoot: 'Fotografía un par de zapatos que alguien haya usado durante años. Ponlos sobre algo liso, con luz suave, y busca qué distingue el izquierdo del derecho.',
        },
      ],
      about:
        'Ishiuchi nació en 1947, creció en Yokosuka, un puerto con una gran base estadounidense, y empezó por sus calles y por viejos apartamentos. Después llegaron las cicatrices, las pertenencias de una madre y, desde 2007, la ropa de personas que estaban en Hiroshima cuando cayó la bomba. En 2014 recibió el Premio Hasselblad.',
      works: [
        {
          title: 'mother’s',
          notice: 'Un pintalabios usado, más grande que en la realidad. Mira la punta gastada. ¿Qué te cuenta que un retrato no podría contar?',
        },
        {
          title: 'Apartment',
          notice: 'Un pasillo oscuro con luz al fondo. ¿Qué te dice que aquí vive gente? ¿Qué oirías?',
        },
      ],
      lookFor: [
        'Huellas: arrugas, manchas, remiendos. ¿Cuáles dejó una persona?',
        'Escala. ¿Qué pasa cuando algo pequeño llena el encuadre?',
        'Luz y tela. ¿Dónde parece brillar el tejido?',
      ],
      exercise: {
        title: 'Un retrato sin cara',
        steps: [
          'Pide a un familiar o a un amigo que te preste cinco cosas que use a diario.',
          'Pon cada una junto a una ventana, sobre algo liso. Sin flash.',
          'Llena el encuadre y busca el desgaste en lugar de la belleza.',
          'Enséñale las cinco imágenes. Pregunta cuál se le parece más.',
        ],
      },
    },
    hatakeyama: {
      line: 'Cómo moldeamos la tierra, y cómo responde',
      quiet: [
        {
          start: 'Una bahía. Tómate tu tiempo.',
          question: '¿Cuándo viste el tejado?',
          answer: 'El agua está quieta y la luz es suave, así que al principio la imagen parece tranquila. Luego las tablas se convierten en casas. Es Rikuzentakata, la ciudad natal de Hatakeyama, siete semanas después del tsunami de marzo de 2011.',
          shoot: 'Fotografía algo roto como fotografiarías un paisaje: desde lejos, con la cámara nivelada y luz suave. Deja que los demás descubran poco a poco qué es.',
        },
        {
          start: 'Una orilla en invierno. Tómate tu tiempo.',
          question: '¿Qué había aquí antes?',
          answer: 'Un bosque de pinos, unos setenta mil. El tsunami de 2011 dejó uno en pie. Es la ciudad natal de Hatakeyama, un año después. La nieve y el agua quieta no muestran nada de aquello: la imagen necesita su título y tu memoria.',
          shoot: 'Ve a un lugar donde antes había algo: una tienda, un árbol, una casa. Fotografía lo que hay ahora, con calma y de frente, y ponle la fecha como título.',
        },
      ],
      about:
        'Hatakeyama nació en 1958 y fotografió las canteras de caliza y las cementeras de Japón para Lime Works, y las explosiones en las canteras para Blast. Desde el tsunami de 2011, una serie sobre Rikuzentakata sigue a la ciudad en la pérdida y la reconstrucción.',
      works: [
        {
          title: '5 de agosto de 2012',
          notice: 'Delante hay cimientos de hormigón, y detrás pasa una fila de luces y personas. ¿Qué había aquí antes? ¿Qué aporta la hora azul?',
        },
        {
          title: 'Página de la galería',
          notice: 'Una cantera, una colina oscura, una torre tras gotas de lluvia, un árbol. ¿Cuáles son obra de personas? Mira otra vez el árbol: ¿por qué está desnuda una mitad?',
        },
      ],
      lookFor: [
        'La mano humana. ¿Qué líneas no dibujaría nunca la naturaleza?',
        'Distancia. ¿Por qué no hay nadie cerca?',
        'Fechas como títulos. ¿Qué añade una fecha a un paisaje?',
      ],
      exercise: {
        title: 'Antes de que cambie',
        steps: [
          'Busca un lugar que será distinto dentro de un año: una obra, un campo, la orilla de un río.',
          'Ponte donde puedas volver a ponerte. Anota el punto y el objetivo.',
          'Mantén la cámara nivelada y elige luz suave. Que la fecha sea el único título.',
          'Vuelve una vez al mes. Tras tres visitas, haz una lista de lo que ha cambiado.',
        ],
      },
    },
    shiga: {
      line: 'Escenas nocturnas creadas con la gente del lugar',
      quiet: [
        {
          start: 'Una cabaña junto al agua, de noche. Tómate tu tiempo.',
          question: '¿Has visto la cara?',
          answer: 'Hay alguien en el agua, hasta la barbilla, que te mira. El resplandor y la forma blanca atraen primero la mirada; la cara llega tarde, y entonces cambia toda la escena.',
          shoot: 'Cuando oscurezca, pide a alguien que se ponga donde sea fácil no verlo. Ilumina con fuerza otra cosa y mira cuánto tardan los demás en encontrarlo.',
        },
        {
          start: 'Dos personas de noche. Tómate tu tiempo.',
          question: '¿Qué les está creciendo?',
          answer: 'Un árbol arrancado, con las raíces al aire. El flash lo muestra duro y nítido, y la oscuridad esconde todo lo que podría explicarlo. Así, algo real parece un sueño.',
          shoot: 'Cuando oscurezca, pide a alguien que se ponga fuera con algo grande: una rama, una sábana, una escalera. Usa el flash y deja que el resto del mundo quede en negro.',
        },
      ],
      about:
        'Shiga nació en 1980 y se mudó a Kitakama, un pueblo pequeño en la costa de Miyagi, donde pasó a ser quien lo fotografiaba: registraba las fiestas y creaba imágenes extrañas junto con el vecindario. El tsunami de 2011 golpeó el pueblo. La serie Rasen Kaigan, «costa en espiral», reúne los dos tiempos, antes y después.',
      works: [
        {
          title: 'Dos personas y un árbol',
          notice: '¿Qué les está creciendo? Un árbol arrancado, con las raíces al aire. El flash lo muestra duro y nítido, y la oscuridad esconde todo lo que podría explicarlo. Así, algo real parece un sueño.',
        },
        {
          title: 'Rita',
          notice: 'Una figura pequeña está sentada en el rincón, y algo enorme y oscuro yace en el suelo. ¿Qué historia te inventaste, y qué detalle la empezó?',
        },
        {
          title: 'Obras',
          notice: 'Elige una imagen de la lista e intenta adivinar cómo se hizo antes de abrirla. ¿Qué parte estaba allí de verdad?',
        },
        { title: 'Últimas publicaciones' },
      ],
      lookFor: [
        'Flash. ¿Qué muestra que la luz del día no mostraría?',
        'Cosas imposibles que estuvieron allí de verdad. ¿Cómo se hizo?',
        'Las personas de la imagen. ¿A qué tuvieron que acceder?',
      ],
      exercise: {
        title: 'Construye un sueño',
        steps: [
          'Escribe un sueño o una historia familiar en dos frases.',
          'Elige una imagen de ahí y constrúyela con cosas que tengas en casa. Sin retoques después.',
          'Pide a alguien que salga en ella y decidid juntos cómo se coloca.',
          'Fotografíala de noche con flash. Enséñala sin la historia y pregunta qué ve la gente.',
        ],
      },
    },
  },
};
