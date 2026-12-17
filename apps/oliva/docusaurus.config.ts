import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Oliva — Mediterranean Diet',
  tagline: 'Support & Legal',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  // Matches the repository this site is published from (tranbaphuc99/WBBDocs)
  // and the URLs baked into the app's .env (PRIVACY_POLICY_URL / TERMS_OF_USE_URL).
  url: 'https://tranbaphuc99.github.io',
  baseUrl: '/WBBDocs/oliva/',
  organizationName: 'tranbaphuc99',
  projectName: 'WBBDocs',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        indexDocs: true,
        docsRouteBasePath: '/',
        hashed: true,
        language: 'en',
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Oliva — Mediterranean Diet',
      logo: {
        alt: 'Oliva — Mediterranean Diet',
        src: 'img/logo.png',
      },
      items: [],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} WBB. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
