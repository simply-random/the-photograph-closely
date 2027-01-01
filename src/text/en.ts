import type { GuideId } from '../guides';

/** The words of one guide. `works` follows the order of its links in `src/guides.ts`. */
export interface GuideText {
  line: string;
  /** The quiet page: one photograph, one question, one thing to shoot. In the same order as `quiet` in `src/guides.ts`. */
  quiet: { start: string; question: string; answer: string; shoot: string }[];
  about: string;
  /** `notice` stays hidden until the reader has looked. */
  works: { title: string; notice?: string }[];
  lookFor: string[];
  exercise: { title: string; steps: string[] };
}
export interface Messages {
  ui: Record<keyof typeof ui, string>;
  guides: Record<GuideId, GuideText>;
}

const ui = {
  lead: 'Pick a photographer. Look first, read second, then go out and try it.',
  all: 'All photographers',
  today: 'Today’s photograph',
  'group.street': 'Street, staging and time',
  'group.everyday': 'Light and everyday life',
  'group.color': 'Color and craft',
  footer: 'The drawings are ours. Photographs belong to their photographers and are shown by the sites that host them.',
  rights: '© 2026 The Photograph, Closely. All rights reserved.',
  damaged: 'Your saved data could not be read. It was set aside on this device, and the app started fresh.',
  saveFailed: 'Your changes are not being saved. This browser’s storage is full or turned off.',
  close: 'Close',
  cancel: 'Cancel',

  look: 'Look',
  choose: 'What to look at',
  looked: 'I have looked. What should I notice?',
  lookFor: 'Look for',
  try: 'Try it: {title}',
  offline: 'You are offline. The guide still works, but photos need a connection.',
  show: 'Show from {site}',
  visit: '{site} will see your visit.',
  loading: 'Loading from {site}. This can take a few seconds.',
  nothing: 'Nothing showing?',
  openOn: 'Open on {site}',
  see: 'See {title}',
  seeSite: 'See the site',
  opens: 'Opens {site}. Come back here afterwards.',
  nude: 'Includes nude pictures.',

  'quiet.look': 'Look',
  'quiet.looked': 'I have looked',
  'quiet.tell': 'Tell me',
  'quiet.add': 'Add your photo',
  'quiet.stays': 'It stays on this device.',
  'quiet.beside': 'See yours beside it',
  'quiet.eye': 'Where does your eye go first in each?',
  'quiet.another': 'Try another photo',
  'quiet.remove': 'Remove yours',
  'quiet.you': 'You',
  'quiet.yours': 'Your photograph',
  'quiet.bad': 'That file could not be opened as a photo. Try another one.',
  'quiet.notSaved': 'Your photo could not be saved. This browser’s storage is full or turned off.',
  'quiet.notRemoved': 'Your photo could not be removed. Try again.',
  'quiet.more': 'More pictures and the guide',

  settings: 'Settings',
  language: 'Language',
  auto: 'Same as device',
  colors: 'Colors',
  light: 'Light',
  dark: 'Dark',
  backup: 'Backup',
  backupHint: 'Your photos are kept only on this device. Save a backup to move them or keep them safe.',
  backupSave: 'Save a backup',
  backupRestore: 'Restore a backup',
  backupBad: 'That file is not a backup from this app. Nothing was changed.',
  backupAsk: 'This replaces everything saved on this device, including your photos.',
  replace: 'Replace',
  restored: 'Backup restored.',
  privacy: 'Privacy',
  privacyText:
    'No account, ads or tracking. Nothing loads from any other site until you tap to show it. After that, the site can see your visit, as if you had opened it yourself.',
};

