import { useContext } from 'react';
import LocaleContext from './LocaleContext';
import { getI18n } from './I18nSource';

export default function useLocale() {
  const { i18n: i18nFromContext } = useContext(LocaleContext);
  const i18n = i18nFromContext || getI18n();
  return {
    i18n,
    t: i18n,
  };
}
