import type { Messages } from './en';

export const pt: Messages = {
  ui: {
    lead: 'Escolha um nome. Primeiro olhe, depois leia e então saia para experimentar.',
    all: 'Todos os fotógrafos',
    'group.street': 'Rua, encenação e tempo',
    'group.everyday': 'Luz e vida cotidiana',
    'group.color': 'Cor e trabalho artesanal',
    done: 'Exercício feito',
    hasNotes: 'Tem anotações',
    footer: 'Os desenhos são nossos. As fotografias pertencem a quem as fez e são exibidas pelos sites que as hospedam.',
    rights: '© 2026 The Photograph, Closely. Todos os direitos reservados.',
    damaged: 'Não foi possível ler suas anotações salvas. Elas foram guardadas à parte neste aparelho, e o app começou do zero.',
    saveFailed: 'Suas alterações não estão sendo salvas. O armazenamento deste navegador está cheio ou desativado.',
    close: 'Fechar',
    cancel: 'Cancelar',

    look: 'Olhe',
    choose: 'O que olhar',
    looked: 'Já olhei. O que devo notar?',
    lookFor: 'Procure',
    try: 'Experimente: {title}',
    tried: 'Já fiz este exercício',
    notes: 'Suas anotações',
    notesHint: 'O que você viu que gostaria de experimentar?',
    notesSaved: 'Salvas neste aparelho enquanto você digita.',
    offline: 'Você está sem conexão. O guia e suas anotações continuam funcionando, mas as fotos precisam de internet.',
    show: 'Mostrar conteúdo do {site}',
    visit: 'O {site} vai saber da sua visita.',
    loading: 'Carregando do {site}. Pode levar alguns segundos.',
    nothing: 'Não apareceu nada?',
    openOn: 'Abrir no {site}',
    see: 'Ver {title}',
    seeSite: 'Ver o site',
    opens: 'Abre o {site}. Depois, volte para cá.',
    nude: 'Inclui imagens de nudez.',

    'quiet.look': 'Olhar',
    'quiet.looked': 'Já olhei',
    'quiet.tell': 'Me conte',
    'quiet.again': 'Olhar de novo',
    'quiet.add': 'Adicionar sua foto',
    'quiet.stays': 'Ela fica neste aparelho.',
    'quiet.beside': 'Ver a sua ao lado',
    'quiet.eye': 'Para onde seu olhar vai primeiro em cada uma?',
    'quiet.another': 'Tentar outra foto',
    'quiet.remove': 'Remover a sua',
    'quiet.you': 'Você',
    'quiet.yours': 'Sua fotografia',
    'quiet.bad': 'Não foi possível abrir esse arquivo como foto. Tente outro.',
    'quiet.notSaved': 'Não foi possível salvar sua foto. O armazenamento deste navegador está cheio ou desativado.',
    'quiet.notRemoved': 'Não foi possível remover sua foto. Tente de novo.',
    'quiet.more': 'Mais imagens, guia e anotações',

    settings: 'Configurações',
    language: 'Idioma',
    auto: 'Igual ao aparelho',
    colors: 'Cores',
    light: 'Claro',
    dark: 'Escuro',
    backup: 'Backup',
    backupHint: 'Suas anotações e fotos ficam só neste aparelho. Salve um backup para levá-las a outro lugar ou mantê-las em segurança.',
    backupSave: 'Salvar um backup',
    backupRestore: 'Restaurar um backup',
    backupBad: 'Esse arquivo não é um backup deste app. Nada foi alterado.',
    backupAsk: 'Isso substitui todas as anotações e fotos neste aparelho.',
    replace: 'Substituir',
    restored: 'Backup restaurado.',
    privacy: 'Privacidade',
    privacyText:
      'Sem conta, anúncios ou rastreamento. Nada é carregado do Instagram ou do Flickr até você tocar para mostrar. A partir daí, o site pode ver sua visita, como se você o tivesse aberto diretamente.',
  },
  guides: {
    moriyama: {
      line: 'Ruas em preto e branco duro, fotografadas em movimento',
      quiet: {
        start: 'Um cão de rua. Não tenha pressa.',
        question: 'Você passaria ao lado deste cão?',
        answer: 'A câmera está baixa, quase na altura do cão, e vocês ficam cara a cara. O pelo é quase preto puro, e sua mente completa o resto.',
        shoot: 'Agache até ficar na altura do assunto. Fotografe com luz dura, passe para preto e branco e aumente o contraste até as sombras se fecharem.',
      },
      about:
        'Moriyama caminha pela cidade com uma câmera compacta e fotografa depressa, uma imagem atrás da outra. No fim dos anos 1960, a revista Provoke tornou famoso esse visual áspero, tremido e fora de foco: “are, bure, boke”.',
      works: [
        {
          title: 'Posts recentes',
          notice:
            'A fundação mistura fotografias com livros e notícias de exposições. Escolha uma fotografia e encontre a área mais preta. O que o preto esconde? A imagem seria melhor se você pudesse ver o que está ali?',
        },
        {
          title: 'Galeria de fotos',
          notice: 'Passe por dez imagens depressa, sem parar. De qual você ainda se lembra? Volte a ela e descubra por quê.',
        },
      ],
      lookFor: [
        'Preto que engole os detalhes. O que sobra quando os cinzas médios somem?',
        'Inclinação, tremido e grão. Parecem erros ou parecem o próprio caminhar?',
        'Cartazes, placas e vitrines. Quantas vezes o assunto já é uma imagem?',
      ],
      exercise: {
        title: 'Uma caminhada, trinta fotos',
        steps: [
          'Ajuste a câmera para preto e branco, ISO 3200 e a lente mais grande-angular que ela tiver.',
          'Caminhe por uma rua conhecida durante vinte minutos. Segure a câmera na altura do peito e não olhe para a tela.',
          'Faça trinta fotos sem conferir nenhuma.',
          'Espere um dia e então fique com três. Anote o que essas três têm que as outras não têm.',
        ],
      },
    },
    araki: {
      line: 'A vida guardada em um diário fotográfico: Tóquio, flores, pessoas próximas',
      quiet: {
        start: 'Um buquê de flores. Não tenha pressa.',
        question: 'Quais destas cores você encontraria em um jardim?',
        answer: 'Algumas parecem tinta. Sobre o preto, não há outro lugar para olhar: a cor vira o assunto, e as flores apenas a carregam.',
        shoot: 'Coloque flores diante de algo preto. Ilumine de perto e encha o quadro de cor.',
      },
      about:
        'Em 1971, Araki publicou Sentimental Journey, um pequeno livro com fotos da lua de mel, e desde então trata a fotografia como um diário. Boa parte da obra é explícita, e a forma como Araki trabalhou com modelos já foi criticada publicamente. Este guia fica com as flores e o diário.',
      works: [
        {
          title: 'Flower Rondeau',
          notice: 'A flor está tão perto que deixa de ser enfeite. Está se abrindo ou já murchando? Repare no que a cor e o flash fazem com algo tão macio.',
        },
        {
          title: 'Sentimental Journey',
          notice: 'São fotos íntimas que se tornaram públicas. Quais poderiam ser da viagem de qualquer pessoa? O que faz com que elas formem um conjunto?',
        },
        { title: 'Página da galeria' },
      ],
      lookFor: [
        'Proximidade. A foto parece consentida ou tomada?',
        'Vida e decadência juntas. Onde você vê as duas no mesmo quadro?',
        'Ordem. O que uma foto simples ganha com a que veio antes?',
      ],
      exercise: {
        title: 'Sete dias, uma flor',
        steps: [
          'Compre ou colha uma flor e coloque-a perto de uma janela.',
          'Fotografe a flor uma vez por dia durante sete dias, tão de perto quanto sua lente conseguir focar.',
          'Não a arrume quando ela começar a murchar.',
          'Coloque as sete fotos em ordem. Embaixo de cada uma, escreva uma linha sobre o seu dia.',
        ],
      },
    },
    hosoe: {
      line: 'Fotografias encenadas como teatro, com dançarinos e escritores',
      quiet: {
        start: 'Uma figura correndo. Não tenha pressa.',
        question: 'É uma pessoa ou uma criatura?',
        answer: 'É o dançarino Tatsumi Hijikata. Contra o céu claro não há rosto, só uma forma, e sua mente decide o que ela é.',
        shoot: 'Peça a alguém que se mova com o céu claro ao fundo. Agache e escureça a imagem até restar só a forma.',
      },
      about:
        'Hosoe ajudou a fundar o grupo de fotógrafos VIVO em 1959 e criou imagens junto com artistas da cena. Ordeal by Roses foi feito com o escritor Yukio Mishima. Kamaitachi foi feito no campo, com o dançarino Tatsumi Hijikata.',
      works: [
        {
          title: 'Kamaitachi',
          notice: 'Uma performance em uma paisagem real. O que aqui é encenado e o que já estava lá? Pense em como a imagem mudaria sem o céu, ou sem o chão.',
        },
        {
          title: 'Ordeal by Roses',
          notice: 'Um rosto famoso é usado como objeto em uma história. O que você sabe só pela imagem, e o que apenas supõe?',
        },
        { title: 'Mais obras' },
      ],
      lookFor: [
        'Gesto. O que o corpo diz que um rosto não conseguiria dizer?',
        'Luz dura e sombra profunda. Que formas só existem por causa delas?',
        'De quem é a imagem: de quem fotografou, de quem atuou ou de ambos?',
      ],
      exercise: {
        title: 'Dirija um gesto',
        steps: [
          'Peça a uma pessoa amiga que represente uma palavra, como “vento” ou “espera”, sem usar o rosto.',
          'Use uma única luminária, de lado, e apague todo o resto.',
          'Fotografe em preto e branco. Mova-se ao redor da pessoa em vez de pedir que ela se vire.',
          'Mostre a melhor foto a outra pessoa e pergunte que palavra ela vê.',
        ],
      },
    },
    sugimoto: {
      line: 'Mar, cinema e tempo, em filme de grande formato',
      quiet: {
        start: 'Três fotografias do mar. Comece pela primeira.',
        question: 'O que há para ver quando não há quase nada?',
        answer: 'Uma linha no meio. O resto é luz e ar. As outras duas têm o mesmo enquadramento, então você só vê o que mudou.',
        shoot: 'Escolha uma vista. Ponha o horizonte exatamente no meio e fotografe do mesmo jeito em três horários diferentes.',
      },
      about:
        'Sugimoto trabalha em séries longas, cada uma construída sobre uma regra simples. Em Seascapes, o horizonte fica sempre na metade da altura do quadro. Em Theaters, a exposição dura tanto quanto o filme que está sendo projetado.',
      works: [
        {
          title: 'Seascapes',
          notice: 'O enquadramento nunca muda, e por isso todo o resto se torna visível: ar, água, luz. Coloque duas imagens lado a lado e liste apenas o que é diferente.',
        },
        {
          title: 'Theaters',
          notice: 'Um filme inteiro virou um retângulo branco. Ele também é a lâmpada que ilumina a sala. O que você só consegue ver por causa dele?',
        },
        {
          title: 'Dioramas',
          notice: 'São cenários de museu, não cenas ao vivo. O que fez você acreditar neles, mesmo que por um instante? O que os denuncia?',
        },
      ],
      lookFor: [
        'A regra por trás de cada série. Você consegue dizê-la em uma frase?',
        'O que ficou de fora: pessoas, datas, cor, acontecimentos.',
        'Tempo. Isto é um instante, uma hora ou tempo nenhum?',
      ],
      exercise: {
        title: 'Dez horizontes',
        steps: [
          'Encontre uma vista com horizonte bem definido: mar, campo ou telhados.',
          'Coloque o horizonte exatamente no meio. Anote onde você está e qual lente usou.',
          'Volte em dez momentos diferentes, com qualquer tempo, e faça a mesma foto.',
          'Olhe as dez juntas. Que diferenças você nunca tinha notado?',
        ],
      },
    },
    kawauchi: {
      line: 'Coisas pequenas em uma luz clara e pálida',
      quiet: {
        start: 'Uma folha. Não tenha pressa.',
        question: 'Quanto desta imagem está nítido?',
        answer: 'A gota e um pouco da folha ao redor. Todo o resto é suave, e assim algo minúsculo vira o mundo inteiro.',
        shoot: 'Encontre algo menor que uma moeda. Chegue tão perto quanto sua câmera consiga focar e deixe o resto suave.',
      },
      about:
        'O trabalho de Kawauchi ficou conhecido em 2001 com livros como Utatane, em sua maioria fotos quadradas feitas com uma Rolleiflex. Illuminance, de 2011, reúne quinze anos de trabalho. Coisas comuns ficam lado a lado e transformam umas às outras.',
      works: [
        {
          title: 'Utatane',
          notice: 'Luzes, água, uma bolha de sabão, uma rede. Escolha duas imagens vizinhas na página: o que elas têm em comum? Procure forma e luz antes do significado.',
        },
        {
          title: 'Illuminance',
          notice: 'Uma gota d’água em uma folha pode ser tão brilhante quanto o sol. Em cada imagem, encontre o ponto mais claro. Ele é o assunto ou só leva você até lá?',
        },
        { title: 'Posts recentes' },
      ],
      lookFor: [
        'A luz como assunto. O que ela está tocando, e isso é importante?',
        'Azul pálido e sombra suave. Quão pouco contraste já basta?',
        'Pares. O que duas imagens dizem juntas que nenhuma diz sozinha?',
      ],
      exercise: {
        title: 'Três pares em casa',
        steps: [
          'Fique em casa por uma hora e acompanhe a luz do dia de cômodo em cômodo.',
          'Faça vinte fotos quadradas de coisas pequenas, cada uma um pouco mais clara do que a câmera sugere.',
          'Monte três pares que tenham em comum uma forma, uma cor ou um tipo de luz.',
          'Escreva uma palavra para cada par, mas não o nome de algo que aparece nele.',
        ],
      },
    },
    hamada: {
      line: 'Vida cotidiana em luz suave, com espaço ao redor',
      quiet: {
        start: 'Um parque na primavera. Não tenha pressa.',
        question: 'As crianças são minúsculas. Por que você as encontrou tão rápido?',
        answer: 'Nada encosta nelas. Com grama livre em volta, é impossível não ver duas figuras pequenas.',
        shoot: 'Pergunte a alguém se você pode fotografar. Afaste-se até a pessoa parecer pequena e espere que nada encoste no contorno dela.',
      },
      about:
        'O trabalho de Hamada ficou conhecido pelas fotografias de duas crianças crescendo, publicadas no livro Haru and Mina em 2012. Muitas das fotos no Flickr trazem a tag Pentax 67II, uma câmera de filme de médio formato.',
      works: [
        {
          title: 'Duas crianças em um parque',
          notice: 'As crianças ocupam muito pouco do quadro, mas você as encontra na hora. Estão na grama aberta, sem nada apertando o espaço em volta. Cubra-as com um dedo: ainda é uma foto?',
        },
        {
          title: 'Caminho ao lado de uma cerca',
          notice: 'Quanto tempo você levou para ver a criança? Galhos, cerca e flores levam todos à mesma pequena abertura. A cor mais viva não é o assunto.',
        },
        {
          title: 'Balanço, visto de trás',
          notice: 'Você não vê o rosto. O que mostra como é a sensação? Repare como as duas correntes emolduram a figura e como as flores claras destacam a camisa mais escura.',
        },
        {
          title: 'Flores e um balanço vazio',
          notice: 'Algo grande e desfocado cobre boa parte do quadro. Isso coloca você atrás do galho, olhando através dele. Quem você acha que acabou de sair dali?',
        },
        { title: 'Posts recentes' },
        { title: 'Site oficial' },
      ],
      lookFor: [
        'Distância. Onde você teria ficado, e quanto mais perto seria?',
        'Tons claros e luminosos. Que partes estão quase brancas, e isso importa?',
        'Rostos virados para o outro lado. O que a postura e o espaço dizem no lugar deles?',
      ],
      exercise: {
        title: 'Dez passos para trás',
        steps: [
          'Escolha alguém ocupado com algo comum e pergunte se você pode fotografar.',
          'Faça a foto que você faria normalmente.',
          'Dê dez passos para trás. Espere até que nada encoste no contorno da pessoa e fotografe de novo.',
          'Deixe a segunda um pouco mais clara do que a câmera sugere. Compare as duas.',
        ],
      },
    },
    kawashima: {
      line: 'Retratos próximos e calorosos que nunca pedem pose',
      quiet: {
        start: 'Um retrato. Não tenha pressa.',
        question: 'O que a luz faz com o rosto?',
        answer: 'Metade está na sombra, e uma linha escura cruza uma bochecha. A luz irregular lembra uma tarde de verdade, não um estúdio.',
        shoot: 'Peça a uma pessoa amiga que se sente perto de uma janela com sol. Espere uma sombra cruzar o rosto dela e então fotografe.',
      },
      about:
        'Kawashima passou um ano fotografando uma menina pequena na ilha de Sado, ao longo das quatro estações. O livro, Mirai-chan, saiu em 2011 e virou um best-seller no Japão.',
      works: [
        {
          title: 'Obras',
          notice: 'Abra o livro com a menina de vermelho à mesa. Choro, comida, nariz escorrendo: nada foi embelezado. A que distância estava a câmera, e quanto a criança já estava acostumada com ela?',
        },
        { title: 'Posts recentes' },
      ],
      lookFor: [
        'Cor forte e simples, muitas vezes vermelho. O que ela faz com o clima da foto?',
        'Altura da câmera. Você olha a pessoa de cima ou olho no olho?',
        'Momentos logo antes ou logo depois da foto “boa”.',
      ],
      exercise: {
        title: 'Uma pessoa, uma hora',
        steps: [
          'Peça uma hora a alguém que você conhece bem. Se for uma criança, peça também ao pai ou à mãe.',
          'Façam algo juntos, como cozinhar ou caminhar, e deixe a câmera ao alcance da mão.',
          'Fique na altura dos olhos da pessoa, a um ou dois passos. Nunca peça um sorriso.',
          'Fique com cinco fotos. Escolha pelo menos uma que não se pareça em nada com um retrato.',
        ],
      },
    },
    okuyama: {
      line: 'Vazamentos de luz, desfoque e emoção, entre a arte e o cinema',
      quiet: {
        start: 'Encontre a imagem com mais luz. Fique com ela.',
        question: 'O que a luz levou embora?',
        answer: 'O que falta, você começa a imaginar. Por isso a imagem parece mais uma lembrança do que um registro.',
        shoot: 'Fotografe alguém diante de uma janela clara ou de uma lâmpada. Deixe a luz transbordar em vez de corrigi-la.',
      },
      about:
        'Okuyama nasceu em Tóquio em 1991 e trabalha tanto com fotografia quanto com direção de filmes. O livro Bacon Ice Cream recebeu o Prêmio Kodansha de Cultura Editorial, na categoria fotografia, em 2016.',
      works: [
        {
          title: 'Fotografias',
          notice: 'Olhe a página uma imagem de cada vez. Quando a luz estoura parte do quadro, do que você ainda tem certeza? Perceba o clima antes de dar nome ao assunto.',
        },
        {
          title: 'Posts recentes',
          notice: 'Cenas de filmes e cartazes aparecem ao lado de fotografias. Quais imagens fazem você querer saber o que acontece depois?',
        },
      ],
      lookFor: [
        'Superexposição e flare. O que escondem, e o que acrescentam?',
        'Algo entre você e o assunto: vidro, névoa, movimento.',
        'História. A imagem parece o meio de uma cena?',
      ],
      exercise: {
        title: 'De frente para a luz',
        steps: [
          'Saia na última hora de sol e fique de frente para ele. Nunca olhe para o sol por um visor óptico.',
          'Faça dez fotos dois pontos mais claras do que a câmera sugere.',
          'Faça mais dez através de alguma coisa: uma janela, uma cortina, um saco plástico.',
          'Fique com as três de emoção mais forte, mesmo que nada nelas esteja nítido.',
        ],
      },
    },
    ninagawa: {
      line: 'Flores e fantasia, com a cor no volume máximo',
      quiet: {
        start: 'Uma noite cheia de flores. Não tenha pressa.',
        question: 'O que ilumina as flores?',
        answer: 'Algo próximo, bem mais forte que o pequeno círculo frio no céu. Sobre o preto, o rosa não tem com quem competir.',
        shoot: 'Depois que escurecer, encontre uma árvore ou planta sob um poste de luz. Encha o quadro com ela e deixe o céu ficar preto.',
      },
      about:
        'Ninagawa trabalha com fotografia e direção de cinema e recebeu o Prêmio Kimura Ihei. As imagens já encheram mais de 120 livros, além de salas inteiras de cor e luz.',
      works: [
        {
          title: 'Fotografia',
          notice: 'A página é uma parede de quadradinhos. Afaste-se da tela: quais ainda chamam você? Abra um e conte as cores. Provavelmente são menos do que você pensava.',
        },
        {
          title: 'Posts recentes',
          notice: 'Muitos mostram salas em que se pode entrar. Onde termina a fotografia e começa o espaço?',
        },
      ],
      lookFor: [
        'Uma cor que domina o quadro, e a que briga com ela.',
        'Real ou artificial? Procure flores que poderiam ser as duas coisas.',
        'Quadros cheios até a borda. Onde seus olhos podem descansar?',
      ],
      exercise: {
        title: 'Encha tudo com uma cor',
        steps: [
          'Escolha uma cor forte antes de sair de casa.',
          'Vá a uma feira ou floricultura e pergunte se você pode fotografar.',
          'Encha o quadro inteiro com a sua cor e depois deixe entrar um pedacinho da cor oposta.',
          'Aumente a saturação até passar do ponto e então volte um passo.',
        ],
      },
    },
    yamamoto: {
      line: 'Cópias minúsculas, tonalizadas e gastas, feitas para segurar na mão',
      quiet: {
        start: 'Macacos na neve. Não tenha pressa.',
        question: 'Onde termina o chão e começa o céu?',
        answer: 'Em lugar nenhum: só há neve. Sem horizonte, os macacos viram marcas no papel, quase uma escrita à mão.',
        shoot: 'Olhe de cima para algo claro: neve, areia, um tampo de mesa. Deixe pequenas coisas escuras se espalharem e não mostre as bordas.',
      },
      about:
        'Yamamoto estudou pintura antes da fotografia. As cópias costumam ser menores que uma mão, tonalizadas com chá, pintadas, amassadas ou rasgadas, e são expostas em grupos ao longo de uma parede. Trabalhos mais recentes incluem ambrótipos, imagens únicas sobre vidro.',
      works: [
        {
          title: 'Página da galeria',
          notice: 'Leia os tamanhos ao lado das imagens e depois levante a mão para comparar. Como uma imagem muda quando você precisa chegar perto para vê-la?',
        },
        {
          title: 'Posts recentes',
          notice: 'Procure vistas de uma exposição. A parede vazia entre as cópias faz parte da obra. O que esse espaço faz?',
        },
      ],
      lookFor: [
        'Vazio. Quanto da imagem é quase nada?',
        'A cópia como objeto: bordas, manchas, dobras.',
        'Grupos. Como você os leria: como uma linha, uma nuvem ou um caminho?',
      ],
      exercise: {
        title: 'Do tamanho da sua palma',
        steps: [
          'Escolha dez imagens silenciosas que você já tem: um pássaro, uma pedra, uma mão, o céu.',
          'Imprima-as em tamanho não maior que a palma da sua mão, em papel comum, se quiser.',
          'Leve-as no bolso por uma semana e deixe que se gastem.',
          'Arrume-as sobre uma mesa ou na parede, com espaço entre elas. Vá mudando de lugar até não querer mexer mais.',
        ],
      },
    },
  },
};
