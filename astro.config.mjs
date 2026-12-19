import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

// Override SITE_URL after the first deploy, or when a custom domain is attached.
const site = process.env.SITE_URL || 'https://ui-standards-library.ayushjaipuriyar21.workers.dev';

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
      editLink: {
        baseUrl: 'https://github.com/ayushjaipuriyar/ui-standards-library/edit/main/',
      },
      lastUpdated: true,
    }),
  ],
});
