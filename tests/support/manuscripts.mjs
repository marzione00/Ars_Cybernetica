// The manuscripts of the two languages, side by side.
import { readFileSync, readdirSync } from 'node:fs';
import { SITE } from './files.mjs';
import { readChapter } from '../../site/assets/chapters/read.mjs';

const folder = lang => new URL(`content/${lang}/chapters/`, SITE);
export const FILES = readdirSync(folder('it')).sort();
export const ENGLISH_FILES = readdirSync(folder('en')).sort();
export const source = (lang, file) => readFileSync(new URL(file, folder(lang)), 'utf8');
export const manuscript = (lang, file) => readChapter(source(lang, file));
