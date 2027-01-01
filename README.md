# The Photograph, Closely

Learn to see by looking closely at great photographers. Each guide has pictures to look at, what to notice once you have looked, one exercise to try, and a place for your own notes. You can add photographers of your own.

It runs in the browser and can be installed on a phone. The guides and your notes work with no signal once the app has been opened online; photographs need a connection. There are no accounts, ads or tracking, and your notes never leave the device.

## Photographs

No photograph is copied into this project. Instagram and Flickr pictures are shown in those sites' own frames, from the photographer's account, and only after the reader taps to load them. Everything else is a link. The sketches are original drawings.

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
| `src/guides.ts` | The photographers, their names and links. To add one, add it here, its words in every file in `src/text/`, and a sketch in `src/Drawing.tsx` |
| `src/text/` | Everything the app says, one file per language, in nine languages. Start with `en.ts`; the tests fail until every language has it |
| `src/embed.ts` | Which links can be shown in the app, and how |
| `src/data.ts` | Saved data. Everything read back, including backups, goes through `parseData` |
| `src/Person.tsx` | A photographer's page |
| `scripts/` | Builds the offline worker and the icons |

Sister apps share the same storage area, so every saved name starts with `the-photograph-closely-`.

## License

Copyright (c) 2026 simply-random. [All rights reserved](LICENSE): the code is public to read, but may not be reused without written permission.

The Barlow typeface is used under the SIL Open Font License 1.1.
