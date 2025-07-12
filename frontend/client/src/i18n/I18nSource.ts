import keys from 'lodash/keys';
import orderBy from 'lodash/orderBy';
import flowRight from 'lodash/flowRight';
import interpolate from 'interpolate';

export interface Locale {
  [key: string]: string;
}

export interface Options {
  language?: string;
  resources?: { [language: string]: Locale };
}

class LocaleSource {
  language: string;

  resources: { [language: string]: Locale };

  constructor(options?: Options) {
    this.language = (options && options.language) || 'en-US';
    this.resources = (options && options.resources) || {};
  }

  get supportedLanguages() {
    return flowRight([orderBy, keys])(this.resources);
  }

  changeLanguage(language: string) {
    if (this.supportedLanguages.includes(language)) {
      this.language = language;
    }
  }

  addLanguage(language: string, locales: Locale) {
    if (!this.supportedLanguages.includes(language)) {
      this.resources[language] = locales;
    }
  }

  getLocales(language?: string): Locale {
    return this.resources[language || this.language] || null;
  }

  getLocale(
    key: string,
    params?: Array<string | number> | { [key: string]: string }
  ): string {
    const locales = this.getLocales(this.language);
    return (locales && key && interpolate(locales[key] || '', params)) || key;
  }
}

let instance = null;

export const init = (options?: Options) => {
  if (!instance) {
    instance = new LocaleSource(options);
  }
  return instance;
};

export const getInstance = () => instance;

export const getI18n = () => instance.getLocale.bind(instance);
