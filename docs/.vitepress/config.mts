import { defineConfig } from 'vitepress'

const SITE_URL = 'https://lumebridge.dev'
const DEFAULT_DESCRIPTION =
  'A Salesforce plugin for IntelliJ IDEA and WebStorm — supporting both SFDX source format and classic Metadata API projects.'
const OG_IMAGE = `${SITE_URL}/screenshots/01-soql-results.png`

export default defineConfig({
  title: 'LumeBridge',
  titleTemplate: ':title — LumeBridge',
  description: DEFAULT_DESCRIPTION,
  lang: 'en-US',
  cleanUrls: true,
  sitemap: {
    hostname: SITE_URL
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#28ABFF' }],
    ['meta', { property: 'og:site_name', content: 'LumeBridge' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:alt', content: 'LumeBridge in IntelliJ IDEA showing Apex editor, code coverage, and SOQL subquery results' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }]
  ],
  transformHead({ pageData }) {
    const rel = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalUrl = `${SITE_URL}/${rel}`
    const pageTitle = pageData.frontmatter?.titleTemplate === false
      ? (pageData.title || 'LumeBridge')
      : pageData.title
        ? `${pageData.title} — LumeBridge`
        : 'LumeBridge'
    const pageDescription = pageData.description || DEFAULT_DESCRIPTION

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }]
    ]
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'LumeBridge',
    outline: {
      level: [2, 3]
    },
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'FAQ', link: '/guide/faq-troubleshooting' },
      { text: 'Issues', link: 'https://github.com/lumebridge/lumebridge-docs/issues' }
    ],
    sidebar: [
      {
        text: 'User Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Deploy, Retrieve & Delete', link: '/guide/deploy-retrieve-delete' },
          { text: 'Editor, SOQL, Tests & Logs', link: '/guide/editor-soql-tests-logs' },
          { text: 'Safety & Settings', link: '/guide/safety-and-settings' },
          { text: 'FAQ & Troubleshooting', link: '/guide/faq-troubleshooting' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lumebridge/lumebridge-docs' }
    ],
    footer: {
      message: 'Support & security reports: <a href="mailto:support@lumebridge.dev">support@lumebridge.dev</a> · <a href="/eula">EULA</a> · LumeBridge is an independent project and is not affiliated with Salesforce.',
      copyright: '© LumeBridge'
    }
  }
})
