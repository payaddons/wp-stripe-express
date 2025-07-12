import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en_US from './en_US.json';
import zh_CN from './zh_CN.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en_US
      },
      'zh_CN': {
        translation: zh_CN
      },
      'zh-Hans': {
        translation: zh_CN
      },
    },
    debug: false,
    lng: "en",
    fallbackLng: "en",
    keySeparator: false,
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: true,
    },
  });

  export default i18n;