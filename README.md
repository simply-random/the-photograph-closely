# The Photograph, Closely

Learn to see by looking closely at great photographers. The app opens on a different one each day, with the full list one tap away. Each photographer opens on one photograph, then one question, then one thing to go and shoot, with your own photo beside it. Behind that are more pictures and a short guide.

It runs in the browser and can be installed on a phone. The guides work with no signal once the app has been opened online; photographs need a connection. There are no accounts, ads or tracking, and your photos never leave the device.

## Photographs

No photograph is copied into this project. Pictures are shown by the sites that host them, such as Instagram, Flickr, a museum or the photographer's own site, in a frame inside the app and only after the reader taps to load them. Pages whose site does not allow that are links. The sketches are original drawings.

Please keep it that way: do not add image files of other people's work without their written permission.

## Run it

```bash
npm install
npm run dev       # http://localhost:5392
npm test
npm run build     # dist/, including the offline worker
npm run preview   # serves dist/ at http://localhost:5393
```

Offline support only works in the built app, not in `npm run dev`.

## Where things are

| File | What it holds |
|---|---|
| `src/guides.ts` | The photographers, their names and links. To add one, add it here and to `DAYS`, its words in every file in `src/text/`, and a sketch in `src/Drawing.tsx` |
| `src/text/` | Everything the app says, one file per language, in nine languages. Start with `en.ts`; the tests fail until every language has it |
| `src/embed.ts` | Which links can be shown in the app, and how |
| `src/data.ts` | Saved data. Everything read back, including backups, goes through `parseData` |
| `src/Quiet.tsx` | A photographer's first page: one photograph, alone for ten seconds, then one question, then your photo |
| `src/Today.tsx` | The opening page: the quiet page of whoever's day it is. The order is `DAYS` in `src/guides.ts`; each photographer comes back with the other of their two photographs |
| `src/Person.tsx` | More pictures and the guide |
| `src/photo.ts` | The reader's own photos, kept on the device and in backups |
| `scripts/` | Builds the offline worker and the icons |

Sister apps share the same storage area, so every saved name starts with `the-photograph-closely-`.

## License

Copyright (c) 2027 simply-random. [All rights reserved](LICENSE): the code is public to read, but may not be reused without written permission.

The Barlow typeface is used under the SIL Open Font License 1.1.
