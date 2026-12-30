import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'LumeBridge',
  description: 'Fast, native Salesforce development for JetBrains IDEs (IntelliJ IDEA & WebStorm)',
  lang: 'en-US',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#28ABFF' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'LumeBridge',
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
      message: 'Support: <a href="mailto:support@lumebridge.dev">support@lumebridge.dev</a> · LumeBridge is an independent project and is not affiliated with Salesforce.',
      copyright: '© LumeBridge'
    }
  }
})
