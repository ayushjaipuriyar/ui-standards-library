import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

// Override SITE_URL after the first deploy, or when a custom domain is attached.
const site = process.env.SITE_URL || 'https://ui.ayushjaipuriyar.com';

export default defineConfig({
  site,
  integrations: [
    sitemap(),
    starlight({
      title: 'UI Standards Library',
      description:
        'Design guidelines, principles and research from nine leading design systems, organised for product, UX, UI and engineering decisions.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/ayushjaipuriyar/ui-standards-library',
        },
      ],
      sidebar: [
        { label: 'Overview', link: '/overview/' },
        { label: 'Handbook', items: [{ autogenerate: { directory: 'handbook' } }] },
        { label: 'Organisations', items: [{ autogenerate: { directory: 'organisations' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Appendix: raw extractions', items: [{ autogenerate: { directory: 'appendix' } }] },
      ],
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}/og-image.png` } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/og-image.png` } },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'UI Standards Library',
            url: site,
            description:
              'Design guidelines, principles and research from nine leading design systems, organised for product, UX, UI and engineering decisions.',
          }),
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/ayushjaipuriyar/ui-standards-library/edit/main/',
      },
      lastUpdated: true,
    }),
  ],
});
