# Email font catalog

The generated family list uses the Google Fonts directory metadata distributed by [Expo Google Fonts](https://github.com/expo/google-fonts) in @expo-google-fonts/font-directory 0.4.93 (MIT). No font files are bundled. To update, unpack that npm package and run `node refresh-fonts.mjs /path/to/package/fontDirectory.json` here. Review removed keys before upgrading so existing email designs continue to load. Run `bun test ./fonts.test.ts` and update the expected family count after reviewing changes.

The picker, document validation, visual canvas, and HTML renderer share the registry in src/documents/blocks/helpers/fontFamily.ts. The reader uses inline CSS stacks plus per-family Google CSS links for the selected web fonts, outside MS Office conditional markup. Inboxes may ignore remote CSS. Preview substitutes local font stacks without changing stored selections. Legacy preset keys remain valid.
