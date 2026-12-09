export interface FontDef {
  lojbanName: string;
  englishName: string;
  value: string;
  line: number;
  fontFamily?: string;
}

export interface AppState {
  text: string;
  size: number | null;
  family: string;
  theme: 'light' | 'dark';
}

export const FONTS: FontDef[] = [
  { lojbanName: 'modzi', englishName: 'Emoji', value: 'emoji', line: 1.5 },
  { lojbanName: 'vrude', englishName: 'Zbalermorna', value: 'vrude-regular', line: 1.2 },
  { lojbanName: 'crisa', englishName: 'Zbalermorna', value: 'crisa', line: 1.2 },
  { lojbanName: 'ritli', englishName: 'Zbalermorna', value: 'ritli-regular', line: 1.2 },
  { lojbanName: 'primihi', englishName: 'Zbalermorna', value: 'primihi-regular', line: 1.2 },
  { lojbanName: 'balvi', englishName: 'Zbalermorna', value: 'balvi-regular', line: 1.2 },
  { lojbanName: 'dunda', englishName: 'Zbalermorna', value: 'dunda-regular', line: 1.2 },
  { lojbanName: 'nerfopi', englishName: 'Zbalermorna', value: 'nerfopi-regular', line: 1.2 },
  { lojbanName: 'tanbo', englishName: 'Zbalermorna', value: 'tanbo-regular', line: 1.2 },
  { lojbanName: '.firakod.', englishName: 'Fira Code Zbalermorna', value: 'fira-code-zlm', line: 1.2 },
  { lojbanName: 'manri', englishName: 'Zbalermorna', value: 'manri', line: 1.2 },
  { lojbanName: 'drakono', englishName: 'Zbalermorna', value: 'drakono', line: 1.2 },
  { lojbanName: '.piper.karot.', englishName: 'Pepper & Carrot', value: 'piper-karot', line: 1.2 },
  { lojbanName: 'tisna', englishName: 'Zbalermorna', value: 'tisna-bold', line: 1.2 },
  { lojbanName: "latmo selyle'u", englishName: 'Accented Latin', value: 'accented-latin', line: 1.35, fontFamily: 'Arial' },
  { lojbanName: "mongolo selyle'u", englishName: 'Traditional Mongolian', value: 'mongolian', line: 1.5 },
  { lojbanName: "djivexi selyle'u", englishName: 'Thaana, MV Randhoo', value: 'mv-randhoo', line: 1.5 },
  { lojbanName: "su'unda", englishName: 'Sundanese', value: 'sundanese', line: 1.5 },
  { lojbanName: 'utco', englishName: 'Tibetan', value: 'tibetan', line: 1.6 },
  { lojbanName: 'krulermorna', englishName: 'Greek', value: 'krulermorna-greek', line: 1.35 },
  { lojbanName: 'krulermorna', englishName: 'Cyrillic', value: 'krulermorna-cyrillic', line: 1.35 },
  { lojbanName: "kopto selyle'u", englishName: 'Coptic', value: 'coptic', line: 1.35 },
  { lojbanName: 'brolermorna', englishName: 'Hebrew', value: 'brolermorna', line: 1.5 },
];

/** Orthographies whose converted output is real Unicode (copyable as text). */
export const UTF_COPY_FONTS = new Set([
  'emoji',
  'accented-latin',
  'mongolian',
  'mv-randhoo',
  'sundanese',
  'tibetan',
  'krulermorna-greek',
  'krulermorna-cyrillic',
  'coptic',
  'brolermorna',
]);
