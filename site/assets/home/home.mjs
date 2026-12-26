// The first page: its header, and the way to the English edition for who does not read Italian.
import { $ } from '../common/dom.mjs';
import { EN } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { offline } from '../common/offline.mjs';

header();
if (!EN && !navigator.languages?.some(one => one.toLowerCase().startsWith('it'))) $('english').hidden = false;
offline();
