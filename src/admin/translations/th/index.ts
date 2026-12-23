import adminCore from './admin-core.json';
import adminSettings from './admin-settings.json';
import contentManager from './content-manager.json';
import contentTypeBuilder from './content-type-builder.json';
import upload from './upload.json';
import i18n from './i18n.json';
import email from './email.json';
import usersPermissions from './users-permissions.json';
import cloud from './cloud.json';
import contentReleases from './content-releases.json';
import reviewWorkflows from './review-workflows.json';
import custom from './custom.json';

function prefixTranslations(
  messages: Record<string, string>,
  prefix: string
): Record<string, string> {
  return Object.keys(messages).reduce<Record<string, string>>((acc, key) => {
    acc[`${prefix}.${key}`] = messages[key];
    return acc;
  }, {});
}

export const thTranslations: Record<string, string> = {
  ...adminCore,
  ...adminSettings,
  ...prefixTranslations(contentManager, 'content-manager'),
  ...prefixTranslations(contentTypeBuilder, 'content-type-builder'),
  ...prefixTranslations(upload, 'upload'),
  ...prefixTranslations(i18n, 'i18n'),
  ...prefixTranslations(email, 'email'),
  ...prefixTranslations(usersPermissions, 'users-permissions'),
  ...prefixTranslations(cloud, 'cloud'),
  ...prefixTranslations(contentReleases, 'content-releases'),
  ...prefixTranslations(reviewWorkflows, 'review-workflows'),
  ...custom,
};
