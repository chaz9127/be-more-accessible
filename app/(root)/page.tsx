import Tag from '../components/Tag'
import Button from '../components/Button'
import Image from 'next/image'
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
    title: 'Remap controls for one-handed play',
    description:
      'Size, contrast, speaker labels and background options: the basics of captions in games, with examples.',
    postedDate: new Date(),
    readTime: '6 min',
    slug: '/article-temp',
  },
]
export default function Home() {
  return (
    <>
      <div className="mx-auto flex w-11/12 max-w-300 flex-col font-medium">
        <section id="intro" className="mt-10 max-w-200 px-2">
          <h1 className="text-4xl leading-tight wrap-break-word tablet:text-6xl">
            Accessibility for the web, gaming, and more.
          </h1>
          <p className="mt-5 max-w-prose">
            Practical articles on WCAG, assistive technology and game
            accessibility, written for people who build things and the people
            who test them.
          </p>
        </section>
        <section id="latest-article" className="mt-10 px-2">
          <h2 className="text-3xl">Latest article</h2>
          <article className="mt-4 flex flex-col rounded-2xl bg-feature-bg p-8 text-white">
            <div className="flex items-center gap-12 max-tablet:flex-col">
              <div className="flex-1">
                <div className="flex gap-2">
                  <Tag>Web</Tag>
                  <Tag>AI</Tag>
                </div>
                <h3 className="mt-5 text-3xl leading-tight tablet:text-5xl">
                  How AI can help with accessibility, and where it can&rsquo;t
                </h3>
                <p className="mt-5 max-w-prose leading-loose">
                  AI is good at explaining problems and drafting fixes. It
                  can&rsquo;t certify that anything is accessible. Here is a
                  practical way to split the work between automated checks, AI,
                  and people.
                </p>
                <p className="mt-5">Dec 8, 2026 · 9 min read</p>
                <Button
                  className="white-focus-visible-outline mt-5 bg-white text-sm font-bold text-feature-cta-text"
                  text="Read the article →"
                />
              </div>
              <div className="my-15 flex max-w-120 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#CBD7EE]/50 max-tablet:my-0 max-tablet:w-full max-tablet:max-w-full">
                <Image
                  className="w-full"
                  loading="eager"
                  width={451}
                  height={341}
                  src="/images/ai-accessibility.webp"
                  alt="Image depicting AI and Accessibility"
                />
              </div>
            </div>
          </article>
        </section>
      </div>
      <div id="more-articles" className="mt-10 w-full bg-surface px-6">
        <div className="mx-auto w-11/12 max-w-300 px-2 py-16">
          <h2 className="text-3xl">More articles</h2>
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
    </>
  )
}
