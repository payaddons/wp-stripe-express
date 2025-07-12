import * as React from 'react';
import interpolate from 'interpolate';

interface ConsumerProps {
  value?: string;
}

interface ProviderProps {
  locales: { [key: string]: string };
  children: React.Component | JSX.Element;
}

export type I18n = (
  id: string,
  params?: Array<string | number> | { [key: string]: string }
) => string;

export interface ContextProps {
  locales: { [key: string]: string };
  i18n: I18n;
}

const LocaleContext = React.createContext<Partial<ContextProps>>({});

const getLocale = (locales: { [key: string]: string }) => (
  id: string,
  params?: Array<string | number> | { [key: string]: string }
) => (locales && id && interpolate(locales[id] || '', params)) || id;

const identity = (v: any) => v; // eslint-disable-line @typescript-eslint/no-explicit-any

export function Provider({ locales, children, ...rest }: ProviderProps) {
  return (
    <LocaleContext.Provider
      value={{ locales, i18n: getLocale(locales), ...rest }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function consumer(Comp: React.ComponentType<ConsumerProps>) {
  const I18nConsumer = ({
    id,
    params,
  }: {
    id?: string;
    params?: Array<string | number> | { [key: string]: string };
  }) => (
    <LocaleContext.Consumer>
      {({ i18n = identity }: Partial<ContextProps>) => {
        return id ? <Comp value={i18n(id, params)} /> : null;
      }}
    </LocaleContext.Consumer>
  );

  return I18nConsumer;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function withI18n<P extends object, R = any>(
  Comp: React.ComponentType<P>
) {
  const I18nHOC = (props: P, ref: React.RefObject<R>) => (
    <LocaleContext.Consumer>
      {({ i18n = identity }: Partial<ContextProps>) => (
        <Comp i18n={i18n} {...props} ref={ref} />
      )}
    </LocaleContext.Consumer>
  );

  return React.forwardRef(I18nHOC);
}

export const { Consumer } = LocaleContext;

export default LocaleContext;
