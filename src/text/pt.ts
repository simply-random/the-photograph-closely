import type { Messages } from './en';

export const pt: Messages = {
  ui: {
    lead: 'Escolha um nome. Primeiro olhe, depois leia e então saia para experimentar.',
    all: 'Todos os fotógrafos',
    today: 'A fotografia de hoje',
    'group.street': 'Rua, encenação e tempo',
    'group.everyday': 'Luz e vida cotidiana',
    'group.color': 'Cor e trabalho artesanal',
    footer: 'Os desenhos são nossos. As fotografias pertencem a quem as fez e são exibidas pelos sites que as hospedam.',
    rights: '© 2026 The Photograph, Closely. Todos os direitos reservados.',
    damaged: 'Não foi possível ler seus dados salvos. Eles foram guardados à parte neste aparelho, e o app começou do zero.',
    saveFailed: 'Suas alterações não estão sendo salvas. O armazenamento deste navegador está cheio ou desativado.',
    close: 'Fechar',
    cancel: 'Cancelar',

    look: 'Olhe',
    choose: 'O que olhar',
    looked: 'Já olhei. O que devo notar?',
    lookFor: 'Procure',
    try: 'Experimente: {title}',
    offline: 'Você está sem conexão. O guia continua funcionando, mas as fotos precisam de internet.',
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
    'quiet.more': 'Mais imagens e o guia',

    settings: 'Configurações',
    language: 'Idioma',
    auto: 'Igual ao aparelho',
    colors: 'Cores',
    light: 'Claro',
    dark: 'Escuro',
    backup: 'Backup',
    backupHint: 'Suas fotos ficam só neste aparelho. Salve um backup para levá-las a outro lugar ou mantê-las em segurança.',
    backupSave: 'Salvar um backup',
    backupRestore: 'Restaurar um backup',
    backupBad: 'Esse arquivo não é um backup deste app. Nada foi alterado.',
    backupAsk: 'Isso substitui tudo o que está salvo neste aparelho, inclusive suas fotos.',
    replace: 'Substituir',
    restored: 'Backup restaurado.',
    privacy: 'Privacidade',
    privacyText:
      'Sem conta, anúncios ou rastreamento. Nada é carregado de outros sites até você tocar para mostrar. A partir daí, o site pode ver sua visita, como se você o tivesse aberto diretamente.',
  },
  guides: {
    moriyama: {
      line: 'Ruas em preto e branco duro, fotografadas em movimento',
      quiet: [
        {
          start: 'Uma rua à noite. Não tenha pressa.',
          question: 'O que está acontecendo aqui?',
          answer: 'É difícil dizer, e deve ser assim. É Tóquio, em 21 de outubro de 1969, uma noite de protestos em massa. Há uma pequena figura na rua, e o clarão, o grão e a inclinação transmitem o alarme que uma imagem nítida desfaria.',
          shoot: 'Depois que escurecer, encontre uma rua com uma luz muito forte. Incline a câmera, não espere que ela fique firme e guarde a imagem que dá a sensação de estar lá.',
        },
        {
          start: 'Um cão de rua. Não tenha pressa.',
          question: 'Você passaria ao lado deste cão?',
          answer: 'A câmera está baixa, quase na altura do cão, e vocês ficam cara a cara. O pelo é quase preto puro, e sua mente completa o resto.',
          shoot: 'Agache até ficar na altura do assunto. Fotografe com luz dura, passe para preto e branco e aumente o contraste até as sombras se fecharem.',
        },
      ],
      about:
        'Moriyama caminha pela cidade com uma câmera compacta e fotografa depressa, uma imagem atrás da outra. No fim dos anos 1960, a revista Provoke tornou famoso esse visual áspero, tremido e fora de foco: “are, bure, boke”.',
      works: [
        {
          title: 'Cão de rua',
          notice: 'Você passaria ao lado deste cão? A câmera está baixa, quase na altura do cão, e vocês ficam cara a cara. O pelo é quase preto puro, e sua mente completa o resto.',
        },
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
      quiet: [
        {
          start: 'Um pequeno diabo. Não tenha pressa.',
          question: 'De que tamanho ele é?',
          answer: 'É um brinquedo, um dos muitos na casa de Araki, entre flores artificiais. De perto, na altura dele e cercado de escuro, tem a presença de um retrato.',
          shoot: 'Escolha um brinquedo ou enfeite de casa. Fique na altura dos olhos dele, ilumine de um lado e fotografe como se fosse uma pessoa.',
        },
        {
          start: 'Uma faixa de pedestres. Não tenha pressa.',
          question: 'Por que o poste está na imagem?',
          answer: 'Quase todo mundo daria um passo para o lado para evitá-lo. Aqui ele está bem na frente e divide a rua em duas pequenas cenas: uma à esquerda, outra à direita. Um obstáculo pode sustentar uma imagem.',
          shoot: 'Encontre algo que atrapalhe: um poste, uma árvore, a moldura de uma janela. Não desvie. Use-o para dividir a imagem em duas, com algo acontecendo de cada lado.',
        },
      ],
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
      quiet: [
        {
          start: 'Uma figura correndo. Não tenha pressa.',
          question: 'É uma pessoa ou uma criatura?',
          answer: 'É o dançarino Tatsumi Hijikata. Contra o céu claro não há rosto, só uma forma, e sua mente decide o que ela é.',
          shoot: 'Peça a alguém que se mova com o céu claro ao fundo. Agache e escureça a imagem até restar só a forma.',
        },
        {
          start: 'Alguns rostos no escuro. Não tenha pressa.',
          question: 'Quantos rostos há?',
          answer: 'Três. A mulher idosa tem a luz. Um rosto se inclina pela esquerda, e outro, à direita, quase se perde no preto. A luz decide quem você encontra primeiro.',
          shoot: 'Peça a duas pessoas que se sentem bem juntas em um quarto escuro com uma só lâmpada. Mova a lâmpada até que um rosto fique claro e o outro quase desapareça.',
        },
      ],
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
      quiet: [
        {
          start: 'Três fotografias do mar. Comece pela primeira.',
          question: 'O que há para ver quando não há quase nada?',
          answer: 'Uma linha no meio. O resto é luz e ar. As outras duas têm o mesmo enquadramento, então você só vê o que mudou.',
          shoot: 'Escolha uma vista. Ponha o horizonte exatamente no meio e fotografe do mesmo jeito em três horários diferentes.',
        },
        {
          start: 'Um cinema vazio. Não tenha pressa.',
          question: 'Que filme está passando?',
          answer: 'O filme inteiro. O obturador ficou aberto durante toda a sessão: cada cena caiu no mesmo lugar, e juntas viraram branco. É essa luz também que mostra a sala.',
          shoot: 'Apoie o celular em algo firme e faça a exposição mais longa que ele permitir, de uma tela ou do trânsito. Veja o que o tempo soma.',
        },
      ],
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
      quiet: [
        {
          start: 'Uma folha. Não tenha pressa.',
          question: 'Quanto desta imagem está nítido?',
          answer: 'A gota e um pouco da folha ao redor. Todo o resto é suave, e assim algo minúsculo vira o mundo inteiro.',
          shoot: 'Encontre algo menor que uma moeda. Chegue tão perto quanto sua câmera consiga focar e deixe o resto suave.',
        },
        {
          start: 'Uma colina depois do pôr do sol. Não tenha pressa.',
          question: 'O que são as luzinhas?',
          answer: 'Vaga-lumes, embaixo, no escuro. Alguns são pontos e outros são riscos, porque o obturador ficou aberto enquanto voavam. O escuro ocupa quase toda a imagem e deixa que brilhem.',
          shoot: 'Ao anoitecer, apoie a câmera em algo firme e use uma exposição longa. Espere pequenas luzes em movimento, como bicicletas ou alguém com uma lanterna, e deixe a maior parte da imagem escura.',
        },
      ],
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
      quiet: [
        {
          start: 'Um parque na primavera. Não tenha pressa.',
          question: 'As crianças são minúsculas. Por que você as encontrou tão rápido?',
          answer: 'Nada encosta nelas. Com grama livre em volta, é impossível não ver duas figuras pequenas.',
          shoot: 'Pergunte a alguém se você pode fotografar. Afaste-se até a pessoa parecer pequena e espere que nada encoste no contorno dela.',
        },
        {
          start: 'Uma criança em um balanço. Não tenha pressa.',
          question: 'O rosto faz falta?',
          answer: 'Provavelmente não. As costas, a camiseta listrada e as correntes dizem o bastante, e, como a criança está voltada para as flores, você também olha para elas.',
          shoot: 'Fotografe de costas alguém que você conhece enquanto a pessoa olha para algo. Deixe que as costas contem quem é.',
        },
      ],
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
      quiet: [
        {
          start: 'Um retrato. Não tenha pressa.',
          question: 'O que a luz faz com o rosto?',
          answer: 'Metade está na sombra, e uma linha escura cruza uma bochecha. A luz irregular lembra uma tarde de verdade, não um estúdio.',
          shoot: 'Peça a uma pessoa amiga que se sente perto de uma janela com sol. Espere uma sombra cruzar o rosto dela e então fotografe.',
        },
        {
          start: 'Uma pessoa em uma porta. Não tenha pressa.',
          question: 'Funcionaria com os braços abaixados?',
          answer: 'Tente imaginar. Os braços erguidos transformam uma entrada comum em um palco. As paredes escuras seguram o olhar lá dentro, e o sol por trás lança a sombra na sua direção.',
          shoot: 'Fique em um lugar escuro e olhe para fora por uma porta iluminada. Peça a alguém que fique nela e faça algo grande com os braços.',
        },
      ],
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
      quiet: [
        {
          start: 'Encontre a imagem com mais luz. Fique com ela.',
          question: 'O que a luz levou embora?',
          answer: 'O que falta, você começa a imaginar. Por isso a imagem parece mais uma lembrança do que um registro.',
          shoot: 'Fotografe alguém diante de uma janela clara ou de uma lâmpada. Deixe a luz transbordar em vez de corrigi-la.',
        },
        {
          start: 'Uma lâmpada na calçada. Não tenha pressa.',
          question: 'Qual luz está acesa?',
          answer: 'O tubo, não. Aqui o sol faz todo o trabalho e corta a calçada em uma metade clara e outra azul. Uma lâmpada apagada e fora do lugar vira aquilo que você olha.',
          shoot: 'Encontre algo jogado fora ou fora do lugar, sob sol forte. Chegue perto e deixe a borda de uma sombra atravessar a imagem.',
        },
      ],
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
      quiet: [
        {
          start: 'Um campo de flores. Não tenha pressa.',
          question: 'Onde você está?',
          answer: 'No meio das flores. As da frente estão tão perto que se dissolvem em manchas vermelhas e rosa, e você olha através delas para as nítidas lá atrás.',
          shoot: 'Encoste a câmera em flores ou folhas e foque em algo mais distante. Deixe o primeiro plano virar pura cor.',
        },
        {
          start: 'Um caminho entre flores. Não tenha pressa.',
          question: 'Onde o jardim termina?',
          answer: 'É difícil achar uma borda. As flores enchem os lados e o alto, e o chão brilhante repete as cores. Ninagawa cria lugares assim com a equipe criativa EiM: aqui a cor primeiro é construída e depois fotografada.',
          shoot: 'Ponha flores ou objetos coloridos ao lado de algo que reflita: um espelho, um chão molhado, um celular apagado. Encha o quadro até não ver onde terminam os de verdade.',
        },
      ],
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
      quiet: [
        {
          start: 'Macacos na neve. Não tenha pressa.',
          question: 'Onde termina o chão e começa o céu?',
          answer: 'Em lugar nenhum: só há neve. Sem horizonte, os macacos viram marcas no papel, quase uma escrita à mão.',
          shoot: 'Olhe de cima para algo claro: neve, areia, um tampo de mesa. Deixe pequenas coisas escuras se espalharem e não mostre as bordas.',
        },
        {
          start: 'Um animal. Não tenha pressa.',
          question: 'De quão pouco uma imagem precisa?',
          answer: 'De uma pequena forma escura e quase mais nada. O vazio não é o que sobrou: ele diz como o lugar é amplo e como o animal está só ali.',
          shoot: 'Encontre uma coisa pequena em uma superfície grande e lisa: neve, areia, uma parede, uma mesa. Afaste-se até que ela quase desapareça e pare um pouco antes.',
        },
      ],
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
    ueda: {
      line: 'Pessoas dispostas na areia como peças de um jogo',
      quiet: [
        {
          start: 'Uma família na areia. Não tenha pressa.',
          question: 'Alguém aqui encobre outra pessoa?',
          answer: 'Não. Cada um tem seu próprio pedaço de céu vazio, e assim você lê um de cada vez, como palavras em uma linha. É a própria família de Ueda, no papel dela mesma.',
          shoot: 'Encontre um lugar simples: uma praia, um campo, um estacionamento vazio. Dê a cada pessoa algo para fazer e espaço dos dois lados, e afaste-se o bastante para que fiquem separadas.',
        },
        {
          start: 'Uma pessoa e uma nuvem. Não tenha pressa.',
          question: 'O que a nuvem está fazendo ali?',
          answer: 'Ela flutua bem acima da cabeça, como um chapéu que voou. Ninguém move uma nuvem, mas quem fotografa pode se mover, se agachar e esperar até que duas coisas muito distantes pareçam juntas.',
          shoot: 'Saia em um dia com poucas nuvens pequenas. Agache bem e coloque uma delas exatamente acima de uma pessoa, uma árvore ou uma chaminé.',
        },
      ],
      about:
        'Ueda (1913-2000) viveu em Tottori, perto das dunas mais conhecidas do Japão, que viraram um estúdio a céu aberto. As imagens são encenadas e brincalhonas, e o estilo tem nome próprio: “Ueda-cho”, o tom Ueda.',
      works: [
        {
          title: 'Papai, mamãe e as crianças',
          notice: 'Percorra a fila da esquerda para a direita. O que cada pessoa segura ou faz? Agora imagine todas paradas, de mãos vazias. O que se perde?',
        },
        {
          title: 'As crianças ao longo do ano',
          notice: 'O chão é uma faixa fina e o resto é céu. Cubra com o dedo o poste da direita. O que ele segurava no lugar?',
        },
        {
          title: 'Meninas na areia',
          notice: 'Uma menina está perto, e as outras vão ficando menores atrás. Elas brincam juntas ou cada uma está sozinha? Repare que ninguém se toca.',
        },
      ],
      lookFor: [
        'Espaços. O que mudaria se duas pessoas ficassem mais próximas?',
        'O horizonte. É um lugar ou só uma linha onde ficar de pé?',
        'Objetos: um chapéu, um guarda-chuva, uma bicicleta. O que fazem pela forma?',
      ],
      exercise: {
        title: 'Peças no tabuleiro',
        steps: [
          'Peça meia hora a três pessoas e vá com elas a um lugar de fundo simples.',
          'Coloque-as em fila, com espaços largos, e dê a cada uma um objeto simples.',
          'Afaste-se bastante, mantenha a câmera nivelada e deixe mais céu do que chão.',
          'Mude uma pessoa de lugar e fotografe de novo. Qual espaço funciona melhor?',
        ],
      },
    },
    domon: {
      line: 'A vida real, nunca posada: crianças e ruas do pós-guerra',
      quiet: [
        {
          start: 'Crianças amontoadas. Não tenha pressa.',
          question: 'O que todos estão fazendo?',
          answer: 'Brincando de oshikura manju, um jogo de empurrar que esquenta o corpo. Alguns riem, um olha para fora da imagem, e ninguém se arruma para a câmera. Primeiro veio a brincadeira, depois a fotografia.',
          shoot: 'Encontre pessoas ocupadas com um jogo ou um trabalho e pergunte se pode fotografar. Fique até que se esqueçam de você e espere até que cada uma esteja fazendo algo diferente.',
        },
        {
          start: 'Alguns meninos em uma rua. Não tenha pressa.',
          question: 'Onde a luta é mais feroz, nos meninos ou nas sombras?',
          answer: 'Eles brincam de espadachins, e o título cita dois heróis: Kondo Isami e Kurama Tengu. Com o sol baixo, as sombras se esticam pela rua e travam uma segunda batalha, maior.',
          shoot: 'Saia quando o sol estiver baixo e houver gente em movimento. Fotografe de modo que as sombras ocupem mais espaço do que as pessoas.',
        },
      ],
      about:
        'Domon (1909-1990) defendia um realismo “absolutamente não encenado”. No começo dos anos 1950, eram as crianças de Koto, na Tóquio operária. Depois vieram as pessoas que viviam em Hiroshima com os efeitos da bomba e uma longa série sobre templos antigos.',
      works: [
        {
          title: 'Soltando pipa',
          notice: 'A rua é larga e está quase vazia. Siga o rosto da criança até a pipa. Que parte da imagem faz você sentir o vento?',
        },
        {
          title: 'Rabiscos',
          notice: 'O muro está cheio de desenhos, e duas cabeças escuras quase somem diante dele. O que você viu primeiro: os desenhos ou as crianças?',
        },
      ],
      lookFor: [
        'Rostos ocupados. Quem notou a câmera e quem não notou?',
        'Chão e paredes. O que dizem sobre o lugar e a época?',
        'O auge. O que a imagem perderia um segundo antes?',
      ],
      exercise: {
        title: 'Saber esperar',
        steps: [
          'Escolha um ponto onde algo acontece: uma barraca de feira, um parquinho, uma oficina. Se houver crianças, peça antes aos pais.',
          'Fique trinta minutos e não ande mais do que alguns passos.',
          'Não peça nada e não arrume nada. Só fotografe quando algo mudar.',
          'Guarde uma imagem. Anote o que aconteceu logo antes.',
        ],
      },
    },
    tomatsu: {
      line: 'O Japão do pós-guerra em objetos, pele e ruas',
      quiet: [
        {
          start: 'Um relógio. Não tenha pressa.',
          question: 'Que horas ele marca?',
          answer: 'Onze e dois. Ele parou quando a bomba atômica caiu sobre Nagasaki, em 9 de agosto de 1945. Tomatsu o fotografou dezesseis anos depois, sozinho sobre um fundo claro, sem nada que suavize o que ele diz.',
          shoot: 'Encontre um objeto que passou por alguma coisa. Ponha-o em uma superfície lisa, ilumine de um lado e deixe de fora tudo o que o explica.',
        },
        {
          start: 'Uma figura em movimento. Não tenha pressa.',
          question: 'O que está nítido aqui?',
          answer: 'Quase nada, e é assim que você sente a velocidade. O chão virou rastros, e a figura está só em todo esse espaço, em pleno desequilíbrio. É Tóquio em 1969, um ano de protestos.',
          shoot: 'Peça a alguém que passe correndo. Use uma velocidade baixa, acompanhe a pessoa com a câmera ao fotografar e deixe o fundo borrar.',
        },
      ],
      about:
        'Tomatsu (1930-2012), de Nagoya, ajudou a fundar o grupo de fotógrafos VIVO em 1959 e influenciou muitos dos que vieram depois, entre eles Moriyama. A obra vai de Nagasaki e das bases americanas aos protestos estudantis em Shinjuku e, mais tarde, a Okinawa.',
      works: [
        {
          title: 'Protesto 1',
          notice: 'Uma figura corre, e tudo em volta está borrado. Ela corre em direção a algo ou foge de algo? O que na imagem diz isso a você?',
        },
        {
          title: 'Protesto 2',
          notice: 'Quase todo o quadro é preto ou branco estourado. Com quão pouco você já sabe que o momento é tenso?',
        },
      ],
      lookFor: [
        'Objetos no lugar de pessoas. De quem era?',
        'Superfícies: pele, vidro, asfalto, metal. Qual delas você quase poderia tocar?',
        'O que a imagem não diz. Onde você precisou do título?',
      ],
      exercise: {
        title: 'Provas',
        steps: [
          'Escolha um lugar com passado: uma estação, uma loja antiga, a cozinha da sua família.',
          'Fotografe ali dez objetos ou marcas, e nenhuma pessoa.',
          'Encha o quadro com cada um. Deixe a luz lateral revelar a superfície.',
          'Ponha cinco em fila e mostre a alguém. Pergunte o que aconteceu ali.',
        ],
      },
    },
    fukase: {
      line: 'Corvos, família e uma longa solidão',
      quiet: [
        {
          start: 'Um corvo. Não tenha pressa.',
          question: 'Ele está voando ou caiu?',
          answer: 'A imagem não diz. A asa está aberta, mas as penas estão salpicadas de branco, e não há horizonte que mostre para que lado é o alto. O que você decide talvez diga algo sobre você.',
          shoot: 'Fotografe algo escuro contra a neve, uma parede branca ou um céu claro. Deixe de fora tudo o que poderia explicá-lo.',
        },
        {
          start: 'Um corvo. Não tenha pressa.',
          question: 'Quanto do pássaro você vê de verdade?',
          answer: 'Pouco mais do que o contorno e uma garra erguida. O resto é preto, e você o preenche com o que sente. Fukase começou a fotografar corvos por volta do fim de um casamento.',
          shoot: 'Encontre um pássaro, uma árvore ou uma pessoa contra um céu claro. Exponha para o céu, para que fiquem pretos, e espere um contorno que pareça estranho.',
        },
      ],
      about:
        'Fukase (1934-2012) vinha de uma família com um estúdio fotográfico em Hokkaido. O livro Ravens saiu em 1986 e costuma ser citado entre os melhores fotolivros já feitos. Outras séries acompanham a família, um gato e Yoko, com quem Fukase viveu um casamento.',
      works: [
        {
          title: 'Corvo',
          notice: 'Quanto do pássaro você vê de verdade? Pouco mais do que o contorno e uma garra erguida. O resto é preto, e você o preenche com o que sente. Fukase começou a fotografar corvos por volta do fim de um casamento.',
        },
        {
          title: 'Corvos em uma revista',
          notice: 'Estas páginas saíram na Camera Mainichi em 1979. Bandos, fios, sombras no chão: qual imagem inquieta você, e o que exatamente causa isso?',
        },
        {
          title: 'Kanazawa',
          notice: 'Yoko, de preto, está diante do mar com o vento nas mangas. Olhe só para o contorno. O que ele lembra?',
        },
      ],
      lookFor: [
        'Contorno. O que você descobre só pela forma?',
        'Grão e escuridão. O que a luz do dia tiraria?',
        'Um só assunto, de novo e de novo. Quando deixa de ser sobre pássaros?',
      ],
      exercise: {
        title: 'Um assunto, um sentimento',
        steps: [
          'Escolha um sentimento e uma coisa comum que possa carregá-lo: corvos, bicicletas, lâmpadas.',
          'Fotografe essa coisa em cinco dias diferentes: ao anoitecer, na chuva, através de um vidro.',
          'Deixe de fora tudo o que explica o sentimento, como rostos tristes.',
          'Ponha oito imagens em ordem e pergunte a alguém o que sente.',
        ],
      },
    },
    ishiuchi: {
      line: 'Roupas, pele e quartos que se lembram das pessoas',
      quiet: [
        {
          start: 'Um vestido. Não tenha pressa.',
          question: 'Quem o usou?',
          answer: 'A imagem não diz, mas deixa você imaginar: o tamanho, as florzinhas, as manchas. O vestido vem de Hiroshima e resistiu à bomba atômica. Está iluminado como algo precioso, não como uma prova.',
          shoot: 'Pegue emprestada uma roupa de alguém que você ama. Estenda-a sobre um lençol branco perto de uma janela e fotografe bem de cima, como se a pessoa estivesse ali.',
        },
        {
          start: 'Um par de sandálias. Não tenha pressa.',
          question: 'Elas formam um par?',
          answer: 'Estão juntas como se formassem, mas a ponta de uma é vermelha e a da outra é pálida. A imagem não explica. Elas vêm de Hiroshima, e o título traz só um número e o nome de quem as doou.',
          shoot: 'Fotografe um par de sapatos que alguém usou por anos. Coloque-os sobre algo liso, em luz suave, e procure o que diferencia o esquerdo do direito.',
        },
      ],
      about:
        'Ishiuchi é de 1947 e passou a infância em Yokosuka, um porto com uma grande base americana, e começou pelas ruas de lá e por prédios antigos de apartamentos. Depois vieram cicatrizes, os pertences de uma mãe e, a partir de 2007, roupas deixadas por pessoas que estavam em Hiroshima quando a bomba caiu. O Prêmio Hasselblad veio em 2014.',
      works: [
        {
          title: 'mother’s',
          notice: 'Um batom usado, maior do que na vida real. Olhe para a ponta gasta. O que ela conta que um retrato não poderia contar?',
        },
        {
          title: 'Apartment',
          notice: 'Um corredor escuro com luz no fundo. O que mostra que há gente morando aqui? O que você ouviria?',
        },
      ],
      lookFor: [
        'Marcas: dobras, manchas, remendos. Quais vieram de uma pessoa?',
        'Escala. O que acontece quando algo pequeno enche o quadro?',
        'Luz e tecido. Onde o pano parece brilhar?',
      ],
      exercise: {
        title: 'Um retrato sem rosto',
        steps: [
          'Peça a um parente ou amigo cinco coisas emprestadas que ele usa todos os dias.',
          'Ponha cada uma perto de uma janela, sobre algo liso. Sem flash.',
          'Encha o quadro e procure o desgaste em vez da beleza.',
          'Mostre as cinco imagens à pessoa. Pergunte qual se parece mais com ela.',
        ],
      },
    },
    hatakeyama: {
      line: 'Como as pessoas moldam a terra, e como ela responde',
      quiet: [
        {
          start: 'Uma baía. Não tenha pressa.',
          question: 'Quando você notou o telhado?',
          answer: 'A água está parada e a luz é suave, então a imagem parece calma no começo. Depois as tábuas viram casas. É Rikuzentakata, a cidade natal de Hatakeyama, sete semanas depois do tsunami de março de 2011.',
          shoot: 'Fotografe algo quebrado como você fotografaria uma paisagem: de longe, com a câmera nivelada, em luz suave. Deixe que os outros descubram aos poucos o que é.',
        },
        {
          start: 'Uma praia no inverno. Não tenha pressa.',
          question: 'O que havia aqui antes?',
          answer: 'Uma floresta de pinheiros, cerca de setenta mil árvores. O tsunami de 2011 deixou uma de pé. É a cidade natal de Hatakeyama, um ano depois. A neve e a água parada não mostram nada disso: a imagem precisa do título e da sua memória.',
          shoot: 'Vá a um lugar onde antes havia algo: uma loja, uma árvore, uma casa. Fotografe o que está lá agora, com calma e de frente, e use a data como título.',
        },
      ],
      about:
        'Hatakeyama, que nasceu em 1958, fotografou as pedreiras de calcário e as fábricas de cimento do Japão para Lime Works, e as explosões nas pedreiras para Blast. Desde o tsunami de 2011, uma série sobre Rikuzentakata acompanha a cidade na perda e na reconstrução.',
      works: [
        {
          title: '5 de agosto de 2012',
          notice: 'Na frente há fundações de concreto, e atrás passa uma fila de luzes e pessoas. O que havia aqui antes? O que a hora azul acrescenta?',
        },
        {
          title: 'Página da galeria',
          notice: 'Uma pedreira, um monte escuro, uma torre atrás de gotas de chuva, uma árvore. Quais são obra de pessoas? Olhe de novo para a árvore: por que metade está sem folhas?',
        },
      ],
      lookFor: [
        'A mão humana. Que linhas a natureza nunca traçaria?',
        'Distância. Por que não há ninguém perto?',
        'Datas como títulos. O que uma data acrescenta a uma paisagem?',
      ],
      exercise: {
        title: 'Antes que mude',
        steps: [
          'Encontre um lugar que estará diferente daqui a um ano: uma obra, um campo, a margem de um rio.',
          'Fique onde possa ficar de novo. Anote o ponto e a lente.',
          'Mantenha a câmera nivelada e escolha luz suave. Que a data seja o único título.',
          'Volte uma vez por mês. Depois de três visitas, liste o que mudou.',
        ],
      },
    },
    shiga: {
      line: 'Cenas noturnas criadas com quem mora no lugar',
      quiet: [
        {
          start: 'Uma cabana junto à água, à noite. Não tenha pressa.',
          question: 'Você viu o rosto?',
          answer: 'Alguém está na água até o queixo, olhando para você. O clarão e a forma branca atraem o olhar primeiro; o rosto chega tarde, e então a cena inteira muda.',
          shoot: 'Depois que escurecer, peça a alguém que fique onde seja fácil não notar. Ilumine outra coisa com força e veja quanto tempo os outros levam para encontrar a pessoa.',
        },
        {
          start: 'Duas pessoas à noite. Não tenha pressa.',
          question: 'O que está crescendo delas?',
          answer: 'Uma árvore arrancada, com as raízes no ar. O flash a mostra dura e nítida, e o escuro esconde tudo o que poderia explicá-la. Assim, algo real parece um sonho.',
          shoot: 'Depois que escurecer, peça a alguém que fique do lado de fora com algo grande: um galho, um lençol, uma escada. Use o flash e deixe o resto do mundo ficar preto.',
        },
      ],
      about:
        'Shiga, que nasceu em 1980, foi morar em Kitakama, um vilarejo na costa de Miyagi, onde passou a fotografar as festas e a criar imagens estranhas junto com a vizinhança. O tsunami de 2011 atingiu o vilarejo. A série Rasen Kaigan, “costa em espiral”, guarda os dois tempos, antes e depois.',
      works: [
        {
          title: 'Duas pessoas e uma árvore',
          notice: 'O que está crescendo delas? Uma árvore arrancada, com as raízes no ar. O flash a mostra dura e nítida, e o escuro esconde tudo o que poderia explicá-la. Assim, algo real parece um sonho.',
        },
        {
          title: 'Rita',
          notice: 'Uma figura pequena está sentada no canto, e algo enorme e escuro está no chão. Que história você inventou, e qual detalhe a começou?',
        },
        {
          title: 'Obras',
          notice: 'Escolha uma imagem da lista e tente adivinhar como foi feita antes de abrir. Que parte estava mesmo lá?',
        },
        { title: 'Posts recentes' },
      ],
      lookFor: [
        'Flash. O que ele mostra que a luz do dia não mostraria?',
        'Coisas impossíveis que estavam mesmo lá. Como foi feito?',
        'As pessoas na imagem. Com o que tiveram de concordar?',
      ],
      exercise: {
        title: 'Construa um sonho',
        steps: [
          'Escreva um sonho ou uma história de família em duas frases.',
          'Escolha uma imagem dali e construa com coisas que você tem em casa. Sem edição depois.',
          'Peça a alguém para participar, e decidam juntos como a pessoa fica.',
          'Fotografe à noite com flash. Mostre sem a história e pergunte o que as pessoas veem.',
        ],
      },
    },
  },
};
