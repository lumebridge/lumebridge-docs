import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'LumeBridge',
  titleTemplate: ':title — LumeBridge',
  description: 'A Salesforce plugin for IntelliJ IDEA and WebStorm — supporting both SFDX source format and classic Metadata API projects.',
  lang: 'en-US',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#28ABFF' }]
  ],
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
      message: 'Support & security reports: <a href="mailto:support@lumebridge.dev">support@lumebridge.dev</a> · LumeBridge is an independent project and is not affiliated with Salesforce.',
      copyright: '© LumeBridge'
    }
  }
})
