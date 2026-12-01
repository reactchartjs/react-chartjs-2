import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import starlight from '@astrojs/starlight'
import llmsTxt from 'starlight-llms-txt'
import {
  rehypeExternalLinks,
  rehypeTrailingSlash
} from './rehype.js'

const isProduction = process.env.NODE_ENV === 'production'
const chartTags = [
  'bar',
  'bubble',
  'chart',
  'doughnut',
  'line',
  'pie',
  'polar-area',
  'radar',
  'scatter'
]

export default defineConfig({
  site: 'https://react-chartjs-2.js.org',
  // GitHub Pages serves every page from its directory: a link without the slash costs a redirect
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      // Docusaurus kept straight quotes and dots, and error messages are quoted as they are
      smartypants: false,
      rehypePlugins: [rehypeTrailingSlash, rehypeExternalLinks]
    })
  },
  vite: {
    plugins: [
      {
        name: 'sandbox-index',
        // Unlike GitHub Pages, the dev server does not answer a directory of `public` with its index.html
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            const [path, query] = (req.url ?? '').split('?')

            if (path.startsWith('/sandboxes/') && path.endsWith('/')) {
              req.url = `${path}index.html${query === undefined ? '' : `?${query}`}`
            }

            next()
          })
        }
      }
    ]
  },
  // Pages of the Docusaurus website that have no counterpart
  redirects: {
    '/search': '/',
    '/tags': '/examples/',
    '/tags/area-chart': '/examples/area-chart/',
    ...Object.fromEntries(chartTags.map(tag => [
      `/tags/${tag === 'chart' ? tag : `${tag}-chart`}`,
      `/components/${tag}/`
    ]))
  },
  integrations: [
    starlight({
      title: 'react-chartjs-2',
      description: 'React components for Chart.js, the most popular charting library.',
      logo: {
        src: './src/assets/logo.svg'
      },
      favicon: '/img/favicon.ico',
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'google-site-verification',
            content: 'JbpBLn9A_qAr4OqSunPoFWeahyME9dMplBMUsaOK_I4'
          }
        },
        isProduction && {
          tag: 'script',
          attrs: {
            src: 'https://cloud.umami.is/script.js',
            'data-website-id': 'c15ead0d-e003-4fe0-8647-ddf0b560e38c',
            defer: true,
            // Loads on the cross-origin isolated pages of the StackBlitz editor too
            crossorigin: 'anonymous'
          }
        }
      ].filter(Boolean),
      social: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/reactchartjs/react-chartjs-2'
        },
        {
          label: 'Questions in GitHub Discussions',
          icon: 'comment-alt',
          href: 'https://github.com/reactchartjs/react-chartjs-2/discussions/categories/q-a'
        }
      ],
      editLink: {
        baseUrl: 'https://github.com/reactchartjs/react-chartjs-2/edit/master/website/'
      },
      components: {
        PageSidebar: './src/components/PageSidebar.astro',
        Footer: './src/components/Footer.astro'
      },
      routeMiddleware: './src/routeData.ts',
      plugins: [
        llmsTxt({
          projectName: 'react-chartjs-2',
          description: 'React components for Chart.js: a `<Chart>` component, typed components for every chart type and helpers for chart events.'
        })
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            {
              label: 'Quickstart',
              link: '/'
            },
            'docs/migration-to-v6',
            'docs/migration-to-v5',
            'docs/migration-to-v4',
            'docs/working-with-datasets',
            'docs/working-with-events',
            'docs/chartjs-v3',
            'docs/chartjs-v2'
          ]
        },
        {
          label: 'Components',
          items: [
            {
              label: 'Overview',
              link: '/components/'
            },
            'components/chart',
            'components/bar',
            'components/line',
            'components/pie',
            'components/doughnut',
            'components/polar-area',
            'components/radar',
            'components/scatter',
            'components/bubble'
          ]
        },
        {
          label: 'Examples',
          items: [
            {
              label: 'Overview',
              link: '/examples/'
            },
            'examples/vertical-bar-chart',
            'examples/horizontal-bar-chart',
            'examples/stacked-bar-chart',
            'examples/grouped-bar-chart',
            'examples/area-chart',
            'examples/line-chart',
            'examples/multiaxis-line-chart',
            'examples/pie-chart',
            'examples/doughnut-chart',
            'examples/polar-area-chart',
            'examples/radar-chart',
            'examples/scatter-chart',
            'examples/bubble-chart',
            'examples/multitype-chart',
            'examples/chart-events',
            'examples/chart-ref',
            'examples/gradient-chart'
          ]
        },
        {
          label: 'FAQ',
          items: [
            {
              label: 'Overview',
              link: '/faq/'
            },
            'faq/maintain-aspect-ratio',
            'faq/chartjs-instance',
            'faq/canvas-context',
            'faq/plugins',
            'faq/why-two',
            'faq/fill-property',
            'faq/registered-element',
            'faq/registered-scale',
            'faq/typescript',
            'faq/esm-only'
          ]
        }
      ],
      customCss: ['./src/styles/global.css']
    })
  ]
})
