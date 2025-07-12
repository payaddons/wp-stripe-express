import { init } from './I18nSource';
import en_US from './en_US.json';
import zh_CN from './zh_CN.json';
import es_ES from './es_ES.json';
import de_DE from './de_DE.json';
import ja_JP from './ja_JP.json';

init({
  language: 'en-US',
  resources: {
    en: en_US,
    'en-US': en_US,
    es: es_ES,
    'es-ES': es_ES,
    de: de_DE,
    'de-DE': de_DE,
    ja: ja_JP,
    'ja-JP': ja_JP,
    zh: zh_CN,
    'zh-CN': zh_CN,
    'zh-Hans': zh_CN,
  },
});
