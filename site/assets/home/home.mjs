// The first page: the theme, and the way to the English edition for who does not read Italian.
import { $ } from '../common/dom.mjs';
import { EN } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';

themeButton($('theme'));
if (!EN && !navigator.languages?.some(one => one.toLowerCase().startsWith('it'))) $('english').hidden = false;
offline();
