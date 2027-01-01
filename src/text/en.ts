import type { GuideId } from '../guides';

/** The words of one guide. `works` follows the order of its links in `src/guides.ts`. */
export interface GuideText {
  line: string;
  /** The quiet page: one photograph, one question, one thing to shoot. */
  quiet: { start: string; question: string; answer: string; shoot: string };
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
  'group.street': 'Street, staging and time',
  'group.everyday': 'Light and everyday life',
  'group.color': 'Color and craft',
  done: 'Exercise done',
  hasNotes: 'Has notes',
  footer: 'The drawings are ours. Photographs belong to their photographers and are shown by the sites that host them.',
  rights: '© 2026 The Photograph, Closely. All rights reserved.',
  damaged: 'Your saved notes could not be read. They were set aside on this device, and the app started fresh.',
  saveFailed: 'Your changes are not being saved. This browser’s storage is full or turned off.',
  close: 'Close',
  cancel: 'Cancel',

  look: 'Look',
  choose: 'What to look at',
  looked: 'I have looked. What should I notice?',
  lookFor: 'Look for',
  try: 'Try it: {title}',
  tried: 'I have done this',
  notes: 'Your notes',
  notesHint: 'What did you see that you would like to try?',
  notesSaved: 'Saved on this device as you type.',
  offline: 'You are offline. The guide and your notes still work, but photos need a connection.',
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
  'quiet.again': 'Look again',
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
  'quiet.more': 'More pictures, guide and notes',

  settings: 'Settings',
  language: 'Language',
  auto: 'Same as device',
  colors: 'Colors',
  light: 'Light',
  dark: 'Dark',
  backup: 'Backup',
  backupHint: 'Your notes and photos are kept only on this device. Save a backup to move them or keep them safe.',
  backupSave: 'Save a backup',
  backupRestore: 'Restore a backup',
  backupBad: 'That file is not a backup from this app. Nothing was changed.',
  backupAsk: 'This replaces all notes and photos on this device.',
  replace: 'Replace',
  restored: 'Backup restored.',
  privacy: 'Privacy',
  privacyText:
    'No account, ads or tracking. Nothing loads from Instagram or Flickr until you tap to show it. After that, the site can see your visit, as if you had opened it yourself.',
};

export const en: Messages = {
  ui,
  guides: {
    moriyama: {
      line: 'Streets in hard black and white, taken on the move',
      quiet: {
        start: 'One stray dog. Take your time with it.',
        question: 'Would you walk past this dog?',
        answer: 'The camera is low, near the dog’s own height, so you meet it face to face. The fur is almost solid black, and your mind fills in the rest.',
        shoot: 'Crouch until you are as low as your subject. Photograph it in hard light, turn it black and white, and add contrast until the shadows close.',
      },
      about:
        'Moriyama walks the city with a compact camera and photographs quickly, one picture after another. In the late 1960s the magazine Provoke made its rough, blurred, out-of-focus look famous: “are, bure, boke”.',
      works: [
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
      quiet: {
        start: 'One bunch of flowers. Take your time with it.',
        question: 'Which of these colors would you find in a garden?',
        answer: 'Some of them look like paint. Against black there is nowhere else to look, so color becomes the subject and the flowers only carry it.',
        shoot: 'Put flowers in front of something black. Light them from close by, and fill the frame with color.',
      },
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
      quiet: {
        start: 'One figure, running. Take your time with it.',
        question: 'Is it a person or a creature?',
        answer: 'It is the dancer Tatsumi Hijikata. Against the bright sky there is no face, only a shape, so your mind decides what it is.',
        shoot: 'Ask someone to move with the bright sky behind them. Crouch, and darken the picture until only their shape is left.',
      },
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
      quiet: {
        start: 'Three photographs of the sea. Start with the first.',
        question: 'What is there to see when almost nothing is there?',
        answer: 'One line across the middle. The rest is light and air. The other two are framed the same way, so you see only what changed.',
        shoot: 'Choose one view. Put the horizon exactly in the middle, and photograph it the same way at three different hours.',
      },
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
      quiet: {
        start: 'One leaf. Take your time with it.',
        question: 'How much of this picture is sharp?',
        answer: 'The drop, and a little of the leaf around it. Everything else is soft, so something tiny becomes the whole world.',
        shoot: 'Find something smaller than a coin. Go as close as your camera can focus, and let the rest stay soft.',
      },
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
      quiet: {
        start: 'One park in spring. Take your time with it.',
        question: 'The children are tiny. Why did you find them so quickly?',
        answer: 'Nothing touches them. Open grass all around makes two small figures impossible to miss.',
        shoot: 'Ask someone if you may photograph them. Step back until they look small, and wait until nothing touches their outline.',
      },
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
      quiet: {
        start: 'One portrait. Take your time with it.',
        question: 'What is the light doing to the face?',
        answer: 'Half of it is in shadow, and a dark line crosses one cheek. Uneven light makes it feel like a real afternoon, not a studio.',
        shoot: 'Ask a friend to sit by a sunny window. Wait until a shadow crosses their face, then take the picture.',
      },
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
      quiet: {
        start: 'Find the picture with the most light in it. Stay with that one.',
        question: 'What has the light taken away?',
        answer: 'Whatever is missing, you start to imagine it. That makes the picture feel more like a memory than a record.',
        shoot: 'Photograph someone in front of a bright window or a lamp. Let the light spill over them instead of correcting it.',
      },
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
      quiet: {
        start: 'One night full of blossom. Take your time with it.',
        question: 'What is lighting the blossom?',
        answer: 'Something close by, far stronger than the small cold circle in the sky. Against black, the pink has nothing to compete with.',
        shoot: 'After dark, find a tree or a plant under a street lamp. Fill the frame with it, and let the sky go black.',
      },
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
      quiet: {
        start: 'Monkeys in the snow. Take your time with them.',
        question: 'Where does the ground end and the sky begin?',
        answer: 'Nowhere: there is only snow. Without a horizon, the monkeys become marks on paper, almost like handwriting.',
        shoot: 'Look down on something pale: snow, sand, a tabletop. Let small dark things scatter across it, and leave out the edges.',
      },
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
  },
};
