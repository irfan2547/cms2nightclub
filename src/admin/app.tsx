import type { StrapiApp } from '@strapi/strapi/admin';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { thTranslations } from './translations/th';

export default {
  config: {
    locales: ['th'],
    translations: {
      en: {
        'custom.languageSwitcher.label': 'Language',
        'custom.languageSwitcher.menuTitle': 'Interface language',
        'custom.languageSwitcher.switchError':
          'Could not save language preference. Please try again.',
      },
      th: thTranslations,
    },
  },
  register(app: StrapiApp) {
    if (typeof window !== 'undefined' && !window.localStorage.getItem('strapi-admin-language')) {
      window.localStorage.setItem('strapi-admin-language', 'th');
    }

    app.unstable_addMainNavMenu({
      id: 'language-switcher',
      Component: LanguageSwitcher,
    });
  },
  bootstrap() {},
};
