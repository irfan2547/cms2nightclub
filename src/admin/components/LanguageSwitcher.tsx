import * as React from 'react';
import { Flex, Typography } from '@strapi/design-system';
import { Check, Earth } from '@strapi/icons';
import {
  adminApi,
  unstable_MainNavMenu as MainNavMenu,
  useFetchClient,
  useNotification,
} from '@strapi/strapi/admin';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';

interface LanguageSwitcherProps {
  showLabel: boolean;
}

interface AdminRootState {
  admin_app?: {
    language?: {
      locale?: string;
      localeNames?: Record<string, string>;
    };
  };
}

const meTagApi = adminApi.enhanceEndpoints({ addTagTypes: ['Me'] });

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ showLabel }) => {
  const dispatch = useDispatch();
  const { put } = useFetchClient();
  const { toggleNotification } = useNotification();
  const { formatMessage, locale } = useIntl();

  const localeNames = useSelector(
    (state: AdminRootState) => state.admin_app?.language?.localeNames
  ) ?? {
    th: 'ไทย',
    en: 'English',
  };

  const orderedLocales = React.useMemo(() => {
    const preferredOrder = ['th', 'en'];
    const entries = Object.entries(localeNames);
    return entries.sort(([a], [b]) => {
      const idxA = preferredOrder.indexOf(a);
      const idxB = preferredOrder.indexOf(b);
      if (idxA === -1 && idxB === -1) return a.localeCompare(b);
      if (idxA === -1) return 1;
      if (idxB === -1) return -1;
      return idxA - idxB;
    });
  }, [localeNames]);

  const currentLabel = localeNames[locale] ?? locale;

  const handleSelectLanguage = async (nextLocale: string) => {
    if (nextLocale === locale) {
      return;
    }

    dispatch({ type: 'admin/setLocale', payload: nextLocale });

    try {
      await put('/admin/users/me', { preferedLanguage: nextLocale });
      dispatch(meTagApi.util.invalidateTags(['Me']));
    } catch {
      toggleNotification({
        type: 'warning',
        message: formatMessage({
          id: 'custom.languageSwitcher.switchError',
          defaultMessage: 'Could not save language preference. Please try again.',
        }),
      });
    }
  };

  return (
    <MainNavMenu
      label={formatMessage({
        id: 'custom.languageSwitcher.label',
        defaultMessage: 'Language',
      })}
      current={{
        label: currentLabel,
        icon: <Earth aria-hidden width="1.6rem" height="1.6rem" />,
      }}
      showLabel={showLabel}
    >
      <MainNavMenu.Label>
        {formatMessage({
          id: 'custom.languageSwitcher.menuTitle',
          defaultMessage: 'Interface language',
        })}
      </MainNavMenu.Label>
      <MainNavMenu.Separator />
      {orderedLocales.map(([code, name]) => {
        const isActive = code === locale;
        return (
          <MainNavMenu.Item key={code} onSelect={() => void handleSelectLanguage(code)}>
            <Flex justifyContent="space-between" alignItems="center" width="100%" gap={3}>
              <Typography fontWeight={isActive ? 'bold' : 'regular'}>
                {name} ({code.toUpperCase()})
              </Typography>
              {isActive ? <Check aria-hidden width="1.2rem" height="1.2rem" /> : null}
            </Flex>
          </MainNavMenu.Item>
        );
      })}
    </MainNavMenu>
  );
};