export const en: Messages = {
  ui,
  guides: {
    moriyama: {
      line: 'Streets in hard black and white, taken on the move',
      quiet: [
        {
          start: 'One street at night. Take your time with it.',
          question: 'What is happening here?',
          answer: 'It is hard to say, and it should be. This is Tokyo on October 21, 1969, a night of mass protest. One small figure is out in the road, and the glare, the grain and the tilt carry the alarm that a sharp picture would explain away.',
          shoot: 'After dark, find a street with one very bright light. Tilt the camera, do not wait for it to be steady, and keep the picture that feels like being there.',
        },
        {
          start: 'One stray dog. Take your time with it.',
          question: 'Would you walk past this dog?',
          answer: 'The camera is low, near the dog’s own height, so you meet it face to face. The fur is almost solid black, and your mind fills in the rest.',
          shoot: 'Crouch until you are as low as your subject. Photograph it in hard light, turn it black and white, and add contrast until the shadows close.',
        },
      ],
      about:
        'Moriyama walks the city with a compact camera and photographs quickly, one picture after another. In the late 1960s the magazine Provoke made its rough, blurred, out-of-focus look famous: “are, bure, boke”.',
      works: [
        {
          title: 'Stray dog',
          notice: 'Would you walk past this dog? The camera is low, near the dog’s own height, so you meet it face to face. The fur is almost solid black, and your mind fills in the rest.',
        },
        {
          title: 'Latest posts',
          notice:
            'The foundation mixes photographs with books and exhibition news. Pick one photograph and find its blackest area. What does the black hide, and would the picture be better if you could see it?',
        },
        {
          title: 'Photo gallery',
          notice: 'Go through ten pictures quickly, without stopping. Which one do you still remember? Go back to it and work out why.',
        },
      ],
      lookFor: [
        'Black that swallows detail. What is left when the middle greys are gone?',
        'Tilt, blur and grain. Do they feel like mistakes, or like walking?',
        'Posters, signs and shop windows. How often is the subject already a picture?',
      ],
      exercise: {
        title: 'One walk, thirty frames',
        steps: [
          'Set the camera to black and white, ISO 3200 and its widest lens.',
          'Walk a street you know for twenty minutes. Hold the camera at your chest and do not look at the screen.',
          'Take thirty pictures without checking any of them.',
          'Wait a day, then keep three. Write down what those three have that the others do not.',
        ],
      },
    },
    araki: {
      line: 'Life kept as a photographic diary: Tokyo, flowers, people close by',
      quiet: [
        {
          start: 'One small devil. Take your time with it.',
          question: 'How big is it?',
          answer: 'It is a toy, one of many at home with Araki, among artificial flowers. From close by, at its own height and with the dark around it, it has the presence of a portrait.',
          shoot: 'Pick a toy or an ornament at home. Go down to its eye level, light it from one side, and photograph it as if it were a person.',
        },
        {
          start: 'One street crossing. Take your time with it.',
          question: 'Why is the pole in the picture?',
          answer: 'Most people would step aside to avoid it. Here it stands right in front, and splits the street into two small scenes: one on the left, one on the right. An obstacle can hold a picture together.',
          shoot: 'Find something that is in the way: a pole, a tree, a window bar. Do not step around it. Use it to divide the picture in two, with something happening on each side.',
        },
      ],
      about:
        'In 1971 Araki published Sentimental Journey, a small book of honeymoon pictures, and has treated photography as a diary ever since. Much of the work is explicit, and the way Araki worked with models has been publicly criticized. This guide stays with the flowers and the diary.',
      works: [
        {
          title: 'Flower Rondeau',
          notice: 'The flower is so close that it stops being decoration. Is it opening or already fading? Notice what color and flash do to something so soft.',
        },
        {
          title: 'Sentimental Journey',
          notice: 'These are private pictures, made public. Which ones could be from anybody’s trip? What makes them belong together?',
        },
        { title: 'Gallery page' },
      ],
      lookFor: [
        'Closeness. Does the picture feel invited, or taken?',
        'Life and decay together. Where do you see both in one frame?',
        'Order. What does a plain picture gain from the one before it?',
      ],
      exercise: {
        title: 'Seven days, one flower',
        steps: [
          'Buy or pick one flower and put it near a window.',
          'Photograph it once a day for seven days, as close as your lens can focus.',
          'Do not tidy it when it starts to fade.',
          'Put the seven in order. Add one line about your own day under each.',
        ],
      },
    },
    hosoe: {
      line: 'Photographs staged like theater, with dancers and writers',
      quiet: [
        {
          start: 'One figure, running. Take your time with it.',
          question: 'Is it a person or a creature?',
          answer: 'It is the dancer Tatsumi Hijikata. Against the bright sky there is no face, only a shape, so your mind decides what it is.',
          shoot: 'Ask someone to move with the bright sky behind them. Crouch, and darken the picture until only their shape is left.',
        },
        {
          start: 'A few faces in the dark. Take your time with it.',
          question: 'How many faces are there?',
          answer: 'Three. The old woman has the light. One face leans in from the left, and another, on the right, is almost lost in the black. Light decides whom you meet first.',
          shoot: 'Ask two people to sit close together in a dark room with one lamp. Move the lamp until one face is clear and the other nearly disappears.',
        },
      ],
      about:
        'Hosoe helped to found the photographers’ group VIVO in 1959 and made pictures together with performers. Ordeal by Roses was made with the writer Yukio Mishima. Kamaitachi was made in the countryside with the dancer Tatsumi Hijikata.',
      works: [
        {
          title: 'Kamaitachi',
          notice: 'A performance in a real landscape. What is acted here, and what was there anyway? Ask how the picture would change without the sky, or without the ground.',
        },
        {
          title: 'Ordeal by Roses',
          notice: 'A famous face is used as an object in a story. What do you know from the picture alone, and what do you only guess?',
        },
        { title: 'More works' },
      ],
      lookFor: [
        'Gesture. What does the body say that a face could not?',
        'Hard light and deep shadow. Which shapes exist only because of them?',
        'Who made the picture: the photographer, the performer, or both?',
      ],
      exercise: {
        title: 'Direct one gesture',
        steps: [
          'Ask a friend to act one word, such as “wind” or “waiting”, without using their face.',
          'Use one lamp from the side and switch off everything else.',
          'Photograph in black and white. Move around them instead of asking them to turn.',
          'Show the best picture to someone else and ask which word they see.',
        ],
      },
    },
    sugimoto: {
      line: 'Sea, cinema and time, on large format film',
      quiet: [
        {
          start: 'Three photographs of the sea. Start with the first.',
          question: 'What is there to see when almost nothing is there?',
          answer: 'One line across the middle. The rest is light and air. The other two are framed the same way, so you see only what changed.',
          shoot: 'Choose one view. Put the horizon exactly in the middle, and photograph it the same way at three different hours.',
        },
        {
          start: 'One empty theater. Take your time with it.',
          question: 'What film is showing?',
          answer: 'All of it. The shutter stayed open for the whole film, so every scene landed on the same spot and added up to white. That light is also what shows you the theater.',
          shoot: 'Rest your phone on something steady and take the longest exposure it allows, of a screen or of passing traffic. See what time adds up to.',
        },
      ],
      about:
        'Sugimoto works in long series, each built on one simple rule. The Seascapes put the horizon halfway up the frame, every time. In Theaters, the exposure lasts as long as the film being shown.',
      works: [
        {
          title: 'Seascapes',
          notice: 'The framing never changes, so everything else becomes visible: air, water, light. Put two side by side and list only what differs.',
        },
        {
          title: 'Theaters',
          notice: 'A whole film has become one white rectangle. It is also the lamp that lights the room. What can you see only because of it?',
        },
        {
          title: 'Dioramas',
          notice: 'These are museum displays, not live scenes. What made you believe them, even for a moment? What gives them away?',
        },
      ],
      lookFor: [
        'The rule behind each series. Can you say it in one sentence?',
        'What has been left out: people, dates, color, events.',
        'Time. Is this a moment, an hour, or no time at all?',
      ],
      exercise: {
        title: 'Ten horizons',
        steps: [
          'Find one view with a clear horizon: sea, field or rooftops.',
          'Put the horizon exactly in the middle. Note where you stand and which lens you use.',
          'Come back at ten different times, in any weather, and take the same picture.',
          'Look at all ten together. Which differences had you never noticed before?',
        ],
      },
    },
    kawauchi: {
      line: 'Small things in clear, pale light',
      quiet: [
        {
          start: 'One leaf. Take your time with it.',
          question: 'How much of this picture is sharp?',
          answer: 'The drop, and a little of the leaf around it. Everything else is soft, so something tiny becomes the whole world.',
          shoot: 'Find something smaller than a coin. Go as close as your camera can focus, and let the rest stay soft.',
        },
        {
          start: 'One hill after sunset. Take your time with it.',
          question: 'What are the small lights?',
          answer: 'Fireflies, low in the dark. Some are dots and some are streaks, because the shutter stayed open while they flew. The dark takes up most of the picture, and it lets them glow.',
          shoot: 'At dusk, rest the camera on something steady and use a long exposure. Wait for small moving lights, such as bicycles or a friend with a flashlight, and leave most of the picture dark.',
        },
      ],
      about:
        'Kawauchi became known in 2001 with books such as Utatane, mostly square pictures made with a Rolleiflex. Illuminance, from 2011, gathers fifteen years of work. Ordinary things sit side by side and change each other.',
      works: [
        {
          title: 'Utatane',
          notice: 'Lights, water, a soap bubble, a net. Choose two neighbors on the page: what do they share? Look for shape and light before meaning.',
        },
        {
          title: 'Illuminance',
          notice: 'A drop of water on a leaf can be as bright as the sun. In each picture, find the brightest point. Is it the subject, or does it only lead you there?',
        },
        { title: 'Latest posts' },
      ],
      lookFor: [
        'Light as the subject. What is it touching, and is that thing important?',
        'Pale blue and soft shadow. How little contrast is enough?',
        'Pairs. What do two pictures say together that neither says alone?',
      ],
      exercise: {
        title: 'Three pairs at home',
        steps: [
          'Stay at home for an hour and follow the daylight from room to room.',
          'Take twenty square pictures of small things, each a little brighter than the camera suggests.',
          'Make three pairs that share a shape, a color or a kind of light.',
          'Write one word for each pair, but not the name of anything in it.',
        ],
      },
    },
    hamada: {
      line: 'Everyday life in soft light, with room around it',
      quiet: [
        {
          start: 'One park in spring. Take your time with it.',
          question: 'The children are tiny. Why did you find them so quickly?',
          answer: 'Nothing touches them. Open grass all around makes two small figures impossible to miss.',
          shoot: 'Ask someone if you may photograph them. Step back until they look small, and wait until nothing touches their outline.',
        },
        {
          start: 'One child on a swing. Take your time with it.',
          question: 'Do you miss the face?',
          answer: 'Probably not. The back, the striped shirt and the chains say enough, and because the child faces the blossom, you look at it too.',
          shoot: 'Photograph someone you know from behind while they look at something. Let the back tell who they are.',
        },
      ],
      about:
        'Hamada became known for photographs of two children growing up, published as the book Haru and Mina in 2012. Many of the pictures on Flickr are tagged Pentax 67II, a medium format film camera.',
      works: [
        {
          title: 'Two children in a park',
          notice: 'The children fill very little of the frame, yet you find them at once. They are on open grass, with nothing crowding them. Cover them with a finger: is it still a picture?',
        },
        {
          title: 'Path beside a fence',
          notice: 'How long did it take you to see the child? Branches, fence and flowers all lead to the same small gap. The brightest color is not the subject.',
        },
        {
          title: 'Swing, from behind',
          notice: 'You cannot see the face. What tells you how it feels? Notice how the two chains frame the figure and the pale blossom sets off the darker shirt.',
        },
        {
          title: 'Blossom and an empty swing',
          notice: 'Something large and blurred covers much of the frame. It puts you behind the branch, looking through. Who do you think has just left?',
        },
        { title: 'Latest posts' },
        { title: 'Official site' },
      ],
      lookFor: [
        'Distance. Where would you have stood, and how much closer is that?',
        'Pale, bright tones. Which parts are nearly white, and does it matter?',
        'Faces turned away. What do posture and space say instead?',
      ],
      exercise: {
        title: 'Ten steps back',
        steps: [
          'Choose someone busy with something ordinary, and ask if you may photograph them.',
          'Take the picture you would normally take.',
          'Walk ten steps back. Wait until nothing touches their outline, then take it again.',
          'Make the second one a little brighter than the camera suggests. Compare the two.',
        ],
      },
    },
    kawashima: {
      line: 'Close, warm portraits that never ask for a pose',
      quiet: [
        {
          start: 'One portrait. Take your time with it.',
          question: 'What is the light doing to the face?',
          answer: 'Half of it is in shadow, and a dark line crosses one cheek. Uneven light makes it feel like a real afternoon, not a studio.',
          shoot: 'Ask a friend to sit by a sunny window. Wait until a shadow crosses their face, then take the picture.',
        },
        {
          start: 'One person in a doorway. Take your time with it.',
          question: 'Would it work with the arms down?',
          answer: 'Try to imagine it. The raised arms turn an ordinary entrance into a stage. The dim walls around it keep your eye inside, and the sun from behind sends the shadow toward you.',
          shoot: 'Stand in a dim place and look out through a bright doorway. Ask a friend to stand in it and do something big with their arms.',
        },
      ],
      about:
        'Kawashima spent a year photographing one small girl on Sado Island through all four seasons. The book, Mirai-chan, came out in 2011 and became a bestseller in Japan.',
      works: [
        {
          title: 'Works',
          notice: 'Open the book with the girl in red at the table. Crying, eating, a runny nose: nothing is made pretty. How near was the camera, and how used to it was the child?',
        },
        { title: 'Latest posts' },
      ],
      lookFor: [
        'Strong, simple color, often red. What does it do to the mood?',
        'Camera height. Are you looking down at the person, or meeting their eyes?',
        'Moments just before or after the “good” picture.',
      ],
      exercise: {
        title: 'One person, one hour',
        steps: [
          'Ask someone you know well for an hour. For a child, ask a parent too.',
          'Do something together, such as cooking or walking, and keep the camera within reach.',
          'Stay at their eye level, one or two steps away. Never ask for a smile.',
          'Keep five pictures. Choose at least one in which they look nothing like a portrait.',
        ],
      },
    },
    okuyama: {
      line: 'Light leaks, blur and feeling, between art and film',
      quiet: [
        {
          start: 'Find the picture with the most light in it. Stay with that one.',
          question: 'What has the light taken away?',
          answer: 'Whatever is missing, you start to imagine it. That makes the picture feel more like a memory than a record.',
          shoot: 'Photograph someone in front of a bright window or a lamp. Let the light spill over them instead of correcting it.',
        },
        {
          start: 'One lamp on a sidewalk. Take your time with it.',
          question: 'Which light is on?',
          answer: 'Not the tube. The sun does all the work here, and cuts the pavement into a pale half and a blue half. An unlit lamp, out of place, becomes the thing you look at.',
          shoot: 'Find something thrown away or out of place, in hard sunlight. Get close, and let the edge of a shadow cross the picture.',
        },
      ],
      about:
        'Okuyama, born in Tokyo in 1991, is both a photographer and a film director. The book Bacon Ice Cream won the Kodansha Publishing Culture Award for photography in 2016.',
      works: [
        {
          title: 'Photographs',
          notice: 'Look at the page one picture at a time. When light burns out part of the frame, what are you still sure of? Notice the mood before you name the subject.',
        },
        {
          title: 'Latest posts',
          notice: 'Film stills and posters sit beside photographs. Which pictures make you want to know what happens next?',
        },
      ],
      lookFor: [
        'Overexposure and flare. What do they hide, and what do they add?',
        'Something between you and the subject: glass, haze, movement.',
        'Story. Does the picture feel like the middle of a scene?',
      ],
      exercise: {
        title: 'Into the light',
        steps: [
          'Go out in the last hour of sun, and face it. Never look at the sun through an optical viewfinder.',
          'Take ten pictures two stops brighter than the camera suggests.',
          'Take ten more through something: a window, a curtain, a plastic bag.',
          'Keep the three with the strongest feeling, even if nothing in them is sharp.',
        ],
      },
    },
    ninagawa: {
      line: 'Flowers and fantasy in color turned all the way up',
      quiet: [
        {
          start: 'One field of flowers. Take your time with it.',
          question: 'Where are you standing?',
          answer: 'Down among the flowers. The nearest ones are so close that they melt into patches of red and pink, and you look through them to the sharp ones behind.',
          shoot: 'Hold the camera right up against some flowers or leaves and focus on something farther away. Let the front turn into pure color.',
        },
        {
          start: 'One path through flowers. Take your time with it.',
          question: 'Where does the garden end?',
          answer: 'It is hard to find an edge. Flowers fill the sides and the top, and the shining floor repeats their colors. Ninagawa makes places like this with the creative team EiM, so here the color is built first and photographed second.',
          shoot: 'Put flowers or colored things next to something that reflects: a mirror, a wet floor, a dark phone. Fill the frame until you cannot see where the real ones stop.',
        },
      ],
      about:
        'Ninagawa is a photographer and film director, and a winner of the Kimura Ihei Award. The pictures have filled more than 120 books, as well as whole rooms of color and light.',
      works: [
        {
          title: 'Photography',
          notice: 'The page is a wall of small squares. Step back from the screen: which ones still call you? Open one and count its colors. There are probably fewer than you thought.',
        },
        {
          title: 'Latest posts',
          notice: 'Many of these show rooms you can walk into. Where does the photograph end and the space begin?',
        },
      ],
      lookFor: [
        'One color that rules the frame, and the one that fights it.',
        'Real or artificial? Look for flowers that could be either.',
        'Frames filled to the edge. Where can your eyes rest?',
      ],
      exercise: {
        title: 'Fill it with one color',
        steps: [
          'Choose one strong color before you leave home.',
          'Go to a market or a flower shop and ask if you may take pictures.',
          'Fill the whole frame with your color, then let in one small piece of its opposite.',
          'Raise the saturation until it is too much, then go back one step.',
        ],
      },
    },
    yamamoto: {
      line: 'Tiny prints, toned and worn, made to be held',
      quiet: [
        {
          start: 'Monkeys in the snow. Take your time with them.',
          question: 'Where does the ground end and the sky begin?',
          answer: 'Nowhere: there is only snow. Without a horizon, the monkeys become marks on paper, almost like handwriting.',
          shoot: 'Look down on something pale: snow, sand, a tabletop. Let small dark things scatter across it, and leave out the edges.',
        },
        {
          start: 'One animal. Take your time with it.',
          question: 'How little does a picture need?',
          answer: 'One small dark shape, and almost nothing else. The emptiness is not left over. It tells you how wide the place is, and how alone the animal is in it.',
          shoot: 'Find one small thing on a large plain surface: snow, sand, a wall, a table. Step back until it nearly disappears, and stop just before it does.',
        },
      ],
      about:
        'Yamamoto studied painting before photography. The prints are often smaller than a hand, toned with tea, painted on, creased or torn, and shown in groups across a wall. More recent work includes ambrotypes, one-off pictures on glass.',
      works: [
        {
          title: 'Gallery page',
          notice: 'Read the sizes beside the pictures, then hold up your hand to compare. How does a picture change when you must come close to see it?',
        },
        {
          title: 'Latest posts',
          notice: 'Look for views of an exhibition. The empty wall between the prints is part of the work. What does the space do?',
        },
      ],
      lookFor: [
        'Emptiness. How much of the picture is almost nothing?',
        'The print as an object: edges, stains, folds.',
        'Groups. How would you read them: as a line, a cloud or a path?',
      ],
      exercise: {
        title: 'The size of your palm',
        steps: [
          'Choose ten quiet pictures you already have: a bird, a stone, a hand, the sky.',
          'Print them no larger than your palm, on plain paper if you like.',
          'Carry them in a pocket for a week and let them wear.',
          'Arrange them on a table or wall, with space between them. Move them until you would not move them again.',
        ],
      },
    },
    ueda: {
      line: 'People set out on the sand like pieces in a game',
      quiet: [
        {
          start: 'One family on the sand. Take your time with them.',
          question: 'Does anyone here overlap anyone else?',
          answer: 'No. Each person has their own piece of empty sky, so you read them one by one, like words in a line. It is Ueda’s own family, playing themselves.',
          shoot: 'Find a plain place: a beach, a field, an empty car park. Give each person something to do and space on both sides, and stand far enough back to keep them apart.',
        },
        {
          start: 'One person and one cloud. Take your time with it.',
          question: 'What is the cloud doing there?',
          answer: 'It floats right above the head, like a hat that has blown off. Nobody can move a cloud, but a photographer can move, crouch and wait until two far-apart things belong together.',
          shoot: 'Go out on a day with a few small clouds. Crouch low, and place one of them exactly above a person, a tree or a chimney.',
        },
      ],
      about:
        'Ueda, born in 1913, lived in Tottori, near Japan’s best-known sand dunes, and used them as an open-air studio. The pictures are staged and playful, and the style has a name of its own: “Ueda-cho”, the Ueda tone.',
      works: [
        {
          title: 'Papa, Mama, and the Children',
          notice: 'Go along the line from left to right. What is each person holding or doing? Now imagine them all standing still with empty hands. What is lost?',
        },
        {
          title: 'Children the Year Around',
          notice: 'The ground is a thin strip and the rest is sky. Cover the pole on the right with a finger. What was it holding in place?',
        },
        {
          title: 'Girls on the sand',
          notice: 'One girl is close, and the others grow smaller behind. Are they playing together, or is each of them alone? Notice that nobody touches.',
        },
      ],
      lookFor: [
        'Gaps. What would change if two people stood closer?',
        'The horizon. Is it a place, or only a line to stand on?',
        'Props: a hat, an umbrella, a bicycle. What do they do for the shape?',
      ],
      exercise: {
        title: 'Pieces on a board',
        steps: [
          'Ask three people for half an hour, and go somewhere with a plain background.',
          'Place them in a row with wide gaps, and give each one a simple object.',
          'Stand well back, keep the camera level, and leave more sky than ground.',
          'Move one person and take it again. Which gap works better?',
        ],
      },
    },
    domon: {
      line: 'Real life, never posed: children and streets after the war',
      quiet: [
        {
          start: 'Children in a heap. Take your time with them.',
          question: 'What is everybody doing?',
          answer: 'Playing oshikura manju, a pushing game that keeps you warm. Some laugh, one looks right out of the picture, and nobody lines up for the camera. The game came first, and the photograph second.',
          shoot: 'Find people busy with a game or a job, and ask if you may take pictures. Stay until they forget you, then wait until everyone is doing something different.',
        },
        {
          start: 'A few boys in a street. Take your time with it.',
          question: 'Where is the fight wilder, in the boys or in their shadows?',
          answer: 'They are playing swordsmen, and the title names two heroes: Kondo Isami and Kurama Tengu. In the low sun the shadows stretch across the road and fight a second, bigger battle.',
          shoot: 'Go out when the sun is low and people are moving. Photograph them so that their shadows take up more room than they do.',
        },
      ],
      about:
        'Domon, born in 1909, argued for a realism that was “absolutely unstaged”. In the early 1950s that meant the children of Koto, in working-class Tokyo. Later came people in Hiroshima living with the effects of the bomb, and a long series on old temples.',
      works: [
        {
          title: 'Kite flying',
          notice: 'The street is wide and almost empty. Follow the child’s face up to the kite. Which part of the picture feels like wind?',
        },
        {
          title: 'Graffiti',
          notice: 'The wall is full of drawings, and two dark heads are nearly lost in front of it. What did you see first: the drawings or the children?',
        },
      ],
      lookFor: [
        'Busy faces. Who has noticed the camera, and who has not?',
        'Ground and walls. What do they tell you about the place and the time?',
        'The peak. What would the picture lose one second earlier?',
      ],
      exercise: {
        title: 'Wait for it',
        steps: [
          'Choose one spot where something goes on: a market stall, a playground, a workshop. With children, ask a parent first.',
          'Stay for thirty minutes, and move no more than a few steps.',
          'Ask for nothing and arrange nothing. Take a picture only when something changes.',
          'Keep one. Write down what happened just before it.',
        ],
      },
    },
    tomatsu: {
      line: 'Postwar Japan, seen in objects, skin and streets',
      quiet: [
        {
          start: 'One watch. Take your time with it.',
          question: 'What time does it show?',
          answer: 'Two minutes past eleven. It stopped when the atomic bomb fell on Nagasaki on August 9, 1945. Tomatsu photographed it sixteen years later, alone on a pale ground, with nothing to soften what it says.',
          shoot: 'Find one object that has been through something. Put it on a plain surface, light it from one side, and leave out everything that explains it.',
        },
        {
          start: 'One figure in motion. Take your time with it.',
          question: 'What is sharp here?',
          answer: 'Almost nothing, and that is how you feel the speed. The ground has turned into streaks, and the figure is alone in all that space, caught off balance. It is Tokyo in 1969, a year of protest.',
          shoot: 'Ask a friend to run past. Use a slow shutter, follow them with the camera as you shoot, and let the background smear.',
        },
      ],
      about:
        'Tomatsu, born in Nagoya in 1930, helped to found the photographers’ group VIVO in 1959 and influenced many who came after, Moriyama among them. The work moves from Nagasaki and American bases to student protest in Shinjuku and, later, to Okinawa.',
      works: [
        {
          title: 'Protest 1',
          notice: 'One figure runs, and everything around it is blurred. Is the person running toward something or away from it? What in the picture tells you?',
        },
        {
          title: 'Protest 2',
          notice: 'Most of the frame is black or burnt white. How little can you see and still know that the moment is tense?',
        },
      ],
      lookFor: [
        'Objects that stand for people. Whose was it?',
        'Surfaces: skin, glass, asphalt, metal. Which one could you almost touch?',
        'What the picture does not say. Where did you need the title?',
      ],
      exercise: {
        title: 'Evidence',
        steps: [
          'Choose a place with a past: a station, an old shop, your family’s kitchen.',
          'Photograph ten objects or marks there, and no people.',
          'Fill the frame with each one. Let light from the side bring out the surface.',
          'Put five in a row and show them to someone. Ask what happened there.',
        ],
      },
    },
    fukase: {
      line: 'Ravens, family and one long loneliness',
      quiet: [
        {
          start: 'One raven. Take your time with it.',
          question: 'Is it flying, or has it fallen?',
          answer: 'The picture does not tell you. The wing is spread, but the feathers are flecked with white, and there is no horizon to show which way is up. What you decide may say something about you.',
          shoot: 'Photograph something dark against snow, a white wall or a pale sky. Leave out everything that would explain it.',
        },
        {
          start: 'One raven. Take your time with it.',
          question: 'How much of the bird can you really see?',
          answer: 'Hardly more than its edge and one raised claw. The rest is black, so you fill it with what you feel. Fukase began to photograph ravens around the end of a marriage.',
          shoot: 'Find a bird, a tree or a person against a pale sky. Expose for the sky so that they turn black, and wait for an outline that looks strange.',
        },
      ],
      about:
        'Fukase, born in 1934, came from a family with a photo studio in Hokkaido. The book Ravens was published in 1986 and is often named among the best photobooks ever made. Other series follow the family, a cat, and Yoko, to whom Fukase was married.',
      works: [
        {
          title: 'Raven',
          notice: 'How much of the bird can you really see? Hardly more than its edge and one raised claw. The rest is black, so you fill it with what you feel. Fukase began to photograph ravens around the end of a marriage.',
        },
        {
          title: 'Ravens in a magazine',
          notice: 'These pages appeared in Camera Mainichi in 1979. Flocks, wires, shadows on the ground: which picture makes you uneasy, and what exactly does it?',
        },
        {
          title: 'Kanazawa',
          notice: 'Yoko, dressed in black, stands before the sea with the wind in her sleeves. Look only at the outline. What does it remind you of?',
        },
      ],
      lookFor: [
        'Outline. What can you tell from shape alone?',
        'Grain and darkness. What would daylight take away?',
        'One subject, again and again. When does it stop being about birds?',
      ],
      exercise: {
        title: 'One subject, one feeling',
        steps: [
          'Choose a feeling, and an ordinary thing that could carry it: crows, bicycles, lamps.',
          'Photograph that thing on five different days: at dusk, in rain, through glass.',
          'Leave out everything that explains the feeling, such as sad faces.',
          'Put eight pictures in order, then ask someone what they feel.',
        ],
      },
    },
    ishiuchi: {
      line: 'Clothes, skin and rooms that remember people',
      quiet: [
        {
          start: 'One dress. Take your time with it.',
          question: 'Who wore it?',
          answer: 'The picture does not say, but it lets you wonder: the size, the small flowers, the stains. The dress comes from Hiroshima and outlasted the atomic bomb. It is lit like something precious, not like evidence.',
          shoot: 'Borrow a piece of clothing from someone you love. Lay it on a white sheet by a window, and photograph it from straight above, as if the person were there.',
        },
        {
          start: 'One pair of sandals. Take your time with it.',
          question: 'Are they a pair?',
          answer: 'They stand together like one, but one toe cover is red and the other pale. The picture does not explain it. They come from Hiroshima, and the title gives only a number and the name of the person who donated them.',
          shoot: 'Photograph a pair of shoes that someone has worn for years. Put them on something plain, in soft light, and look for what makes the left different from the right.',
        },
      ],
      about:
        'Ishiuchi, born in 1947, grew up in Yokosuka, a port with a large American base, and began with its streets and with old apartments. Later came scars, a mother’s belongings and, from 2007, clothes left by people who were in Hiroshima when the bomb fell. The Hasselblad Award followed in 2014.',
      works: [
        {
          title: 'mother’s',
          notice: 'A used lipstick, larger than life. Look at its worn tip. What does it tell you that a portrait could not?',
        },
        {
          title: 'Apartment',
          notice: 'A dark corridor with light at the far end. What tells you that people live here? What would you hear?',
        },
      ],
      lookFor: [
        'Traces: creases, stains, repairs. Which of them came from a person?',
        'Scale. What happens when something small fills the frame?',
        'Light and cloth. Where does the fabric seem to glow?',
      ],
      exercise: {
        title: 'A portrait without a face',
        steps: [
          'Ask a relative or a friend to lend you five things they use every day.',
          'Lay each one by a window, on something plain. Use no flash.',
          'Fill the frame, and look for wear instead of beauty.',
          'Show them the five pictures. Ask which one is most like them.',
        ],
      },
    },
    hatakeyama: {
      line: 'How people shape the land, and how it answers',
      quiet: [
        {
          start: 'One bay. Take your time with it.',
          question: 'When did you notice the roof?',
          answer: 'The water is still and the light is soft, so the picture looks calm at first. Then the planks turn into houses. This is Rikuzentakata, Hatakeyama’s home town, seven weeks after the tsunami of March 2011.',
          shoot: 'Photograph something broken the way you would photograph a view: from a distance, level, in soft light. Let people find out slowly what it is.',
        },
        {
          start: 'One shore in winter. Take your time with it.',
          question: 'What used to be here?',
          answer: 'A pine forest, about seventy thousand trees. The tsunami of 2011 left one standing. This is Hatakeyama’s hometown, a year later. Snow and still water show nothing of it, so the picture needs its title and your memory.',
          shoot: 'Go to a place where something used to be: a shop, a tree, a house. Photograph what is there now, calmly and straight on, and write the date as the title.',
        },
      ],
      about:
        'Hatakeyama, born in 1958, photographed Japan’s limestone quarries and cement plants for Lime Works, and the explosions inside quarries for Blast. Since the tsunami of 2011, a series on Rikuzentakata has followed the town through loss and rebuilding.',
      works: [
        {
          title: 'August 5, 2012',
          notice: 'Concrete foundations lie in front, and a line of lights and people passes behind. What used to stand here? What does the blue hour add?',
        },
        {
          title: 'Gallery page',
          notice: 'A quarry, a dark hill, a tower behind raindrops, a tree. Which of them did people make? Look at the tree again: why is one half bare?',
        },
      ],
      lookFor: [
        'Human hands. Which lines would nature never draw?',
        'Distance. Why is nobody close?',
        'Dates as titles. What does a date add to a view?',
      ],
      exercise: {
        title: 'Before it changes',
        steps: [
          'Find a place that will look different in a year: a building site, a field, a river bank.',
          'Stand where you can stand again. Note the spot and the lens.',
          'Keep the camera level and choose soft light. Make the date the only title.',
          'Come back once a month. After three visits, list what has changed.',
        ],
      },
    },
    shiga: {
      line: 'Night scenes staged with the people who live there',
      quiet: [
        {
          start: 'One hut by the water, at night. Take your time with it.',
          question: 'Did you see the face?',
          answer: 'Someone is in the water up to the chin, looking at you. The glare and the white shape take your eye first, so the face comes late, and then the whole scene changes.',
          shoot: 'After dark, ask a friend to stand somewhere easy to miss. Light something else brightly, and see how long people take to find them.',
        },
        {
          start: 'Two people at night. Take your time with them.',
          question: 'What is growing out of them?',
          answer: 'An uprooted tree, with its roots in the air. The flash shows it hard and clear, and the dark hides everything that could explain it. So a real thing looks like a dream.',
          shoot: 'After dark, ask a friend to stand outside with something large: a branch, a sheet, a ladder. Use the flash, and let the rest of the world go black.',
        },
      ],
      about:
        'Shiga, born in 1980, moved to Kitakama, a small village on the coast of Miyagi, and became its photographer, recording festivals and making strange pictures together with the neighbors. The tsunami of 2011 struck the village. The series Rasen Kaigan, “spiral coast”, holds both times, before and after.',
      works: [
        {
          title: 'Two people and a tree',
          notice: 'What is growing out of them? An uprooted tree, with its roots in the air. The flash shows it hard and clear, and the dark hides everything that could explain it. So a real thing looks like a dream.',
        },
        {
          title: 'Rita',
          notice: 'A small figure sits in the corner, and something huge and dark lies on the floor. What story did you make up, and which detail started it?',
        },
        {
          title: 'Works',
          notice: 'Choose one picture from the list and guess how it was made before you open it. Which part was really there?',
        },
        { title: 'Latest posts' },
      ],
      lookFor: [
        'Flash. What does it show that daylight would not?',
        'Impossible things that really stood there. How was it done?',
        'The people in the picture. What did they have to agree to?',
      ],
      exercise: {
        title: 'Make a dream',
        steps: [
          'Write down a dream or a family story in two sentences.',
          'Choose one image from it, and build it from things you have at home. No editing afterwards.',
          'Ask someone to be in it, and decide together how they stand.',
          'Photograph it at night with the flash. Show it without the story, and ask what people see.',
        ],
      },
    },
  },
};
