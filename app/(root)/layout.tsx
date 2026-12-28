import Nav from '../components/Nav'
import AccessibilityToolbar from '../components/AccessibilityToolbar'
import Footer from '../components/Footer'
import ArticlePreview from '../components/ArticlePreview'
import Link from 'next/link'

const ARTICLES = [
  {
    imageSrc: '/images/article-preview.webp',
    tags: ['Games'],
    title: 'Subtitles that players can actually read',
    description:
      'Size, contrast, speaker labels and background options: the basics of captions in games, with examples.',
    postedDate: new Date(),
    readTime: '6 min',
    slug: '/article-temp',
  },
  {
    imageSrc: '/images/article-preview.webp',
    tags: ['Web'],
    title: 'Test with a keyboard before you reach for a tool',
    description:
      'Size, contrast, speaker labels and background options: the basics of captions in games, with examples.',
    postedDate: new Date(),
    readTime: '6 min',
    slug: '/article-temp',
  },
  {
    imageSrc: '/images/article-preview.webp',
    tags: ['Games'],
    title: 'Remappable controls and one-handed play',
    description:
      'Size, contrast, speaker labels and background options: the basics of captions in games, with examples.',
    postedDate: new Date(),
    readTime: '6 min',
    slug: '/article-temp',
  },
]

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:outline-2 focus:outline-accent"
      >
        Skip to Main Content
      </a>
      <AccessibilityToolbar />
      <div className="mx-auto w-11/12 max-w-300 px-2 font-bold">
        <Nav />
        <main id="main">{children}</main>
      </div>

      <div id="more-articles" className="mt-10 w-full bg-surface">
        <div className="mx-auto w-11/12 max-w-300 px-2 py-16">
          <strong className="text-3xl">More articles</strong>
          <div className="mt-6 flex justify-between gap-6 max-tablet:flex-col">
            {ARTICLES.map((article) => (
              <ArticlePreview key={article.title} {...article} />
            ))}
          </div>
          <div className="mt-8 text-lg font-bold text-link">
            <Link href="/articles">Browse all articles</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Layout
