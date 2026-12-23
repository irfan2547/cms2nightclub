import { defineApp } from '@strapi/strapi';

export default defineApp({
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    const localeService = strapi.plugin('i18n')?.service('locales') as
      | {
          findByCode: (code: string) => Promise<{ id: number; code: string; name: string } | null>;
          create: (locale: { code: string; name: string }) => Promise<unknown>;
          setDefaultLocale: (params: { code: string }) => Promise<unknown>;
        }
      | undefined;

    if (localeService) {
      const thaiLocale = await localeService.findByCode('th');
      if (!thaiLocale) {
        await localeService.create({ code: 'th', name: 'Thai (th)' });
      }
    }

    const store = strapi.store({ type: 'core', name: 'cms_i18n_defaults' });
    const initialized = await store.get({ key: 'thai_default_initialized' });

    if (!initialized) {
      if (localeService) {
        await localeService.setDefaultLocale({ code: 'th' });
      }

      await strapi.db.query('admin::user').updateMany({
        where: { preferedLanguage: null },
        data: { preferedLanguage: 'th' },
      });

      await store.set({ key: 'thai_default_initialized', value: true });
    }
  },
});
