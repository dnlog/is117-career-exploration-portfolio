import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AI Careers · NYC & NJ',
  description: 'A sourced guide to emerging AI work and career paths in the New York region.',
  base: '/is117-career-exploration-portfolio/',
  cleanUrls: true,
  themeConfig: {
    siteTitle: 'AI Careers · NYC & NJ',
    nav: [
      { text: 'Role map', link: '/roles' },
      { text: 'Live examples', link: '/postings' },
      { text: 'What the data says', link: '/outlook' },
      { text: 'Method', link: '/method' },
      { text: 'Portfolio plan', link: '/plan' },
      { text: 'Portfolio A/B', link: '/portfolio' }
    ],
    sidebar: [
      {
        text: 'Explore',
        items: [
          { text: 'Home', link: '/' },
          { text: 'Role map', link: '/roles' },
          { text: 'Employer postings', link: '/postings' },
          { text: 'Employment outlook', link: '/outlook' },
          { text: 'Sources & method', link: '/method' },
          { text: 'Portfolio A/B', link: '/portfolio' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/dnlog/is117-career-exploration-portfolio' }
    ],
    footer: {
      message: 'Student research project · Checked December 3, 2026',
      copyright: 'Job details change. Always confirm with the employer.'
    }
  }
})
