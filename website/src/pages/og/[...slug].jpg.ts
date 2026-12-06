import { getCollection } from 'astro:content'
import { OGImageRoute } from 'astro-og-canvas'
import { hasOgImage } from '../../og-image.ts'

const fonts = './node_modules/@fontsource'
const entries = await getCollection('docs', hasOgImage)

// Word joiners keep the name of the package on one line: Inter has no non-breaking hyphen
function keepName(text: string) {
  return text.replaceAll('react-chartjs-2', 'react⁠-⁠chartjs⁠-⁠2')
}

// The image that social networks and chats show for a link to a page, at /og/<page id>.jpg
export const {
  getStaticPaths,
  GET
} = await OGImageRoute({
  pages: Object.fromEntries(entries.map(({ id, data }) => [
    id,
    {
      title: keepName(data.title),
      description: keepName(data.description ?? '')
    }
  ])),
  // The route has the extension, so `trailingSlash` does not apply to it
  getSlug: id => id,
  getImageOptions: (_id, { title, description }) => ({
    title,
    description,
    // CanvasKit draws no SVG, so this is src/assets/logo.svg at the size the image shows it
    logo: {
      path: './src/assets/og-logo.png'
    },
    // The background and the accent of the dark theme
    bgGradient: [[23, 24, 28], [31, 29, 92]],
    border: {
      color: [122, 119, 255],
      width: 12
    },
    // The longest titles of the FAQ with their descriptions fit in the image with these sizes
    padding: 64,
    font: {
      title: {
        size: 64,
        lineHeight: 1.15,
        weight: 'Bold',
        families: ['Inter']
      },
      description: {
        color: [191, 193, 201],
        size: 32,
        lineHeight: 1.4,
        families: ['Inter']
      }
    },
    fonts: [
      `${fonts}/inter/files/inter-latin-700-normal.woff2`,
      `${fonts}/inter/files/inter-latin-400-normal.woff2`
    ],
    format: 'JPEG',
    quality: 90
  })
})
